(function () {
  "use strict";

  const STORAGE_KEY = "deutsch_b2_bootcamp_v1";
  const SYNC_KEY_STORAGE = "deutsch_b2_sync_key_v1";
  const SYNC_PREFS_STORAGE = "deutsch_b2_sync_prefs_v1";
  const ROADMAP = window.DEUTSCH_ROADMAP;
  const DAYS = window.DEUTSCH_DAYS || {};

  // ---- Persistent State (stored only in browser localStorage; zero secrets!) ----
  const defaultState = {
    theme: "paper",
    currentDay: 1,
    currentDayUpdatedAt: 0,
    startDate: new Date().toISOString().slice(0, 10),
    activeBlock: "vocab",
    blockSeconds: {},
    checklist: {},
    checklistUpdatedAt: {},
    completedDays: {},
    completedDaysUpdatedAt: {},
    srs: {},
    drillResults: {},
    readingQuiz: {},
    readingQuizUpdatedAt: {},
    drafts: {},
    draftUpdatedAt: {}
  };

  let state = loadState();
  let availableDays = [];
  let activeView = "dashboard";
  let timerInterval = null;
  let timerRunning = false;

  // Zero-Knowledge Sync runtime state (never stored inside progress JSON)
  let syncCreds = null; // { rawKey, slotId, authToken, aesKey, sessionOnly }
  let syncPrefs = loadSyncPrefs();
  let syncDebounceTimer = null;
  let syncLastPayloadHash = "";
  let syncServerUpdatedAt = null; // CAS optimistic concurrency version from D1
  let syncInitialized = false;
  let syncLastPullAt = 0;
  let syncBusy = false;
  let syncDirty = false;
  let syncError = "";
  let syncOpChain = Promise.resolve();

  // Vocab & unified Review UI state
  let vocabSubMode = "study"; // "study" | "review" | "list"
  let vocabStudyShowAll = false;
  let vocabQueue = [];
  let vocabIndex = 0;
  let cardFlipped = false;
  let studyHistory = []; // undo stack for study tab

  let reviewMode = "due"; // "due" | "hard" | "days_all"
  let reviewSelectedDays = new Set();
  let reviewSelectionManual = false;
  let reviewShuffle = true;
  let reviewReverse = false;
  let reviewQueue = [];
  let reviewIndex = 0;
  let reviewFlipped = false;
  let reviewHistory = []; // undo stack for review tab

  // Grammar UI state
  let lastFocusedInput = null;

  // Reading UI state
  let currentReadingIdx = 0;
  let playAllActive = false;

  // Speaking 2-min timer
  let monologSeconds = 120;
  let monologInterval = null;

  // Roadmap & Day Picker UI state
  let roadmapPhase = "all";
  let dayPickerPhase = "A1";

  // ---- Storage Helpers ----
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      // Scrub any legacy client-side TTS/API key field so secrets never stay in browser storage
      if (parsed && typeof parsed === "object" && "tts" in parsed) {
        delete parsed.tts;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return Object.assign(structuredClone(defaultState), parsed);
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  function saveState(opts = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state", e);
    }
    if (opts.sync !== false) {
      syncDirty = true;
      updateSyncUi();
      scheduleSyncPush(typeof opts.delayMs === "number" ? opts.delayMs : 500);
    }
  }

  function loadSyncPrefs() {
    try {
      const raw = localStorage.getItem(SYNC_PREFS_STORAGE);
      if (!raw) return { includeDrafts: true, lastSyncedAt: 0 };
      const p = JSON.parse(raw);
      return {
        includeDrafts: p.includeDrafts !== false,
        lastSyncedAt: Number(p.lastSyncedAt || 0)
      };
    } catch {
      return { includeDrafts: true, lastSyncedAt: 0 };
    }
  }

  function saveSyncPrefs() {
    try {
      localStorage.setItem(SYNC_PREFS_STORAGE, JSON.stringify(syncPrefs));
    } catch {}
  }

  // ---- Zero-Knowledge E2E Sync Engine (256-bit Random Key + HKDF-SHA-256 + AES-256-GCM) ----
  const SYNC_KEY_RE = /^[A-Za-z0-9_-]{32,128}$/;

  function bytesToHex(bytes) {
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function bytesToBase64(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function generateSyncKey() {
    const raw = new Uint8Array(32); // 256-bit cryptographic random key
    crypto.getRandomValues(raw);
    return bytesToBase64(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function extractSyncKey(input) {
    const trimmed = String(input || "").trim();
    if (!trimmed) return "";
    const hashIdx = trimmed.indexOf("#sync=");
    const candidate = hashIdx >= 0 ? trimmed.slice(hashIdx + 6).split("&")[0].trim() : trimmed;
    return SYNC_KEY_RE.test(candidate) ? candidate : "";
  }

  async function deriveSyncCredentials(rawKey, sessionOnly = false) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("HTTPS 또는 localhost 환경에서만 암호화 동기화를 사용할 수 있습니다.");
    }
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey("raw", enc.encode(rawKey), "HKDF", false, [
      "deriveBits",
      "deriveKey"
    ]);
    const salt = enc.encode("manulyori-german-zk-sync-v1");

    const slotBits = await crypto.subtle.deriveBits(
      { name: "HKDF", hash: "SHA-256", salt, info: enc.encode("deutsch-sync-slot-v1") },
      baseKey,
      256
    );
    const authBits = await crypto.subtle.deriveBits(
      { name: "HKDF", hash: "SHA-256", salt, info: enc.encode("deutsch-sync-auth-v1") },
      baseKey,
      256
    );
    const aesKey = await crypto.subtle.deriveKey(
      { name: "HKDF", hash: "SHA-256", salt, info: enc.encode("deutsch-sync-enc-v1") },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );

    return {
      rawKey,
      slotId: bytesToHex(new Uint8Array(slotBits)),
      authToken: bytesToHex(new Uint8Array(authBits)),
      aesKey,
      sessionOnly
    };
  }

  function storeSyncKey(rawKey, sessionOnly) {
    try {
      localStorage.removeItem(SYNC_KEY_STORAGE);
      sessionStorage.removeItem(SYNC_KEY_STORAGE);
      if (rawKey) {
        (sessionOnly ? sessionStorage : localStorage).setItem(SYNC_KEY_STORAGE, rawKey);
      }
    } catch {}
  }

  function readStoredSyncKey() {
    try {
      const sKey = sessionStorage.getItem(SYNC_KEY_STORAGE);
      if (sKey && SYNC_KEY_RE.test(sKey)) return { rawKey: sKey, sessionOnly: true };
      const lKey = localStorage.getItem(SYNC_KEY_STORAGE);
      if (lKey && SYNC_KEY_RE.test(lKey)) return { rawKey: lKey, sessionOnly: false };
    } catch {}
    return null;
  }

  function buildSyncPayloadObject() {
    return {
      v: 1,
      theme: state.theme,
      currentDay: state.currentDay,
      currentDayUpdatedAt: Number(state.currentDayUpdatedAt || 0),
      startDate: state.startDate,
      activeBlock: state.activeBlock,
      blockSeconds: state.blockSeconds || {},
      checklist: state.checklist || {},
      checklistUpdatedAt: state.checklistUpdatedAt || {},
      completedDays: state.completedDays || {},
      completedDaysUpdatedAt: state.completedDaysUpdatedAt || {},
      srs: state.srs || {},
      drillResults: state.drillResults || {},
      readingQuiz: state.readingQuiz || {},
      readingQuizUpdatedAt: state.readingQuizUpdatedAt || {},
      drafts: syncPrefs.includeDrafts ? state.drafts || {} : {},
      draftUpdatedAt: syncPrefs.includeDrafts ? state.draftUpdatedAt || {} : {}
    };
  }

  async function hashTextSha256(str) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return bytesToHex(new Uint8Array(digest));
  }

  async function encryptPayload(payloadObj, aesKey) {
    const iv = new Uint8Array(12);
    crypto.getRandomValues(iv);
    const plainBytes = new TextEncoder().encode(JSON.stringify(payloadObj));
    const ctBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, plainBytes);
    return {
      iv: bytesToBase64(iv),
      ciphertext: bytesToBase64(new Uint8Array(ctBuf))
    };
  }

  async function decryptPayload(ivB64, ctB64, aesKey) {
    const iv = base64ToBytes(ivB64);
    const ct = base64ToBytes(ctB64);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, aesKey, ct);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  // Conflict-free item-level merge so laptop + phone never clobber each other
  function mergeProgressStates(local, remote) {
    if (!remote || typeof remote !== "object") return false;
    let changed = false;

    // 1. blockSeconds: always take Math.max per day/block
    const rBlocks = remote.blockSeconds || {};
    for (const dayKey of Object.keys(rBlocks)) {
      if (!local.blockSeconds[dayKey]) local.blockSeconds[dayKey] = { vocab: 0, grammar: 0, input: 0, output: 0 };
      const rb = rBlocks[dayKey] || {};
      for (const bk of ["vocab", "grammar", "input", "output"]) {
        const rv = Number(rb[bk] || 0);
        const lv = Number(local.blockSeconds[dayKey][bk] || 0);
        if (rv > lv) {
          local.blockSeconds[dayKey][bk] = rv;
          changed = true;
        }
      }
    }

    // 2. SRS cards: NEVER compare updatedAt against future nextReviewAt!
    // Cards with a real updatedAt always supersede legacy un-timestamped cards.
    const rSrs = remote.srs || {};
    for (const id of Object.keys(rSrs)) {
      const rv = rSrs[id];
      const lv = local.srs[id];
      if (!rv || typeof rv !== "object") continue;
      if (!lv) {
        local.srs[id] = rv;
        changed = true;
      } else {
        const rTs = Number(rv.updatedAt || 0);
        const lTs = Number(lv.updatedAt || 0);
        let takeRemote = false;
        if (rTs > 0 && lTs > 0) {
          takeRemote = rTs > lTs || (rTs === lTs && Number(rv.reps || 0) > Number(lv.reps || 0));
        } else if (rTs > 0 && lTs === 0) {
          takeRemote = true;
        } else if (rTs === 0 && lTs === 0) {
          const rReps = Number(rv.reps || 0);
          const lReps = Number(lv.reps || 0);
          takeRemote =
            rReps > lReps ||
            (rReps === lReps && Number(rv.nextReviewAt || 0) > Number(lv.nextReviewAt || 0));
        }
        if (takeRemote) {
          local.srs[id] = rv;
          changed = true;
        }
      }
    }

    // 3. Checklist: per-item timestamp (fallback: OR)
    const rChecks = remote.checklist || {};
    const rCheckTs = remote.checklistUpdatedAt || {};
    if (!local.checklistUpdatedAt) local.checklistUpdatedAt = {};
    for (const dayKey of Object.keys(rChecks)) {
      if (!local.checklist[dayKey]) local.checklist[dayKey] = {};
      const dayMap = rChecks[dayKey] || {};
      for (const idx of Object.keys(dayMap)) {
        const tsKey = `${dayKey}_${idx}`;
        const rTs = Number(rCheckTs[tsKey] || 0);
        const lTs = Number(local.checklistUpdatedAt[tsKey] || 0);
        const rVal = Boolean(dayMap[idx]);
        const lVal = Boolean(local.checklist[dayKey][idx]);
        if (rTs > lTs || (rTs === 0 && lTs === 0 && rVal && !lVal)) {
          if (lVal !== rVal) changed = true;
          local.checklist[dayKey][idx] = rVal;
          local.checklistUpdatedAt[tsKey] = Math.max(rTs, lTs);
        }
      }
    }

    // 4. Completed Days: per-day timestamp (fallback: OR)
    const rComp = remote.completedDays || {};
    const rCompTs = remote.completedDaysUpdatedAt || {};
    if (!local.completedDaysUpdatedAt) local.completedDaysUpdatedAt = {};
    for (const dayKey of Object.keys(rComp)) {
      const rTs = Number(rCompTs[dayKey] || 0);
      const lTs = Number(local.completedDaysUpdatedAt[dayKey] || 0);
      const rVal = Boolean(rComp[dayKey]);
      const lVal = Boolean(local.completedDays[dayKey]);
      if (rTs > lTs || (rTs === 0 && lTs === 0 && rVal && !lVal)) {
        if (lVal !== rVal) changed = true;
        local.completedDays[dayKey] = rVal;
        local.completedDaysUpdatedAt[dayKey] = Math.max(rTs, lTs);
      }
    }

    // 5. Drill results: newer updatedAt wins
    const rDrills = remote.drillResults || {};
    for (const id of Object.keys(rDrills)) {
      const rv = rDrills[id];
      const lv = local.drillResults[id];
      if (!rv || typeof rv !== "object") continue;
      if (!lv) {
        local.drillResults[id] = rv;
        changed = true;
      } else if (Number(rv.updatedAt || 0) > Number(lv.updatedAt || 0)) {
        local.drillResults[id] = rv;
        changed = true;
      }
    }

    // 6. Reading quiz: newer updatedAt wins
    const rQuiz = remote.readingQuiz || {};
    const rQuizTs = remote.readingQuizUpdatedAt || {};
    if (!local.readingQuizUpdatedAt) local.readingQuizUpdatedAt = {};
    for (const qKey of Object.keys(rQuiz)) {
      const rTs = Number(rQuizTs[qKey] || 0);
      const lTs = Number(local.readingQuizUpdatedAt[qKey] || 0);
      if (local.readingQuiz[qKey] === undefined || rTs > lTs) {
        if (local.readingQuiz[qKey] !== rQuiz[qKey]) changed = true;
        local.readingQuiz[qKey] = rQuiz[qKey];
        local.readingQuizUpdatedAt[qKey] = Math.max(rTs, lTs);
      }
    }

    // 7. Drafts (only when includeDrafts is enabled)
    if (syncPrefs.includeDrafts && remote.drafts) {
      const rDraftTs = remote.draftUpdatedAt || {};
      if (!local.draftUpdatedAt) local.draftUpdatedAt = {};
      for (const dayKey of Object.keys(remote.drafts)) {
        const rText = String(remote.drafts[dayKey] || "");
        if (!rText) continue;
        const rTs = Number(rDraftTs[dayKey] || 0);
        const lTs = Number(local.draftUpdatedAt[dayKey] || 0);
        const lText = String(local.drafts[dayKey] || "");
        if (!lText || rTs > lTs) {
          if (lText !== rText) changed = true;
          local.drafts[dayKey] = rText;
          local.draftUpdatedAt[dayKey] = Math.max(rTs, lTs);
        }
      }
    }

    // 8. StartDate: keep earlier valid startDate
    if (typeof remote.startDate === "string" && (!local.startDate || remote.startDate < local.startDate)) {
      local.startDate = remote.startDate;
      changed = true;
    }

    // 9. Current Day: follow the most recent explicit day switch
    const rDay = Number(remote.currentDay || 0);
    const rDayTs = Number(remote.currentDayUpdatedAt || 0);
    const lDayTs = Number(local.currentDayUpdatedAt || 0);
    if (rDay && availableDays.includes(rDay) && rDayTs > lDayTs) {
      if (local.currentDay !== rDay) changed = true;
      local.currentDay = rDay;
      local.currentDayUpdatedAt = rDayTs;
    }

    return changed;
  }

  function updateSyncUi() {
    const dot = document.getElementById("syncDot");
    const label = document.getElementById("syncBtnLabel");
    if (dot) {
      const cls = syncBusy
        ? " busy"
        : syncError
        ? " error"
        : syncCreds && syncDirty
        ? " pending"
        : syncCreds
        ? " on"
        : "";
      dot.className = "sync-dot" + cls;
    }
    if (label) {
      if (!syncCreds) label.textContent = "동기화";
      else if (syncBusy || syncDirty) label.textContent = "저장 중";
      else if (syncError) label.textContent = "재시도";
      else label.textContent = "동기화됨";
    }

    const modal = document.getElementById("syncModal");
    if (!modal || modal.style.display === "none") return;

    const discPane = document.getElementById("syncDisconnectedPane");
    const connPane = document.getElementById("syncConnectedPane");
    if (syncCreds) {
      discPane.style.display = "none";
      connPane.style.display = "block";
      document.getElementById("syncActiveKeyInput").value = syncCreds.rawKey;
      document.getElementById("syncIncludeDraftsCheck").checked = syncPrefs.includeDrafts;

      const metaEl = document.getElementById("syncStatusMeta");
      const modeLabel = syncCreds.sessionOnly ? "공용 기기(창 닫으면 해제)" : "이 기기에 기억됨";
      if (syncError) {
        metaEl.textContent = `⚠ 저장에 실패했어요 · '지금 동기화'로 다시 시도해 주세요`;
      } else if (syncPrefs.lastSyncedAt) {
        const d = new Date(syncPrefs.lastSyncedAt);
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");
        const ss = String(d.getSeconds()).padStart(2, "0");
        metaEl.textContent = `마지막 저장 ${hh}:${mm}:${ss} · ${modeLabel}`;
      } else {
        metaEl.textContent = `연결됨 · ${modeLabel}`;
      }

      const qrBox = document.getElementById("syncQrBox");
      if (qrBox && window.DeutschQR) {
        const shareUrl = `${window.location.origin}${window.location.pathname}#sync=${syncCreds.rawKey}`;
        try {
          qrBox.innerHTML = window.DeutschQR.toSvg(shareUrl, 168);
        } catch {
          qrBox.innerHTML = `<div class="small muted">QR 생성 불가 (키를 복사하세요)</div>`;
        }
      }
    } else {
      discPane.style.display = "block";
      connPane.style.display = "none";
    }
  }

  function enqueueSyncOp(fn) {
    const next = syncOpChain.then(fn, fn);
    syncOpChain = next.catch(() => {});
    return next;
  }

  function scheduleSyncPush(delayMs = 500) {
    if (!syncCreds || window.location.protocol === "file:") return;
    clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(() => {
      pushSyncState(false);
    }, delayMs);
  }

  async function applyRemoteBlobAndMerge(iv, ciphertext, serverUpdatedAt) {
    const remoteObj = await decryptPayload(iv, ciphertext, syncCreds.aesKey);
    const remoteHash = await hashTextSha256(JSON.stringify(remoteObj));
    const changed = mergeProgressStates(state, remoteObj);
    if (typeof serverUpdatedAt === "number" && Number.isFinite(serverUpdatedAt)) {
      syncServerUpdatedAt = serverUpdatedAt;
    }

    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {}
      applyTheme();
      syncDayControls();
      renderAll();
    }

    return { remoteHash, changed };
  }

  async function doPushSyncState(force = false, keepalive = false, retryDepth = 0) {
    if (!syncCreds || window.location.protocol === "file:") return false;

    // Never blind-overwrite before initial pull completes
    if (!syncInitialized && !keepalive) {
      await doPullAndMergeSync({ pushIfLocalNewer: false, silent: true });
    }

    try {
      const payloadObj = buildSyncPayloadObject();
      const canonical = JSON.stringify(payloadObj);
      const payloadHash = await hashTextSha256(canonical);
      if (!force && payloadHash === syncLastPayloadHash) {
        syncDirty = false;
        syncError = "";
        updateSyncUi();
        return true;
      }

      syncBusy = true;
      updateSyncUi();

      const encrypted = await encryptPayload(payloadObj, syncCreds.aesKey);
      if (syncServerUpdatedAt !== null) {
        encrypted.expectedUpdatedAt = syncServerUpdatedAt;
      }
      const res = await fetch(`api/sync/${syncCreds.slotId}`, {
        method: "PUT",
        keepalive,
        headers: {
          "Content-Type": "application/json",
          "X-Sync-Auth": syncCreds.authToken
        },
        body: JSON.stringify(encrypted)
      });

      if (res.status === 403) {
        syncError = "인증 거부(403)";
        showToast("동기화 키 인증이 거부되었습니다(403).");
        return false;
      }

      // CAS conflict: another device updated the server since our last sync -> merge & retry once!
      if (res.status === 409) {
        const conflict = await res.json().catch(() => null);
        if (conflict && conflict.iv && conflict.ciphertext && retryDepth < 2) {
          await applyRemoteBlobAndMerge(conflict.iv, conflict.ciphertext, Number(conflict.updatedAt));
          syncBusy = false;
          return await doPushSyncState(true, keepalive, retryDepth + 1);
        }
        throw new Error("HTTP 409 Conflict");
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const okData = await res.json().catch(() => ({}));
      if (typeof okData.updatedAt === "number" && Number.isFinite(okData.updatedAt)) {
        syncServerUpdatedAt = okData.updatedAt;
      }
      syncInitialized = true;
      syncLastPayloadHash = payloadHash;
      syncDirty = false;
      syncError = "";
      syncPrefs.lastSyncedAt = Date.now();
      saveSyncPrefs();
      return true;
    } catch (err) {
      console.warn("Sync push failed:", err);
      syncError = err?.message || "네트워크 오류";
      if (!keepalive) {
        showToast("⚠ 클라우드 동기화 저장 실패 — 잠시 후 다시 시도해 주세요.");
      }
      return false;
    } finally {
      syncBusy = false;
      updateSyncUi();
    }
  }

  function pushSyncState(force = false, keepalive = false) {
    if (!syncCreds || window.location.protocol === "file:") return Promise.resolve(false);
    // For pagehide/keepalive, fire immediately without waiting in queue
    if (keepalive) {
      return doPushSyncState(force, true, 0);
    }
    return enqueueSyncOp(() => doPushSyncState(force, false, 0));
  }

  async function doPullAndMergeSync({ pushIfLocalNewer = true, silent = false } = {}) {
    if (!syncCreds || window.location.protocol === "file:") return false;
    syncLastPullAt = Date.now();
    syncBusy = true;
    updateSyncUi();

    try {
      const res = await fetch(`api/sync/${syncCreds.slotId}`, {
        method: "GET",
        cache: "no-store",
        headers: { "X-Sync-Auth": syncCreds.authToken }
      });

      if (res.status === 404) {
        // Brand-new slot on server -> push our current local progress
        syncServerUpdatedAt = null;
        syncInitialized = true;
        syncBusy = false;
        const ok = await doPushSyncState(true, false, 0);
        if (!silent && ok) showToast("☁️ 학습 기록 동기화를 시작했습니다!");
        return ok;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const { remoteHash, changed } = await applyRemoteBlobAndMerge(
        data.iv,
        data.ciphertext,
        Number(data.updatedAt)
      );

      syncInitialized = true;
      syncError = "";
      const mergedHash = await hashTextSha256(JSON.stringify(buildSyncPayloadObject()));
      syncLastPayloadHash = remoteHash;
      syncPrefs.lastSyncedAt = Date.now();
      saveSyncPrefs();

      if (pushIfLocalNewer && mergedHash !== remoteHash) {
        syncBusy = false;
        const pushOk = await doPushSyncState(true, false, 0);
        if (!pushOk) return false;
      } else {
        syncDirty = false;
      }

      if (!silent) {
        showToast(changed ? "☁️ 다른 기기의 최신 기록을 불러왔습니다!" : "☁️ 이미 최신 상태입니다.");
      }
      return true;
    } catch (err) {
      console.warn("Sync pull failed:", err);
      syncError = err?.message || "불러오기 실패";
      if (!silent) showToast("동기화에 실패했습니다. 연결 코드를 확인해 주세요.");
      return false;
    } finally {
      syncBusy = false;
      updateSyncUi();
    }
  }

  function pullAndMergeSync(opts = {}) {
    if (!syncCreds || window.location.protocol === "file:") return Promise.resolve(false);
    return enqueueSyncOp(() => doPullAndMergeSync(opts));
  }

  async function connectWithSyncKey(rawKey, sessionOnly, silent = false) {
    const cleanKey = extractSyncKey(rawKey);
    if (!cleanKey) {
      if (!silent) showToast("올바른 연결 코드나 링크가 아닙니다.");
      return false;
    }
    try {
      syncCreds = await deriveSyncCredentials(cleanKey, Boolean(sessionOnly));
      storeSyncKey(cleanKey, Boolean(sessionOnly));
      syncLastPayloadHash = "";
      syncServerUpdatedAt = null;
      syncInitialized = false;
      syncError = "";
      updateSyncUi();
      return await pullAndMergeSync({ pushIfLocalNewer: true, silent });
    } catch (err) {
      if (!silent) showToast(err.message || "동기화 키 연결 오류");
      return false;
    }
  }

  async function initZeroKnowledgeSync() {
    if (window.location.protocol === "file:") {
      updateSyncUi();
      return;
    }

    // 1. Check #sync=<key> QR / link fragment handoff (scrub immediately so it never stays in URL/history!)
    if (window.location.hash && window.location.hash.startsWith("#sync=")) {
      const hashVal = window.location.hash;
      try {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {}
      const keyFromHash = extractSyncKey(hashVal);
      if (keyFromHash) {
        const ok = await connectWithSyncKey(keyFromHash, false, true);
        if (ok) showToast("☁️ QR 기기 연결 완료! 진행도를 동기화했습니다.");
        return;
      }
    }

    // 2. Resume previously connected sync key silently
    const stored = readStoredSyncKey();
    if (stored) {
      try {
        syncCreds = await deriveSyncCredentials(stored.rawKey, stored.sessionOnly);
        updateSyncUi();
        await pullAndMergeSync({ pushIfLocalNewer: true, silent: true });
      } catch {
        syncCreds = null;
        updateSyncUi();
      }
    } else {
      updateSyncUi();
    }
  }

  function getDayData(dayNum = state.currentDay) {
    const all = window.DEUTSCH_DAYS || {};
    return all[dayNum] || all[availableDays[0]] || all[1];
  }

  function getBlockSecondsForDay(dayNum = state.currentDay) {
    const k = String(dayNum);
    if (!state.blockSeconds[k]) {
      state.blockSeconds[k] = { vocab: 0, grammar: 0, input: 0, output: 0 };
    }
    return state.blockSeconds[k];
  }

  // ---- Toast ----
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ---- Server-Side Shared-Cache ElevenLabs V4 TTS (Zero secrets in browser) ----
  const sharedAudioEl = new Audio();
  sharedAudioEl.preload = "auto";
  sharedAudioEl.playsInline = true;
  let speechSessionId = 0;

  let cachedDeVoice = null;
  function pickGermanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    cachedDeVoice =
      voices.find((v) => v.lang === "de-DE" && /google|microsoft|anna|katja|conrad|hedda/i.test(v.name)) ||
      voices.find((v) => v.lang === "de-DE") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de")) ||
      null;
    return cachedDeVoice;
  }

  if ("speechSynthesis" in window) {
    pickGermanVoice();
    window.speechSynthesis.onvoiceschanged = pickGermanVoice;
  }

  function speakBrowserFallback(text, rate = 0.95, onEnd = null) {
    const clean = String(text || "").trim().replace(/^[A-Za-zÄÖÜäöüß]+:\s+/, "");
    if (!clean || !("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "de-DE";
    utter.rate = rate;
    const voice = cachedDeVoice || pickGermanVoice();
    if (voice) utter.voice = voice;
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
  }

  function stopCurrentAudioOnly() {
    speechSessionId++;
    try {
      sharedAudioEl.pause();
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
      sharedAudioEl.onloadedmetadata = null;
    } catch {}
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function stopGermanSpeech() {
    playAllActive = false;
    stopCurrentAudioOnly();
    document.querySelectorAll(".sentence-row.speaking").forEach((el) => el.classList.remove("speaking"));
  }

  function speakGerman(text, rate = 0.95, onEnd = null) {
    const cleanText = String(text || "").trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    stopCurrentAudioOnly();
    const mySession = speechSessionId;

    // If opened directly via file:// without web server, fall back cleanly
    if (window.location.protocol === "file:") {
      speakBrowserFallback(cleanText, rate, onEnd);
      return;
    }

    // Use GET api/tts directly on the shared Audio element so iOS/Android Safari keeps user-gesture playback unlocked!
    const url = `api/tts?text=${encodeURIComponent(cleanText)}`;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (mySession === speechSessionId) {
        if (onEnd) onEnd();
      }
    };

    const handleFailure = () => {
      if (settled || mySession !== speechSessionId) return;
      settled = true;
      showToast("서버 TTS 일시 오류 — 브라우저 독일어 음성으로 대체합니다.");
      speakBrowserFallback(cleanText, rate, onEnd);
    };

    sharedAudioEl.onended = finish;
    sharedAudioEl.onerror = handleFailure;
    sharedAudioEl.onloadedmetadata = () => {
      if (mySession === speechSessionId) {
        sharedAudioEl.playbackRate = rate;
      }
    };

    sharedAudioEl.src = url;
    sharedAudioEl.playbackRate = rate;
    const playPromise = sharedAudioEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        if (mySession !== speechSessionId) return;
        console.warn("Server audio play error:", err);
        handleFailure();
      });
    }
  }

  // ---- Formatting ----
  function formatHMS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function formatHM(totalSec) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    return `${h}h ${String(m).padStart(2, "0")}m`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Theme ----
  function applyTheme() {
    state.theme = state.theme === "night" ? "night" : "paper";
    document.documentElement.setAttribute("data-theme", state.theme);
    const tBtn = document.getElementById("themeToggle");
    if (tBtn) tBtn.textContent = state.theme === "night" ? "📓 종이" : "🌙 야간";
  }

  // ---- Navigation ----
  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    if (viewName === "vocab") {
      setVocabSubMode(vocabSubMode, false);
    } else if (viewName === "grammar") {
      renderGrammarView();
    } else if (viewName === "reading") {
      renderReadingView();
    } else if (viewName === "output") {
      renderOutputView();
    } else if (viewName === "dashboard") {
      renderDashboard();
    }
  }

  // ---- Dynamic Day Pack Loader (no hardcoded day list in index.html!) ----
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.body.appendChild(s);
    });
  }

  async function discoverAndLoadDays() {
    let manifest = null;
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("api/days", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.days) && data.days.length) {
            manifest = data.days;
          }
        }
      } catch {}
    }

    // Fallback when opened directly via file:// without server:
    // Probe data/day01.js, day02.js, ... sequentially until the first missing file.
    if (!manifest) {
      const maxDays = Number(ROADMAP?.totalDays || 90);
      for (let d = 1; d <= maxDays; d++) {
        const fname = `data/day${String(d).padStart(2, "0")}.js`;
        try {
          await loadScript(fname);
        } catch {
          break;
        }
      }
    } else {
      await Promise.all(
        manifest.map((item) => loadScript(item.file).catch(() => null))
      );
    }

    const loaded = Object.keys(window.DEUTSCH_DAYS || {})
      .map(Number)
      .filter((n) => !Number.isNaN(n))
      .sort((a, b) => a - b);
    availableDays = loaded.length ? loaded : [1];
    if (!availableDays.includes(state.currentDay)) {
      state.currentDay = availableDays[0];
    }
  }

  function selectDay(dayNum) {
    if (!availableDays.includes(dayNum)) return;
    state.currentDay = dayNum;
    state.currentDayUpdatedAt = Date.now();
    vocabStudyShowAll = false;
    studyHistory = [];
    currentReadingIdx = 0;
    stopGermanSpeech();
    saveState();
    syncDayControls();
    renderAll();
    showToast(`Day ${state.currentDay}로 전환했습니다.`);
  }

  function syncDayControls() {
    const pack = window.DEUTSCH_DAYS?.[state.currentDay];
    const meta = ROADMAP.days.find((d) => d.day === state.currentDay);
    const phase = pack?.phase || meta?.phase || "A1";
    const phaseEl = document.getElementById("dayTriggerPhase");
    const labelEl = document.getElementById("dayTriggerLabel");
    if (phaseEl) phaseEl.textContent = phase;
    if (labelEl) labelEl.textContent = `Day ${state.currentDay}`;

    const idx = availableDays.indexOf(state.currentDay);
    const prevBtn = document.getElementById("prevDayBtn");
    const nextBtn = document.getElementById("nextDayBtn");
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx < 0 || idx >= availableDays.length - 1;
  }

  function renderDayPickerModal() {
    const levelsEl = document.getElementById("dayPickerLevels");
    const metaEl = document.getElementById("dayPickerMeta");
    const gridEl = document.getElementById("dayPickerGrid");
    if (!levelsEl || !gridEl) return;

    const loadedMap = window.DEUTSCH_DAYS || {};
    levelsEl.innerHTML = "";
    ROADMAP.phases.forEach((p) => {
      const phaseDays = ROADMAP.days.filter((d) => d.phase === p.id);
      const readyCount = phaseDays.filter((d) => Boolean(loadedMap[d.day])).length;
      const doneCount = phaseDays.filter((d) => Boolean(state.completedDays[d.day])).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-tab-btn ${dayPickerPhase === p.id ? "active" : ""}`;
      btn.style.setProperty("--level-color", p.color);
      btn.innerHTML = `
        <div class="level-tab-top">
          <span class="level-tab-code">${p.id}</span>
          <span class="level-tab-range">${escapeHtml(p.days)}</span>
        </div>
        <div class="level-tab-sub">${readyCount ? `${readyCount}일 학습 가능${doneCount ? ` · ${doneCount}완료` : ""}` : "준비 예정"}</div>
      `;
      btn.addEventListener("click", () => {
        dayPickerPhase = p.id;
        renderDayPickerModal();
      });
      levelsEl.appendChild(btn);
    });

    const activePhaseObj = ROADMAP.phases.find((p) => p.id === dayPickerPhase) || ROADMAP.phases[0];
    const daysInPhase = ROADMAP.days.filter((d) => d.phase === dayPickerPhase);
    const readyInPhase = daysInPhase.filter((d) => Boolean(loadedMap[d.day])).length;
    if (metaEl && activePhaseObj) {
      metaEl.innerHTML = `
        <strong>${escapeHtml(activePhaseObj.name)} (${escapeHtml(activePhaseObj.days)})</strong>
        <span>누적 목표 ${activePhaseObj.vocabGoal.toLocaleString()}단어 · ${readyInPhase} / ${daysInPhase.length}일 준비됨</span>
      `;
    }

    gridEl.innerHTML = "";
    daysInPhase.forEach((d) => {
      const pack = loadedMap[d.day];
      const isReady = Boolean(pack);
      const isCurrent = d.day === state.currentDay;
      const isDone = Boolean(state.completedDays[d.day]);

      let footText = d.vocabTarget ? `목표 +${d.vocabTarget}단어 · 준비 예정` : "복습·평가 · 준비 예정";
      if (isReady) {
        const list = pack.vocab || [];
        if (list.length === 0) {
          footText = "복습·평가일 (신규 0단어)";
        } else {
          const masteredCnt = list.filter((v) => isMastered(v.id)).length;
          footText = `${list.length}단어 · 마스터 ${masteredCnt}/${list.length}`;
        }
      }

      const pillHtml = isCurrent
        ? `<span class="day-pick-pill current">학습 중</span>`
        : isDone
        ? `<span class="day-pick-pill done">✓ 완료</span>`
        : isReady
        ? `<span class="day-pick-pill">학습 가능</span>`
        : `<span class="day-pick-pill">준비 중</span>`;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `day-pick-card ${isCurrent ? "current" : ""} ${isReady ? "" : "locked"}`;
      card.innerHTML = `
        <div class="day-pick-head">
          <span class="day-pick-num">Day ${d.day}</span>
          ${pillHtml}
        </div>
        <div class="day-pick-title">${escapeHtml(d.title)}</div>
        <div class="day-pick-foot">${escapeHtml(footText)}</div>
      `;
      card.addEventListener("click", () => {
        if (!isReady) {
          showToast(`Day ${d.day} (${d.phase}) 콘텐츠는 아직 준비 중입니다.`);
          return;
        }
        closeDayPicker();
        if (d.day !== state.currentDay) {
          selectDay(d.day);
        }
      });
      gridEl.appendChild(card);
    });
  }

  function openDayPicker() {
    const meta = ROADMAP.days.find((d) => d.day === state.currentDay);
    dayPickerPhase = meta?.phase || "A1";
    renderDayPickerModal();
    const modal = document.getElementById("dayPickerModal");
    if (modal) modal.style.display = "flex";
    const trig = document.getElementById("dayPickerTrigger");
    if (trig) trig.setAttribute("aria-expanded", "true");
  }

  function closeDayPicker() {
    const modal = document.getElementById("dayPickerModal");
    if (modal) modal.style.display = "none";
    const trig = document.getElementById("dayPickerTrigger");
    if (trig) trig.setAttribute("aria-expanded", "false");
  }

  // ---- Topbar & Custom Level -> Day Switcher ----
  function initDaySwitcher() {
    const countEl = document.getElementById("dayReadyCount");
    if (countEl) countEl.textContent = `${availableDays.length}일 준비됨`;

    document.getElementById("dayPickerTrigger").addEventListener("click", openDayPicker);
    document.getElementById("dayPickerClose").addEventListener("click", closeDayPicker);
    document.getElementById("dayPickerModal").addEventListener("click", (e) => {
      if (e.target.id === "dayPickerModal") closeDayPicker();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const dp = document.getElementById("dayPickerModal");
        if (dp && dp.style.display !== "none") closeDayPicker();
      }
    });

    document.getElementById("prevDayBtn").addEventListener("click", () => {
      const idx = availableDays.indexOf(state.currentDay);
      if (idx > 0) selectDay(availableDays[idx - 1]);
    });
    document.getElementById("nextDayBtn").addEventListener("click", () => {
      const idx = availableDays.indexOf(state.currentDay);
      if (idx >= 0 && idx < availableDays.length - 1) selectDay(availableDays[idx + 1]);
    });

    syncDayControls();
  }

  function updateHeaderStats() {
    const dayData = getDayData();
    document.getElementById("headerPhase").textContent = `Phase · ${dayData.phase}`;
    document.getElementById("headerTitle").textContent = dayData.title;

    const completedCount = Object.values(state.completedDays).filter(Boolean).length;
    const remainDays = Math.max(0, ROADMAP.totalDays - completedCount);
    document.getElementById("ddayValue").textContent = `D-${remainDays}`;

    const secs = getBlockSecondsForDay();
    const totalTodaySec = Object.values(secs).reduce((a, b) => a + b, 0);
    document.getElementById("todayHoursValue").textContent = `${formatHM(totalTodaySec)} / ${ROADMAP.dailyHoursTarget}h`;

    const allVocab = dayData.vocab || [];
    const masteredLabelEl = document.getElementById("masteredCountLabel");
    if (allVocab.length === 0) {
      const cumVocab = getCumulativeVocabUpTo(state.currentDay);
      const cumMastered = cumVocab.filter((v) => isMastered(v.id)).length;
      if (masteredLabelEl) masteredLabelEl.textContent = "누적 마스터";
      document.getElementById("masteredCountValue").textContent = `${cumMastered} / ${cumVocab.length}`;
    } else {
      const mastered = allVocab.filter((v) => isMastered(v.id)).length;
      if (masteredLabelEl) masteredLabelEl.textContent = "마스터 단어";
      document.getElementById("masteredCountValue").textContent = `${mastered} / ${allVocab.length}`;
    }

    const todayDue = allVocab.filter((v) => isDue(v.id)).length;
    const allLoaded = getAllLoadedVocab();
    const totalReviewDue = allLoaded.filter((v) => isReviewDue(v.id)).length;
    const otherDaysReviewDue = allLoaded.filter((v) => v._day !== state.currentDay && isReviewDue(v.id)).length;
    document.getElementById("dueBadge").textContent = String(todayDue + otherDaysReviewDue);

    const reviewTabCnt = document.getElementById("vocabReviewTabCnt");
    if (reviewTabCnt) {
      reviewTabCnt.textContent = `(${totalReviewDue})`;
    }

    // KPI Cards
    document.getElementById("kpiRoadmap").textContent = `${completedCount} / ${ROADMAP.totalDays}일`;
    document.getElementById("kpiRoadmapBar").style.width = `${Math.min(100, (completedCount / ROADMAP.totalDays) * 100)}%`;

    const targetSec = ROADMAP.dailyHoursTarget * 3600;
    const hourPct = Math.min(100, Math.round((totalTodaySec / targetSec) * 100));
    document.getElementById("kpiHours").textContent = `${hourPct}%`;
    document.getElementById("kpiHoursBar").style.width = `${hourPct}%`;

    const drills = dayData.grammar.drills || [];
    const readings = dayData.readings || [];
    const correctDrills = drills.filter((d) => state.drillResults[d.id]?.correct).length;
    const wrongDrills = drills.filter((d) => state.drillResults[d.id] && !state.drillResults[d.id].correct).length;
    document.getElementById("kpiGrammar").textContent = `${correctDrills} / ${drills.length}`;
    document.getElementById("kpiGrammarBar").style.width = drills.length ? `${Math.round((correctDrills / drills.length) * 100)}%` : "0%";
    document.getElementById("kpiErrors").textContent = `${wrongDrills}개`;
    document.getElementById("errorTabCount").textContent = `(${wrongDrills})`;

    // Dynamic tab & quick-launch labels per Day
    const shortTopic = String(dayData.title || "").replace(/^Day\s*\d+\s*·\s*/, "");
    const qlVocab = document.getElementById("qlVocabTitle");
    if (qlVocab) {
      qlVocab.textContent = allVocab.length
        ? `🃏 단어장 ${allVocab.length}개 돌리기`
        : "🔁 누적 단어 총복습하기";
    }
    const qlGrammar = document.getElementById("qlGrammarTitle");
    if (qlGrammar) qlGrammar.textContent = `📐 문법 ${drills.length}문제 드릴`;
    const qlGrammarSub = document.getElementById("qlGrammarSub");
    if (qlGrammarSub) qlGrammarSub.textContent = shortTopic;
    const qlReading = document.getElementById("qlReadingTitle");
    if (qlReading) qlReading.textContent = `📖 독해 ${readings.length}편 & 쉐도잉`;
    const gDrillTab = document.getElementById("grammarDrillTabBtn");
    if (gDrillTab) gDrillTab.textContent = `실전 드릴 (${drills.length}문제)`;
  }

  // ---- Dashboard & 8-Hour Timer ----
  function renderDashboard() {
    updateHeaderStats();
    const dayData = getDayData();
    const secs = getBlockSecondsForDay();

    const activeMeta = ROADMAP.blocks.find((b) => b.id === state.activeBlock) || ROADMAP.blocks[0];
    const elapsed = secs[activeMeta.id] || 0;
    const target = activeMeta.targetMinutes * 60;
    const remain = Math.max(0, target - elapsed);

    document.getElementById("activeBlockLabel").textContent = activeMeta.name;
    document.getElementById("timerClock").textContent = formatHMS(elapsed);
    document.getElementById("timerSub").textContent = `목표 ${formatHMS(target)} · 남은 시간 ${formatHMS(remain)}`;
    document.getElementById("timerStartPause").textContent = timerRunning ? "⏸ 일시정지" : "▶ 타이머 시작";

    const miniBar = document.getElementById("miniTimerBar");
    miniBar.style.display = timerRunning ? "flex" : "none";
    document.getElementById("miniTimerText").textContent = `${activeMeta.id.toUpperCase()} ${formatHMS(elapsed)}`;

    const blockList = document.getElementById("blockList");
    blockList.innerHTML = "";
    ROADMAP.blocks.forEach((b) => {
      const bSec = secs[b.id] || 0;
      const pct = Math.min(100, Math.round((bSec / (b.targetMinutes * 60)) * 100));
      const div = document.createElement("div");
      div.className = `block-item ${b.id === state.activeBlock ? "active" : ""}`;
      div.innerHTML = `
        <div class="block-item-top">
          <span>${escapeHtml(b.name)}</span>
          <span>${formatHM(bSec)} / 2h (${pct}%)</span>
        </div>
        <div class="block-desc">${escapeHtml(b.desc)}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%; background:${b.color};"></div></div>
      `;
      div.addEventListener("click", () => {
        state.activeBlock = b.id;
        saveState();
        renderDashboard();
      });
      blockList.appendChild(div);
    });

    // Checklist
    document.getElementById("daySummary").textContent = dayData.summary;
    const dayKey = String(state.currentDay);
    if (!state.checklist[dayKey]) state.checklist[dayKey] = {};
    const listEl = document.getElementById("dayChecklist");
    listEl.innerHTML = "";
    let doneCount = 0;
    dayData.checklist.forEach((item, idx) => {
      const checked = Boolean(state.checklist[dayKey][idx]);
      if (checked) doneCount++;
      const label = document.createElement("label");
      label.className = `check-item ${checked ? "done" : ""}`;
      label.innerHTML = `<input type="checkbox" ${checked ? "checked" : ""} /><span>${escapeHtml(item)}</span>`;
      label.querySelector("input").addEventListener("change", (e) => {
        const now = Date.now();
        state.checklist[dayKey][idx] = e.target.checked;
        if (!state.checklistUpdatedAt) state.checklistUpdatedAt = {};
        state.checklistUpdatedAt[`${dayKey}_${idx}`] = now;
        // Auto-mark day completed if all 4 missions done
        const allDone = dayData.checklist.every((_, i) => state.checklist[dayKey][i]);
        if (allDone) {
          state.completedDays[state.currentDay] = true;
          if (!state.completedDaysUpdatedAt) state.completedDaysUpdatedAt = {};
          state.completedDaysUpdatedAt[String(state.currentDay)] = now;
          showToast(`🎉 Day ${state.currentDay} 4개 블록 미션을 모두 완료했습니다!`);
        }
        saveState();
        renderDashboard();
      });
      listEl.appendChild(label);
    });
    document.getElementById("checklistProgress").textContent = `${doneCount} / ${dayData.checklist.length} 완료`;
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      saveState();
      renderDashboard();
      showToast("타이머를 일시정지했습니다.");
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        const secs = getBlockSecondsForDay();
        secs[state.activeBlock] = (secs[state.activeBlock] || 0) + 1;
        if (secs[state.activeBlock] % 5 === 0) saveState({ sync: false });
        renderDashboard();
      }, 1000);
      renderDashboard();
      showToast("집중 타이머 시작! 화이팅 💪");
    }
  }

  // ---- Simplified Vocab & Review Engine (Again / Good / Skip) ----
  function getSrs(id) {
    return state.srs[id] || { reps: 0, intervalDays: 0, ease: 2.5, nextReviewAt: 0, lastRating: 0, skipped: false };
  }

  function isSkipped(id) {
    return Boolean(state.srs[id]?.skipped);
  }

  function isStudied(id) {
    const rec = state.srs[id];
    return Boolean(rec && !rec.skipped && (rec.reps > 0 || rec.lastRating > 0 || rec.updatedAt > 0));
  }

  function isDue(id) {
    if (isSkipped(id)) return false;
    const rec = getSrs(id);
    if (rec.lastRating === 1 || rec.lastRating === 2) {
      return rec.nextReviewAt <= Date.now() + 10 * 60 * 1000;
    }
    return rec.nextReviewAt <= Date.now();
  }

  function isReviewDue(id) {
    return isStudied(id) && isDue(id);
  }

  function isHardCard(id) {
    if (isSkipped(id)) return false;
    const rec = state.srs[id];
    return Boolean(rec && (rec.lastRating === 1 || rec.lastRating === 2));
  }

  function isMastered(id) {
    if (isSkipped(id)) return true;
    const rec = getSrs(id);
    return rec.reps >= 2 || rec.intervalDays >= 3;
  }

  function computeSrsOutcome(rec, action, now = Date.now()) {
    const DAY = 24 * 60 * 60 * 1000;
    const next = Object.assign(
      { reps: 0, intervalDays: 0, ease: 2.5, nextReviewAt: 0, lastRating: 0, skipped: false },
      rec
    );

    if (action === "skip") {
      next.skipped = true;
      next.lastRating = 4;
      next.reps = Math.max(2, Number(next.reps || 0));
      next.intervalDays = 365;
      next.nextReviewAt = now + 365 * DAY;
      next.updatedAt = now;
      return next;
    }

    if (action === "unskip") {
      next.skipped = false;
      next.lastRating = 0;
      next.reps = 0;
      next.intervalDays = 0;
      next.nextReviewAt = 0;
      next.updatedAt = now;
      return next;
    }

    next.skipped = false;
    if (action === "again" || action === 1) {
      next.lastRating = 1;
      next.reps = 0;
      next.intervalDays = 0;
      next.nextReviewAt = now;
    } else {
      // Simplified 2-button progression: 1일 -> 4일 -> 14일 -> 30일
      next.lastRating = 3;
      next.reps = Number(next.reps || 0) + 1;
      const schedule = [1, 4, 14, 30];
      next.intervalDays = schedule[Math.min(next.reps - 1, schedule.length - 1)];
      next.nextReviewAt = now + next.intervalDays * DAY;
    }
    next.updatedAt = now;
    return next;
  }

  function formatGoodIntervalLabel(intervalDays) {
    if (intervalDays <= 1) return "내일 복습";
    if (intervalDays < 14) return `${intervalDays}일 뒤 복습`;
    if (intervalDays < 30) return "2주 뒤 복습";
    return "한 달 뒤 복습";
  }

  function updateSrsButtonLabels(containerSelector, rec, practiceMode = false) {
    document.querySelectorAll(`${containerSelector} .srs-btn`).forEach((btn) => {
      const action = btn.dataset.rate;
      const sub = btn.querySelector("span");
      if (!sub) return;
      if (action === "again") {
        sub.textContent = "오늘 다시 보기";
      } else if (practiceMode) {
        sub.textContent = "연습 통과";
      } else {
        const preview = computeSrsOutcome(rec, "good");
        sub.textContent = formatGoodIntervalLabel(preview.intervalDays);
      }
    });
  }

  function formatCardSrsStatus(id) {
    if (isSkipped(id)) return "복습 제외";
    if (!isStudied(id)) return "새 단어";
    const rec = getSrs(id);
    if (rec.lastRating === 1 || rec.lastRating === 2) return "다시 볼 단어";
    if (isMastered(id)) return `마스터 · ${Math.max(1, Math.round(rec.intervalDays))}일 간격`;
    return `복습 ${rec.reps}회`;
  }

  function syncUndoButtons() {
    const fcUndo = document.getElementById("fcUndoBtn");
    const fcEmptyUndo = document.getElementById("fcEmptyUndoBtn");
    const revUndo = document.getElementById("revUndoBtn");
    const revEmptyUndo = document.getElementById("revEmptyUndoBtn");
    if (fcUndo) fcUndo.style.display = studyHistory.length ? "inline-flex" : "none";
    if (fcEmptyUndo) fcEmptyUndo.style.display = studyHistory.length ? "inline-flex" : "none";
    if (revUndo) revUndo.style.display = reviewHistory.length ? "inline-flex" : "none";
    if (revEmptyUndo) revEmptyUndo.style.display = reviewHistory.length ? "inline-flex" : "none";
  }

  function rateCard(id, action) {
    const current = vocabQueue[vocabIndex];
    if (!current) return;

    studyHistory.push({
      id: current.id,
      card: current,
      prevRec: state.srs[id] ? Object.assign({}, state.srs[id]) : null,
      prevQueue: vocabQueue.slice(),
      prevIndex: vocabIndex
    });
    if (studyHistory.length > 30) studyHistory.shift();

    const rec = getSrs(id);
    state.srs[id] = computeSrsOutcome(rec, action, Date.now());
    saveState();
    updateHeaderStats();

    cardFlipped = false;
    if (!vocabStudyShowAll || action === "skip") {
      vocabQueue.splice(vocabIndex, 1);
      if (action === "again") {
        vocabQueue.push(current);
      }
      if (vocabIndex >= vocabQueue.length) vocabIndex = 0;
    } else {
      vocabIndex = (vocabIndex + 1) % Math.max(1, vocabQueue.length);
    }
    if (action === "skip") {
      showToast(`⏭ '${current.word}' 복습에서 제외했습니다. (Z로 되돌리기)`);
    }
    renderFlashcard();
  }

  function undoStudyCard() {
    if (!studyHistory.length) return;
    const snap = studyHistory.pop();
    if (snap.prevRec) state.srs[snap.id] = snap.prevRec;
    else delete state.srs[snap.id];
    vocabQueue = snap.prevQueue;
    vocabIndex = Math.min(snap.prevIndex, Math.max(0, vocabQueue.length - 1));
    cardFlipped = false;
    saveState();
    updateHeaderStats();
    renderFlashcard();
    showToast(`↩ '${snap.card.word}' 카드를 되돌렸습니다.`);
  }

  function getAllLoadedVocab() {
    const allDays = window.DEUTSCH_DAYS || {};
    const result = [];
    availableDays.forEach((d) => {
      const pack = allDays[d];
      const list = pack?.vocab || [];
      list.forEach((v) => result.push(Object.assign({}, v, { _day: d, _phase: pack.phase || "A1" })));
    });
    return result;
  }

  function getCumulativeVocabUpTo(maxDay = state.currentDay) {
    const allDays = window.DEUTSCH_DAYS || {};
    const result = [];
    availableDays
      .filter((d) => d <= maxDay)
      .forEach((d) => {
        const list = allDays[d]?.vocab || [];
        list.forEach((v) => result.push(Object.assign({}, v, { _day: d })));
      });
    return result;
  }

  function setVocabSubMode(mode, rebuildReview = true) {
    vocabSubMode = mode;
    document.querySelectorAll("#vocabModeTabs .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.vmode === mode);
    });
    const studyPane = document.getElementById("vocabStudyPane");
    const reviewPane = document.getElementById("vocabReviewPane");
    const listPane = document.getElementById("vocabListPane");
    const studyCtrl = document.getElementById("vocabStudyControls");
    const reviewCtrl = document.getElementById("vocabReviewControls");

    if (studyPane) studyPane.style.display = mode === "study" ? "" : "none";
    if (reviewPane) reviewPane.style.display = mode === "review" ? "" : "none";
    if (listPane) listPane.style.display = mode === "list" ? "block" : "none";
    if (studyCtrl) studyCtrl.style.display = mode === "review" ? "none" : "";
    if (reviewCtrl) reviewCtrl.style.display = mode === "review" ? "" : "none";

    if (mode === "study") {
      rebuildVocabQueue(false);
      renderFlashcard();
    } else if (mode === "review") {
      renderReviewView(rebuildReview);
    } else if (mode === "list") {
      renderVocabTable();
    }
  }

  function populateVocabCategories() {
    const sel = document.getElementById("vocabCatFilter");
    const dayData = getDayData();
    const cats = [...new Set((dayData.vocab || []).map((v) => v.cat))];
    sel.innerHTML = `<option value="all">전체 주제 (${dayData.vocab.length})</option>`;
    cats.forEach((c) => {
      const count = dayData.vocab.filter((v) => v.cat === c).length;
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = `${c} (${count})`;
      sel.appendChild(opt);
    });
  }

  function getActiveVocabSource() {
    return getDayData().vocab || [];
  }

  function rebuildVocabQueue(resetIdx = true) {
    const cat = document.getElementById("vocabCatFilter").value;
    const source = getActiveVocabSource();

    const listTab = document.getElementById("vocabListTabBtn");
    if (listTab) listTab.textContent = `전체 목록 (${source.length})`;

    vocabQueue = source.filter((v) => {
      if (cat !== "all" && v.cat !== cat) return false;
      if (isSkipped(v.id)) return false;
      if (vocabStudyShowAll) return true;
      return isDue(v.id);
    });
    if (resetIdx || vocabIndex >= vocabQueue.length) vocabIndex = 0;
    cardFlipped = false;
  }

  function getWordStyleKey(card) {
    if (card.article === "der") return "der";
    if (card.article === "die") return "die";
    if (card.article === "das") return "das";
    if (card.type === "verb") return "verb";
    return "adj";
  }

  function renderFlashcard() {
    const fc = document.getElementById("flashcard");
    const empty = document.getElementById("fcEmptyState");
    const source = getActiveVocabSource();
    syncUndoButtons();

    if (!vocabQueue.length) {
      fc.style.display = "none";
      empty.style.display = "flex";
      const titleEl = document.getElementById("fcEmptyTitle");
      const descEl = document.getElementById("fcEmptyDesc");
      const showAllBtn = document.getElementById("fcShowAllBtn");
      const activeNonSkipped = source.filter((v) => !isSkipped(v.id));
      if (source.length === 0) {
        if (titleEl) titleEl.textContent = "🔁 오늘은 복습 & 점검의 날입니다!";
        if (descEl) descEl.textContent = "신규 단어 부담 없이 지금까지 배운 단어를 누적 복습하고, 문법 점검 테스트로 실력을 다져 보세요.";
        if (showAllBtn) showAllBtn.style.display = "none";
      } else if (activeNonSkipped.length === 0) {
        if (titleEl) titleEl.textContent = "✅ 오늘 단어를 모두 완료(복습 제외)했습니다!";
        if (descEl) descEl.textContent = "전체 목록 탭에서 제외한 단어를 언제든 다시 복습에 넣을 수 있어요.";
        if (showAllBtn) showAllBtn.style.display = "none";
      } else {
        if (titleEl) titleEl.textContent = "🎉 오늘 단어를 모두 학습했습니다!";
        if (descEl) descEl.textContent = "복습할 단어가 있는지 확인하거나, 오늘 단어를 한 번 더 둘러볼 수 있어요.";
        if (showAllBtn) showAllBtn.style.display = "";
      }
      return;
    }
    fc.style.display = "flex";
    empty.style.display = "none";

    const card = vocabQueue[vocabIndex];
    const styleKey = getWordStyleKey(card);

    fc.className = `flashcard border-${styleKey}`;
    document.getElementById("fcCat").textContent = card._day ? `Day ${card._day} · ${card.cat}` : card.cat;
    document.getElementById("fcCounter").textContent = `${vocabIndex + 1} / ${vocabQueue.length}`;

    const srsPill = document.getElementById("fcSrsPill");
    if (srsPill) {
      if (isStudied(card.id)) {
        srsPill.style.display = "inline-block";
        srsPill.textContent = formatCardSrsStatus(card.id);
      } else {
        srsPill.style.display = "none";
      }
    }

    const artEl = document.getElementById("fcArticle");
    if (card.article) {
      artEl.style.display = "inline-block";
      artEl.textContent = card.article;
      artEl.className = `fc-article g-${styleKey}`;
    } else {
      artEl.style.display = "inline-block";
      artEl.textContent = card.type === "verb" ? "동사" : "형용사·부사";
      artEl.className = `fc-article g-${styleKey}`;
    }

    document.getElementById("fcWord").textContent = card.word;
    document.getElementById("fcPlural").textContent = card.plural
      ? `복수: ${card.plural}`
      : card.extra || "";

    document.getElementById("fcMeaning").textContent = card.meaning;
    document.getElementById("fcExampleDe").textContent = card.example;
    document.getElementById("fcExampleKo").textContent = card.exampleKo;

    updateSrsButtonLabels("#vocabStudyPane", getSrs(card.id), false);

    document.getElementById("fcBack").style.display = cardFlipped ? "block" : "none";
    const frontActions = document.getElementById("fcFrontActions");
    if (frontActions) frontActions.style.display = cardFlipped ? "none" : "flex";
  }

  // ---- Multi-Day Combined Review (inside Vocab view) ----
  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function getVocabAvailableDays() {
    const allDays = window.DEUTSCH_DAYS || {};
    return availableDays.filter((d) => (allDays[d]?.vocab || []).length > 0);
  }

  function getStudiedOrCompletedDays() {
    const allDays = window.DEUTSCH_DAYS || {};
    const vocabDays = getVocabAvailableDays();
    const matched = vocabDays.filter((d) => {
      if (state.completedDays[d]) return true;
      const list = allDays[d]?.vocab || [];
      return list.some((v) => isStudied(v.id));
    });
    if (matched.length) return matched;
    const upToCurrent = vocabDays.filter((d) => d <= state.currentDay);
    if (upToCurrent.length) return upToCurrent;
    return vocabDays.length ? [vocabDays[0]] : [state.currentDay];
  }

  function ensureReviewDaySelection() {
    const vocabDays = getVocabAvailableDays();
    if (!reviewSelectionManual || reviewSelectedDays.size === 0) {
      reviewSelectedDays = new Set(getStudiedOrCompletedDays());
    } else {
      for (const d of [...reviewSelectedDays]) {
        if (!vocabDays.includes(d)) reviewSelectedDays.delete(d);
      }
      if (reviewSelectedDays.size === 0) {
        reviewSelectedDays = new Set(getStudiedOrCompletedDays());
        reviewSelectionManual = false;
      }
    }
  }

  function getReviewPoolForSelectedDays() {
    ensureReviewDaySelection();
    return getAllLoadedVocab().filter((v) => reviewSelectedDays.has(v._day));
  }

  function formatRelativeHours(ms) {
    const mins = Math.max(1, Math.round(ms / 60000));
    if (mins < 60) return `약 ${mins}분 뒤`;
    const hrs = Math.round(mins / 60);
    if (hrs < 48) return `약 ${hrs}시간 뒤`;
    return `약 ${Math.round(hrs / 24)}일 뒤`;
  }

  function renderReviewMetaAndChips() {
    ensureReviewDaySelection();
    const allDays = window.DEUTSCH_DAYS || {};
    const chipsWrap = document.getElementById("reviewDayChips");
    if (chipsWrap) {
      chipsWrap.innerHTML = "";
      getVocabAvailableDays().forEach((d) => {
        const list = allDays[d]?.vocab || [];
        const dueCnt = list.filter((v) => isReviewDue(v.id)).length;
        const isDone = Boolean(state.completedDays[d]);
        const selected = reviewSelectedDays.has(d);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `day-chip ${selected ? "selected" : ""}`;
        btn.innerHTML =
          `Day ${d}` +
          (isDone ? `<span class="day-chip-done" title="완료한 Day">✓</span>` : "") +
          (dueCnt > 0 ? `<span class="day-chip-due" title="복습할 단어 ${dueCnt}개">${dueCnt}</span>` : "");
        btn.addEventListener("click", () => {
          reviewSelectionManual = true;
          if (reviewSelectedDays.has(d)) {
            if (reviewSelectedDays.size > 1) reviewSelectedDays.delete(d);
            else showToast("최소 1개 Day는 선택되어 있어야 합니다.");
          } else {
            reviewSelectedDays.add(d);
          }
          renderReviewView(true);
        });
        chipsWrap.appendChild(btn);
      });
    }

    const pool = getReviewPoolForSelectedDays().filter((v) => !isSkipped(v.id));
    const dueList = pool.filter((v) => isReviewDue(v.id));
    const hardList = pool.filter((v) => isHardCard(v.id));

    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setTxt("rmDueCount", `(${dueList.length})`);
    setTxt("rmHardCount", `(${hardList.length})`);
    setTxt("rmAllCount", `(${pool.length})`);

    const shufBtn = document.getElementById("revShuffleBtn");
    if (shufBtn) shufBtn.classList.toggle("active", reviewShuffle);
    const revBtn = document.getElementById("revReverseBtn");
    if (revBtn) revBtn.classList.toggle("active", reviewReverse);

    document.querySelectorAll("#reviewModeTabs .chip-toggle").forEach((b) => {
      b.classList.toggle("active", b.dataset.rmode === reviewMode);
    });
  }

  function rebuildReviewQueue(resetIdx = true) {
    const pool = getReviewPoolForSelectedDays().filter((v) => !isSkipped(v.id));
    let list;
    if (reviewMode === "due") {
      list = pool.filter((v) => isReviewDue(v.id));
      list.sort((a, b) => Number(getSrs(a.id).nextReviewAt || 0) - Number(getSrs(b.id).nextReviewAt || 0));
    } else if (reviewMode === "hard") {
      list = pool.filter((v) => isHardCard(v.id));
    } else {
      list = pool.slice();
    }

    reviewQueue = reviewShuffle ? shuffleArray(list) : list;
    if (resetIdx || reviewIndex >= reviewQueue.length) reviewIndex = 0;
    reviewFlipped = false;
  }

  function renderReviewCard() {
    const fc = document.getElementById("revFlashcard");
    const empty = document.getElementById("revEmptyState");
    if (!fc || !empty) return;
    syncUndoButtons();

    if (!reviewQueue.length) {
      fc.style.display = "none";
      empty.style.display = "flex";

      const titleEl = document.getElementById("revEmptyTitle");
      const descEl = document.getElementById("revEmptyDesc");
      const pool = getReviewPoolForSelectedDays();
      const studiedPool = pool.filter((v) => isStudied(v.id));

      if (reviewMode === "due") {
        if (!studiedPool.length) {
          titleEl.textContent = "🌱 아직 학습한 단어가 없습니다";
          descEl.textContent = "먼저 '오늘의 단어'에서 단어를 외우면, 복습할 때가 되었을 때 여기에 자동으로 모입니다.";
        } else {
          const now = Date.now();
          let soonest = Infinity;
          let soonestDay = null;
          studiedPool.forEach((v) => {
            const nr = Number(getSrs(v.id).nextReviewAt || 0);
            if (nr > now && nr < soonest) {
              soonest = nr;
              soonestDay = v._day;
            }
          });
          titleEl.textContent = "🎉 지금 복습할 단어를 모두 끝냈습니다!";
          descEl.textContent =
            soonest < Infinity
              ? `다음 복습 예정: ${formatRelativeHours(soonest - now)} (Day ${soonestDay}) · 미리 복습하려면 아래 버튼을 누르세요.`
              : "선택한 Day의 복습을 모두 마쳤습니다.";
        }
      } else if (reviewMode === "hard") {
        titleEl.textContent = "✨ 헷갈린 단어가 없습니다!";
        descEl.textContent = "'다시'를 누른 단어가 생기면 여기에 자동으로 모입니다.";
      } else {
        titleEl.textContent = "선택한 Day에 단어가 없습니다";
        descEl.textContent = "위에서 복습할 Day를 선택해 주세요.";
      }
      return;
    }

    fc.style.display = "flex";
    empty.style.display = "none";

    const card = reviewQueue[reviewIndex];
    const styleKey = getWordStyleKey(card);
    const rec = getSrs(card.id);

    fc.className = `flashcard border-${styleKey}`;
    document.getElementById("revDayTag").textContent = `Day ${card._day}`;
    document.getElementById("revCat").textContent = card.cat;
    document.getElementById("revSrsPill").textContent = formatCardSrsStatus(card.id);
    document.getElementById("revCounter").textContent = `${reviewIndex + 1} / ${reviewQueue.length}`;

    const frontNormal = document.getElementById("revFrontNormal");
    const frontReverse = document.getElementById("revFrontReverse");
    const backNormalInfo = document.getElementById("revBackNormalInfo");
    const backReverseInfo = document.getElementById("revBackReverseInfo");
    const flipBtn = document.getElementById("revFlipBtn");

    const posLabel = card.article
      ? `명사 (관사 포함)`
      : card.type === "verb"
      ? "동사"
      : "형용사·부사·표현";

    if (reviewReverse) {
      frontNormal.style.display = "none";
      frontReverse.style.display = "block";
      backNormalInfo.style.display = "none";
      backReverseInfo.style.display = "block";

      document.getElementById("revReverseMeaning").textContent = card.meaning;
      document.getElementById("revReversePos").textContent = posLabel;

      const bArt = document.getElementById("revBackArticle");
      bArt.textContent = card.article || (card.type === "verb" ? "동사" : "형용사·부사");
      bArt.className = `fc-article g-${styleKey}`;
      document.getElementById("revBackWord").textContent = card.word;
      document.getElementById("revBackPlural").textContent = card.plural
        ? `(복수: ${card.plural})`
        : card.extra
        ? `(${card.extra})`
        : "";
      flipBtn.textContent = "독일어 정답 & 예문 보기 (Space)";
    } else {
      frontNormal.style.display = "block";
      frontReverse.style.display = "none";
      backNormalInfo.style.display = "block";
      backReverseInfo.style.display = "none";

      const artEl = document.getElementById("revArticle");
      artEl.textContent = card.article || (card.type === "verb" ? "동사" : "형용사·부사");
      artEl.className = `fc-article g-${styleKey}`;
      document.getElementById("revWord").textContent = card.word;
      document.getElementById("revPlural").textContent = card.plural
        ? `복수: ${card.plural}`
        : card.extra || "";
      document.getElementById("revMeaning").textContent = card.meaning;
      flipBtn.textContent = "뜻 & 예문 보기 (Space)";
    }

    document.getElementById("revExampleDe").textContent = card.example;
    document.getElementById("revExampleKo").textContent = card.exampleKo;

    const isEarlyCram = reviewMode === "days_all" && isStudied(card.id) && !isDue(card.id);
    updateSrsButtonLabels("#vocabReviewPane", rec, isEarlyCram);

    document.getElementById("revBack").style.display = reviewFlipped ? "block" : "none";
    const revFrontActions = document.getElementById("revFrontActions");
    if (revFrontActions) revFrontActions.style.display = reviewFlipped ? "none" : "flex";
  }

  function rateReviewCard(action) {
    const current = reviewQueue[reviewIndex];
    if (!current) return;

    reviewHistory.push({
      id: current.id,
      card: current,
      prevRec: state.srs[current.id] ? Object.assign({}, state.srs[current.id]) : null,
      prevQueue: reviewQueue.slice(),
      prevIndex: reviewIndex
    });
    if (reviewHistory.length > 30) reviewHistory.shift();

    const existing = getSrs(current.id);
    const isEarlyCram = reviewMode === "days_all" && isStudied(current.id) && !isDue(current.id);

    // When freely reviewing ahead of schedule, keep the existing longer interval on Good,
    // but still update on Again or Skip.
    if (!isEarlyCram || action === "again" || action === "skip") {
      state.srs[current.id] = computeSrsOutcome(existing, action, Date.now());
      saveState();
      updateHeaderStats();
    }

    reviewFlipped = false;
    reviewQueue.splice(reviewIndex, 1);
    if (action === "again") {
      reviewQueue.push(current);
    }
    if (reviewIndex >= reviewQueue.length) reviewIndex = 0;

    if (action === "skip") {
      showToast(`⏭ '${current.word}' 복습에서 제외했습니다. (Z로 되돌리기)`);
    }
    renderReviewMetaAndChips();
    renderReviewCard();
  }

  function undoReviewCard() {
    if (!reviewHistory.length) return;
    const snap = reviewHistory.pop();
    if (snap.prevRec) state.srs[snap.id] = snap.prevRec;
    else delete state.srs[snap.id];
    reviewQueue = snap.prevQueue;
    reviewIndex = Math.min(snap.prevIndex, Math.max(0, reviewQueue.length - 1));
    reviewFlipped = false;
    saveState();
    updateHeaderStats();
    renderReviewMetaAndChips();
    renderReviewCard();
    showToast(`↩ '${snap.card.word}' 카드를 되돌렸습니다.`);
  }

  function renderReviewView(rebuild = false) {
    renderReviewMetaAndChips();
    if (rebuild) rebuildReviewQueue(true);
    renderReviewCard();
  }

  function renderVocabTable() {
    const source = getActiveVocabSource();
    const q = (document.getElementById("vocabSearch").value || "").trim().toLowerCase();
    const cat = document.getElementById("vocabCatFilter").value;
    const tbody = document.getElementById("vocabTableBody");
    tbody.innerHTML = "";

    if (source.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="6" style="text-align:center; padding:24px;" class="muted">오늘은 신규 단어가 없는 복습·평가일입니다. 위의 <strong>복습하기</strong> 탭에서 누적 단어를 복습해 보세요.</td>`;
      tbody.appendChild(tr);
      return;
    }

    const rows = source.filter((v) => {
      if (cat !== "all" && v.cat !== cat) return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        (v.article && v.article.toLowerCase().includes(q)) ||
        v.example.toLowerCase().includes(q)
      );
    });

    rows.forEach((v) => {
      const styleKey = getWordStyleKey(v);
      const rec = getSrs(v.id);
      const skipped = isSkipped(v.id);
      const statusLabel = skipped
        ? "⏭ 복습 제외"
        : isMastered(v.id)
        ? "✅ 마스터"
        : rec.lastRating === 1 || rec.lastRating === 2
        ? "🔥 다시 볼 단어"
        : rec.reps > 0
        ? "⏳ 복습 중"
        : "🆕 새 단어";
      const fullWord = v.article ? `${v.article} ${v.word}` : v.word;
      const tr = document.createElement("tr");
      if (skipped) tr.className = "is-skipped";
      tr.innerHTML = `
        <td><button class="btn-ghost btn-sm speak-row-btn" title="발음 듣기">🔊</button></td>
        <td><span class="muted small">${escapeHtml(v.cat)}</span></td>
        <td>
          ${v.article ? `<span class="word-tag g-${styleKey}">${v.article}</span>` : ""}
          <strong>${escapeHtml(v.word)}</strong>
          <div class="muted small">${escapeHtml(v.plural ? `Pl. ${v.plural}` : v.extra || "")}</div>
        </td>
        <td><strong>${escapeHtml(v.meaning)}</strong></td>
        <td>
          <div>${escapeHtml(v.example)}</div>
          <div class="muted small">${escapeHtml(v.exampleKo)}</div>
        </td>
        <td>
          <div class="vocab-status-cell">
            <span class="small">${statusLabel}</span>
            <button class="vocab-skip-toggle" type="button">${skipped ? "복습에 넣기" : "복습 제외"}</button>
          </div>
        </td>
      `;
      tr.querySelector(".speak-row-btn").addEventListener("click", () => speakGerman(fullWord, 0.9));
      tr.querySelector(".vocab-skip-toggle").addEventListener("click", () => {
        const action = skipped ? "unskip" : "skip";
        state.srs[v.id] = computeSrsOutcome(getSrs(v.id), action, Date.now());
        saveState();
        updateHeaderStats();
        rebuildVocabQueue(false);
        renderVocabTable();
        showToast(
          skipped
            ? `🔄 '${v.word}'을(를) 복습 목록에 다시 넣었습니다.`
            : `⏭ '${v.word}'을(를) 복습에서 제외했습니다.`
        );
      });
      tbody.appendChild(tr);
    });
  }

  // ---- Grammar View ----
  function renderGrammarView() {
    const dayData = getDayData();
    const notesPane = document.getElementById("grammarNotesPane");
    notesPane.innerHTML = "";

    dayData.grammar.notes.forEach((n) => {
      const card = document.createElement("div");
      card.className = "card grammar-note-card";
      let html = `<h3>${escapeHtml(n.title)}</h3>`;
      if (n.bullets) {
        html += `<ul class="grammar-bullets">${n.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
      }
      if (n.table) {
        html += `<div class="table-wrap" style="margin-top:10px;"><table class="data-table"><thead><tr>${n.table.headers
          .map((h) => `<th>${escapeHtml(h)}</th>`)
          .join("")}</tr></thead><tbody>${n.table.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`;
      }
      if (n.tip) {
        html += `<div class="tip-box">💡 ${n.tip}</div>`;
      }
      card.innerHTML = html;
      notesPane.appendChild(card);
    });

    renderDrillList(document.getElementById("drillContainer"), dayData.grammar.drills, false);

    const wrongDrills = dayData.grammar.drills.filter(
      (d) => state.drillResults[d.id] && !state.drillResults[d.id].correct
    );
    const errContainer = document.getElementById("errorListContainer");
    if (!wrongDrills.length) {
      errContainer.innerHTML = `<div class="empty-state"><h3>✨ 현재 오답 노트가 비어 있습니다!</h3><p class="muted">실전 드릴에서 틀린 문제가 생기면 이곳에 자동으로 모입니다.</p></div>`;
    } else {
      renderDrillList(errContainer, wrongDrills, true);
    }
  }

  function normalizeGermanAnswer(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function renderDrillList(container, drills, isErrorMode) {
    container.innerHTML = "";
    drills.forEach((d, idx) => {
      const res = state.drillResults[d.id];
      const card = document.createElement("div");
      card.className = `drill-card ${res ? (res.correct ? "correct" : "wrong") : ""}`;

      const numLabel = isErrorMode ? `오답 재도전` : `문제 ${idx + 1}`;
      let bodyHtml = `<div class="drill-q"><span class="muted small">[${numLabel}]</span> ${escapeHtml(d.prompt)}</div>`;

      if (d.type === "choice") {
        bodyHtml += `<div class="drill-options">${d.options
          .map((opt) => {
            let cls = "opt-btn";
            if (res) {
              if (opt === d.answer) cls += " selected-correct";
              else if (opt === res.userAnswer && !res.correct) cls += " selected-wrong";
            }
            return `<button class="${cls}" data-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`;
          })
          .join("")}</div>`;
      } else {
        bodyHtml += `
          <div class="drill-input-row">
            <input type="text" class="drill-text-input" placeholder="독일어 답을 입력하세요..." value="${res ? escapeHtml(res.userAnswer) : ""}" />
            <button class="btn btn-primary btn-sm check-input-btn">채점</button>
          </div>
        `;
      }

      if (res) {
        bodyHtml += `
          <div class="drill-feedback ${res.correct ? "ok" : "no"}">
            <strong>${res.correct ? "✅ 정답!" : `❌ 오답 — 정답: ${escapeHtml(d.answer)}`}</strong>
            <div style="margin-top:4px; color:var(--text);">${escapeHtml(d.explain)}</div>
          </div>
        `;
      }

      card.innerHTML = bodyHtml;

      if (d.type === "choice") {
        card.querySelectorAll(".opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const chosen = btn.dataset.opt;
            state.drillResults[d.id] = { userAnswer: chosen, correct: chosen === d.answer, updatedAt: Date.now() };
            saveState();
            updateHeaderStats();
            renderGrammarView();
          });
        });
      } else {
        const inputEl = card.querySelector(".drill-text-input");
        inputEl.addEventListener("focus", () => {
          lastFocusedInput = inputEl;
        });
        const submit = () => {
          const val = inputEl.value.trim();
          if (!val) return;
          const acceptedList = [d.answer].concat(d.accept || [], d.altAnswers || []).filter(Boolean);
          const accepted = acceptedList.map(normalizeGermanAnswer);
          const ok = accepted.includes(normalizeGermanAnswer(val));
          state.drillResults[d.id] = { userAnswer: val, correct: ok, updatedAt: Date.now() };
          saveState();
          updateHeaderStats();
          renderGrammarView();
        };
        card.querySelector(".check-input-btn").addEventListener("click", submit);
        inputEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter") submit();
        });
      }

      container.appendChild(card);
    });
  }

  // ---- Reading & Shadowing Lab ----
  function renderReadingView() {
    const dayData = getDayData();
    const readings = dayData.readings || [];
    const selector = document.getElementById("readingSelector");
    selector.innerHTML = "";
    readings.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.className = `seg-btn ${idx === currentReadingIdx ? "active" : ""}`;
      btn.textContent = r.title;
      btn.addEventListener("click", () => {
        stopGermanSpeech();
        currentReadingIdx = idx;
        renderReadingView();
      });
      selector.appendChild(btn);
    });

    const reading = readings[currentReadingIdx] || readings[0];
    if (!reading) return;

    document.getElementById("readingTitle").textContent = reading.title;
    document.getElementById("readingLevel").textContent = reading.level;

    const showKo = document.getElementById("toggleTranslation").checked;
    const sentContainer = document.getElementById("readingSentences");
    sentContainer.innerHTML = "";

    const glossaryKeys = Object.keys(reading.glossary || {});

    reading.sentences.forEach((s, sIdx) => {
      const row = document.createElement("div");
      row.className = "sentence-row";
      row.dataset.sidx = sIdx;

      // Highlight glossary tokens in a single regex pass to avoid nested tags
      let formattedDe = escapeHtml(s.de);
      if (glossaryKeys.length) {
        const sortedKeys = [...glossaryKeys].sort((a, b) => b.length - a.length);
        const pattern = sortedKeys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
        const re = new RegExp(`(?<![A-Za-zÄÖÜäöüß])(${pattern})(?![A-Za-zÄÖÜäöüß])`, "g");
        formattedDe = formattedDe.replace(
          re,
          (match) => `<span class="gloss-word" data-gkey="${escapeHtml(match)}">${match}</span>`
        );
      }

      row.innerHTML = `
        <button class="btn-ghost btn-sm speak-sent-btn" title="이 문장 듣기">🔊</button>
        <div style="flex:1;">
          <div class="sentence-de">${formattedDe}</div>
          ${showKo ? `<div class="sentence-ko">${escapeHtml(s.ko)}</div>` : ""}
        </div>
      `;

      row.querySelector(".speak-sent-btn").addEventListener("click", () => {
        stopGermanSpeech();
        row.classList.add("speaking");
        const rate = Number(document.getElementById("ttsRate").value);
        speakGerman(s.de, rate, () => row.classList.remove("speaking"));
      });

      row.querySelectorAll(".gloss-word").forEach((gw) => {
        gw.addEventListener("click", () => showGlossaryFocus(reading, gw.dataset.gkey));
      });

      sentContainer.appendChild(row);
    });

    // Glossary side list
    const gList = document.getElementById("glossaryList");
    gList.innerHTML = "";
    glossaryKeys.forEach((key) => {
      const info = reading.glossary[key];
      const item = document.createElement("div");
      item.className = "glossary-item";
      item.innerHTML = `<strong>${escapeHtml(key)} · ${escapeHtml(info.base)}</strong><span>${escapeHtml(info.meaning)}</span>`;
      item.addEventListener("click", () => showGlossaryFocus(reading, key));
      gList.appendChild(item);
    });

    // Reading Quiz
    const qWrap = document.getElementById("readingQuiz");
    qWrap.innerHTML = "";
    (reading.questions || []).forEach((qObj, qIdx) => {
      const qKey = `${reading.id}_${qIdx}`;
      const picked = state.readingQuiz[qKey];
      const box = document.createElement("div");
      box.className = "drill-card";
      box.style.marginBottom = "10px";
      box.innerHTML = `
        <div class="drill-q">${qIdx + 1}. ${escapeHtml(qObj.q)}</div>
        <div class="drill-options">
          ${qObj.options
            .map((opt, oIdx) => {
              let cls = "opt-btn";
              if (picked !== undefined) {
                if (oIdx === qObj.answer) cls += " selected-correct";
                else if (oIdx === picked) cls += " selected-wrong";
              }
              return `<button class="${cls}" data-oidx="${oIdx}">${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
      `;
      box.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.readingQuiz[qKey] = Number(btn.dataset.oidx);
          if (!state.readingQuizUpdatedAt) state.readingQuizUpdatedAt = {};
          state.readingQuizUpdatedAt[qKey] = Date.now();
          saveState();
          renderReadingView();
        });
      });
      qWrap.appendChild(box);
    });
  }

  function showGlossaryFocus(reading, key) {
    const info = reading.glossary[key];
    if (!info) return;
    const focus = document.getElementById("glossaryActive");
    focus.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <strong style="font-size:1.1rem; color:var(--primary);">${escapeHtml(key)}</strong>
        <button class="btn-ghost btn-sm" id="speakGlossBtn">🔊 발음</button>
      </div>
      <div class="small muted" style="margin:4px 0 6px;">${escapeHtml(info.base)}</div>
      <div style="font-weight:700;">${escapeHtml(info.meaning)}</div>
    `;
    document.getElementById("speakGlossBtn").addEventListener("click", () => speakGerman(key, 0.9));
  }

  function playAllReading() {
    const dayData = getDayData();
    const reading = dayData.readings[currentReadingIdx];
    if (!reading) return;
    stopGermanSpeech();
    playAllActive = true;
    const rate = Number(document.getElementById("ttsRate").value);

    function speakNext(idx) {
      if (!playAllActive || idx >= reading.sentences.length) {
        stopGermanSpeech();
        return;
      }
      document.querySelectorAll(".sentence-row.speaking").forEach((el) => el.classList.remove("speaking"));
      const row = document.querySelector(`.sentence-row[data-sidx="${idx}"]`);
      if (row) {
        row.classList.add("speaking");
        row.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      speakGerman(reading.sentences[idx].de, rate, () => {
        if (playAllActive) speakNext(idx + 1);
      });
    }
    speakNext(0);
  }

  // ---- Output Studio & 60-Day Roadmap ----
  function renderOutputView() {
    const dayData = getDayData();
    const wp = dayData.output.writingPrompt;
    document.getElementById("writingTitle").textContent = wp.title;
    document.getElementById("writingInstructions").textContent = wp.instructions;

    const startersEl = document.getElementById("writingStarters");
    startersEl.innerHTML = "";
    wp.starters.forEach((st) => {
      const btn = document.createElement("button");
      btn.className = "starter-chip";
      btn.textContent = st;
      btn.addEventListener("click", () => {
        const ta = document.getElementById("writingArea");
        ta.value = ta.value ? `${ta.value.trim()}\n${st}` : st;
        handleDraftChange();
        ta.focus();
      });
      startersEl.appendChild(btn);
    });

    const ta = document.getElementById("writingArea");
    ta.value = state.drafts[String(state.currentDay)] || "";
    updateWordCount(ta.value);

    // Speaking scenarios
    const sp = dayData.output.speakingRoleplay;
    document.getElementById("speakingTitle").textContent = sp.title;
    const scenEl = document.getElementById("speakingScenarios");
    scenEl.innerHTML = "";
    sp.scenarios.forEach((sc) => {
      const div = document.createElement("div");
      div.className = "scenario-card";
      div.innerHTML = `
        <h4>${escapeHtml(sc.name)}</h4>
        <p>${escapeHtml(sc.desc)}</p>
        <div><button class="btn btn-secondary btn-sm copy-rp-btn">📋 채팅 튜터 롤플레이 시작 문구 복사</button></div>
      `;
      div.querySelector(".copy-rp-btn").addEventListener("click", () => {
        copyText(sc.promptToCopy, "롤플레이 시작 문구를 복사했습니다! 채팅에 붙여넣기 하세요.");
      });
      scenEl.appendChild(div);
    });

    renderRoadmapGrid();
  }

  function updateWordCount(text) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById("wordCountBadge").textContent = `${words} 단어`;
  }

  function handleDraftChange() {
    const ta = document.getElementById("writingArea");
    const k = String(state.currentDay);
    state.drafts[k] = ta.value;
    if (!state.draftUpdatedAt) state.draftUpdatedAt = {};
    state.draftUpdatedAt[k] = Date.now();
    updateWordCount(ta.value);
    saveState({ delayMs: 1800 });
  }

  function renderRoadmapGrid() {
    const grid = document.getElementById("roadmapGrid");
    grid.innerHTML = "";
    const loadedMap = window.DEUTSCH_DAYS || {};
    ROADMAP.days
      .filter((d) => roadmapPhase === "all" || d.phase === roadmapPhase)
      .forEach((d) => {
        const done = Boolean(state.completedDays[d.day]);
        const hasPack = Boolean(loadedMap[d.day]);
        const isCurrent = d.day === state.currentDay;
        const card = document.createElement("div");
        card.className = `road-card ${done ? "done" : ""} ${hasPack ? "has-content" : ""} ${isCurrent ? "is-current" : ""}`;
        card.innerHTML = `
          <div class="road-top">
            <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
              <input type="checkbox" ${done ? "checked" : ""} />
              <strong>Day ${d.day}</strong>
              <span class="phase-pill" style="margin:0;">${d.phase}</span>
            </label>
            ${
              hasPack
                ? `<button class="road-action-btn open-day-btn">${isCurrent ? "학습 중" : "열기 →"}</button>`
                : `<button class="road-action-btn req-day-btn" title="채팅에 붙여넣어 Day ${d.day} 생성 요청">요청 복사</button>`
            }
          </div>
          <div class="road-title">${escapeHtml(d.title)}</div>
          <div class="road-meta">${d.vocabTarget ? `+${d.vocabTarget}단어 · ` : "복습·평가 (신규 0단어) · "}${escapeHtml((d.resources || []).join(", "))}</div>
        `;
        card.querySelector("input").addEventListener("change", (e) => {
          state.completedDays[d.day] = e.target.checked;
          if (!state.completedDaysUpdatedAt) state.completedDaysUpdatedAt = {};
          state.completedDaysUpdatedAt[String(d.day)] = Date.now();
          saveState();
          updateHeaderStats();
          renderRoadmapGrid();
        });
        const openBtn = card.querySelector(".open-day-btn");
        if (openBtn) {
          openBtn.addEventListener("click", () => {
            selectDay(d.day);
            switchView("dashboard");
          });
        }
        const reqBtn = card.querySelector(".req-day-btn");
        if (reqBtn) {
          reqBtn.addEventListener("click", () => {
            copyText(`Day ${d.day} 만들어 줘`, `"Day ${d.day} 만들어 줘"를 복사했습니다!`);
          });
        }
        grid.appendChild(card);
      });
  }

  // ---- Clipboard Helper ----
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMsg);
  }

  // ---- Insert Umlaut ----
  function insertCharAtCursor(input, ch) {
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    input.value = input.value.slice(0, start) + ch + input.value.slice(end);
    input.selectionStart = input.selectionEnd = start + ch.length;
    input.focus();
  }

  // ---- Event Wiring ----
  function bindEvents() {
    // Sidebar nav
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Quick launch
    document.querySelectorAll(".quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "night" ? "paper" : "night";
      applyTheme();
      saveState();
    });

    // Zero-Knowledge Device Sync Modal
    document.getElementById("syncBtn").addEventListener("click", () => {
      document.getElementById("syncModal").style.display = "flex";
      updateSyncUi();
    });
    document.getElementById("syncModalClose").addEventListener("click", () => {
      document.getElementById("syncModal").style.display = "none";
    });
    document.getElementById("syncModal").addEventListener("click", (e) => {
      if (e.target.id === "syncModal") {
        document.getElementById("syncModal").style.display = "none";
      }
    });
    document.getElementById("syncCreateBtn").addEventListener("click", async () => {
      if (window.location.protocol === "file:") {
        showToast("웹 주소(https://manulyori.xyz/german/)에서 열어주세요!");
        return;
      }
      const sessionOnly = document.getElementById("syncSessionOnlyCheck").checked;
      const newKey = generateSyncKey();
      await connectWithSyncKey(newKey, sessionOnly, false);
    });
    document.getElementById("syncConnectBtn").addEventListener("click", async () => {
      const inp = document.getElementById("syncConnectInput");
      const sessionOnly = document.getElementById("syncSessionOnlyCheck").checked;
      const ok = await connectWithSyncKey(inp.value, sessionOnly, false);
      if (ok) inp.value = "";
    });
    document.getElementById("syncToggleKeyVis").addEventListener("click", () => {
      const inp = document.getElementById("syncActiveKeyInput");
      const btn = document.getElementById("syncToggleKeyVis");
      if (inp.type === "password") {
        inp.type = "text";
        btn.textContent = "숨기기";
      } else {
        inp.type = "password";
        btn.textContent = "보기";
      }
    });
    document.getElementById("syncCopyKeyBtn").addEventListener("click", () => {
      if (!syncCreds) return;
      copyText(syncCreds.rawKey, "복구 코드를 복사했습니다! 메모장에 보관해 두세요.");
    });
    document.getElementById("syncCopyLinkBtn").addEventListener("click", () => {
      if (!syncCreds) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}#sync=${syncCreds.rawKey}`;
      copyText(shareUrl, "연결 링크를 복사했습니다! 다른 기기에서 열어주세요.");
    });
    document.getElementById("syncIncludeDraftsCheck").addEventListener("change", (e) => {
      syncPrefs.includeDrafts = e.target.checked;
      saveSyncPrefs();
      pushSyncState(true);
    });
    document.getElementById("syncNowBtn").addEventListener("click", () => {
      pullAndMergeSync({ pushIfLocalNewer: true, silent: false });
    });
    document.getElementById("syncDisconnectBtn").addEventListener("click", () => {
      clearTimeout(syncDebounceTimer);
      syncCreds = null;
      syncLastPayloadHash = "";
      syncServerUpdatedAt = null;
      syncInitialized = false;
      syncDirty = false;
      syncError = "";
      storeSyncKey("", false);
      updateSyncUi();
      showToast("이 기기의 동기화 연결을 해제했습니다.");
    });
    document.getElementById("syncDeleteServerBtn").addEventListener("click", async () => {
      if (!syncCreds) return;
      if (!window.confirm("서버에 저장된 학습 기록을 영구 삭제할까요?\n(이 기기에 남아 있는 기록은 유지됩니다.)")) {
        return;
      }
      try {
        const res = await fetch(`api/sync/${syncCreds.slotId}`, {
          method: "DELETE",
          headers: { "X-Sync-Auth": syncCreds.authToken }
        });
        if (!res.ok && res.status !== 404) throw new Error(`HTTP ${res.status}`);
        clearTimeout(syncDebounceTimer);
        syncCreds = null;
        syncLastPayloadHash = "";
        syncServerUpdatedAt = null;
        syncInitialized = false;
        syncDirty = false;
        syncError = "";
        syncPrefs.lastSyncedAt = 0;
        saveSyncPrefs();
        storeSyncKey("", false);
        updateSyncUi();
        showToast("🗑 서버 기록을 영구 삭제했습니다.");
      } catch {
        showToast("서버 삭제 요청에 실패했습니다.");
      }
    });

    // Auto-flush on page hide & auto-pull when returning to tab/phone
    const maybePullOnResume = () => {
      if (!syncCreds || window.location.protocol === "file:") return;
      if (Date.now() - syncLastPullAt > 3000) {
        pullAndMergeSync({ pushIfLocalNewer: true, silent: true });
      }
    };
    document.addEventListener("visibilitychange", () => {
      if (!syncCreds || window.location.protocol === "file:") return;
      if (document.visibilityState === "hidden") {
        if (syncDirty || timerRunning) {
          clearTimeout(syncDebounceTimer);
          pushSyncState(false, true);
        }
      } else if (document.visibilityState === "visible") {
        maybePullOnResume();
      }
    });
    window.addEventListener("focus", maybePullOnResume);

    // Timer controls
    document.getElementById("timerStartPause").addEventListener("click", toggleTimer);
    document.getElementById("timerResetBlock").addEventListener("click", () => {
      const secs = getBlockSecondsForDay();
      secs[state.activeBlock] = 0;
      saveState();
      renderDashboard();
      showToast("현재 블록 시간을 초기화했습니다.");
    });
    document.getElementById("timerAdd15").addEventListener("click", () => {
      const secs = getBlockSecondsForDay();
      secs[state.activeBlock] = (secs[state.activeBlock] || 0) + 15 * 60;
      saveState();
      renderDashboard();
      showToast("+15분이 현재 블록에 기록되었습니다.");
    });

    // Vocab tabs & filters (Unified: 오늘의 단어 / 복습하기 / 전체 목록)
    document.querySelectorAll("#vocabModeTabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setVocabSubMode(btn.dataset.vmode, true);
      });
    });

    document.getElementById("vocabCatFilter").addEventListener("change", () => {
      vocabStudyShowAll = false;
      rebuildVocabQueue(true);
      renderFlashcard();
      renderVocabTable();
    });
    document.getElementById("vocabSearch").addEventListener("input", renderVocabTable);

    // Today's flashcard controls
    document.getElementById("fcFlipBtn").addEventListener("click", () => {
      cardFlipped = true;
      renderFlashcard();
    });
    document.getElementById("fcQuickKnowBtn").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) rateCard(c.id, "good");
    });
    document.getElementById("fcQuickSkipBtn").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) rateCard(c.id, "skip");
    });
    document.getElementById("fcBackSkipBtn").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) rateCard(c.id, "skip");
    });
    document.getElementById("fcUndoBtn").addEventListener("click", undoStudyCard);
    document.getElementById("fcEmptyUndoBtn").addEventListener("click", undoStudyCard);
    document.getElementById("fcSpeakNormal").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.95);
    });
    document.getElementById("fcSpeakSlow").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.72);
    });
    document.getElementById("fcSpeakExample").addEventListener("click", () => {
      const c = vocabQueue[vocabIndex];
      if (c) speakGerman(c.example, 0.92);
    });
    document.querySelectorAll("#vocabStudyPane .srs-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = vocabQueue[vocabIndex];
        if (c) rateCard(c.id, btn.dataset.rate);
      });
    });
    document.getElementById("fcGoReviewBtn").addEventListener("click", () => {
      setVocabSubMode("review", true);
    });
    document.getElementById("fcShowAllBtn").addEventListener("click", () => {
      vocabStudyShowAll = true;
      rebuildVocabQueue(true);
      renderFlashcard();
    });

    // Multi-Day Review tab controls
    document.querySelectorAll("#reviewModeTabs .chip-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewMode = btn.dataset.rmode;
        reviewHistory = [];
        renderReviewView(true);
      });
    });
    document.getElementById("revShuffleBtn").addEventListener("click", () => {
      reviewShuffle = !reviewShuffle;
      renderReviewView(true);
      showToast(reviewShuffle ? "🔀 카드를 무작위로 섞었습니다." : "순서대로 정렬했습니다.");
    });
    document.getElementById("revReverseBtn").addEventListener("click", () => {
      reviewReverse = !reviewReverse;
      reviewFlipped = false;
      renderReviewMetaAndChips();
      renderReviewCard();
      showToast(reviewReverse ? "🇰🇷→🇩🇪 뜻 보고 독일어 떠올리기" : "🇩🇪→🇰🇷 독일어 보고 뜻 떠올리기");
    });
    document.getElementById("revPresetAll").addEventListener("click", () => {
      const vocabDays = getVocabAvailableDays();
      const allSelected = vocabDays.length > 0 && vocabDays.every((d) => reviewSelectedDays.has(d));
      if (allSelected) {
        reviewSelectedDays = new Set(getStudiedOrCompletedDays());
        reviewSelectionManual = false;
      } else {
        reviewSelectedDays = new Set(vocabDays);
        reviewSelectionManual = true;
      }
      renderReviewView(true);
    });
    document.getElementById("revFlipBtn").addEventListener("click", () => {
      reviewFlipped = true;
      renderReviewCard();
    });
    document.getElementById("revQuickKnowBtn").addEventListener("click", () => rateReviewCard("good"));
    document.getElementById("revQuickSkipBtn").addEventListener("click", () => rateReviewCard("skip"));
    document.getElementById("revBackSkipBtn").addEventListener("click", () => rateReviewCard("skip"));
    document.getElementById("revUndoBtn").addEventListener("click", undoReviewCard);
    document.getElementById("revEmptyUndoBtn").addEventListener("click", undoReviewCard);
    const speakRevCard = (rate) => {
      const c = reviewQueue[reviewIndex];
      if (c) speakGerman(c.article ? `${c.article} ${c.word}` : c.word, rate);
    };
    document.getElementById("revSpeakNormal").addEventListener("click", () => speakRevCard(0.95));
    document.getElementById("revSpeakSlow").addEventListener("click", () => speakRevCard(0.72));
    document.getElementById("revBackSpeakNormal").addEventListener("click", () => speakRevCard(0.95));
    document.getElementById("revBackSpeakSlow").addEventListener("click", () => speakRevCard(0.72));
    document.getElementById("revSpeakExample").addEventListener("click", () => {
      const c = reviewQueue[reviewIndex];
      if (c) speakGerman(c.example, 0.92);
    });
    document.querySelectorAll("#vocabReviewPane .srs-btn").forEach((btn) => {
      btn.addEventListener("click", () => rateReviewCard(btn.dataset.rate));
    });
    document.getElementById("revGoDaysAllBtn").addEventListener("click", () => {
      reviewMode = "days_all";
      renderReviewView(true);
    });
    document.getElementById("revGoVocabBtn").addEventListener("click", () => setVocabSubMode("study", false));

    // Keyboard shortcuts for flashcards (both 오늘의 단어 & 복습하기 tabs)
    document.addEventListener("keydown", (e) => {
      if (activeView !== "vocab") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      const k = e.key.toLowerCase();
      if (vocabSubMode === "study") {
        if (k === "z" && !e.metaKey && !e.ctrlKey) {
          undoStudyCard();
          return;
        }
        const c = vocabQueue[vocabIndex];
        if (!c) return;
        if (e.code === "Space") {
          e.preventDefault();
          if (!cardFlipped) {
            cardFlipped = true;
            renderFlashcard();
          }
        } else if (k === "a") {
          speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.95);
        } else if (k === "s") {
          speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.72);
        } else if (e.key === "ArrowRight" || k === "2") {
          e.preventDefault();
          rateCard(c.id, "good");
        } else if (k === "x") {
          rateCard(c.id, "skip");
        } else if (k === "1") {
          if (!cardFlipped) {
            cardFlipped = true;
            renderFlashcard();
          } else {
            rateCard(c.id, "again");
          }
        }
      } else if (vocabSubMode === "review") {
        if (k === "z" && !e.metaKey && !e.ctrlKey) {
          undoReviewCard();
          return;
        }
        const c = reviewQueue[reviewIndex];
        if (!c) return;
        if (e.code === "Space") {
          e.preventDefault();
          if (!reviewFlipped) {
            reviewFlipped = true;
            renderReviewCard();
          }
        } else if (k === "a" && (!reviewReverse || reviewFlipped)) {
          speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.95);
        } else if (k === "s" && (!reviewReverse || reviewFlipped)) {
          speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.72);
        } else if (e.key === "ArrowRight" || k === "2") {
          e.preventDefault();
          rateReviewCard("good");
        } else if (k === "x") {
          rateReviewCard("skip");
        } else if (k === "1") {
          if (!reviewFlipped) {
            reviewFlipped = true;
            renderReviewCard();
          } else {
            rateReviewCard("again");
          }
        }
      }
    });

    // Grammar tabs
    document.querySelectorAll("#grammarModeTabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#grammarModeTabs .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.dataset.gmode;
        document.getElementById("grammarNotesPane").style.display = mode === "notes" ? "block" : "none";
        document.getElementById("grammarDrillPane").style.display = mode === "drill" ? "block" : "none";
        document.getElementById("grammarErrorsPane").style.display = mode === "errors" ? "block" : "none";
      });
    });

    document.getElementById("resetDrillsBtn").addEventListener("click", () => {
      const dayData = getDayData();
      dayData.grammar.drills.forEach((d) => delete state.drillResults[d.id]);
      saveState();
      updateHeaderStats();
      renderGrammarView();
      showToast("문법 드릴 기록을 초기화했습니다.");
    });

    // Grammar Umlaut buttons
    document.querySelectorAll("#grammarDrillPane .umlaut-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        insertCharAtCursor(lastFocusedInput, btn.dataset.char);
      });
    });

    // Reading controls
    document.getElementById("toggleTranslation").addEventListener("change", renderReadingView);
    document.getElementById("playAllReadingBtn").addEventListener("click", playAllReading);
    document.getElementById("stopTtsBtn").addEventListener("click", stopGermanSpeech);

    // Writing Studio
    const writingArea = document.getElementById("writingArea");
    writingArea.addEventListener("input", handleDraftChange);
    document.querySelectorAll(".write-umlaut").forEach((btn) => {
      btn.addEventListener("click", () => {
        insertCharAtCursor(writingArea, btn.dataset.char);
        handleDraftChange();
      });
    });
    document.getElementById("copyForTutorBtn").addEventListener("click", () => {
      const draft = writingArea.value.trim();
      if (!draft) {
        showToast("먼저 독일어 작문을 작성해 주세요!");
        return;
      }
      const dayData = getDayData();
      const payload = `[Day ${dayData.day} 작문 첨삭 요청]\n주제: ${dayData.output.writingPrompt.title}\n\n${draft}\n\n위 독일어 작문을 교정하고, 자연스러운 원어민 표현과 핵심 교정 포인트를 알려줘!`;
      copyText(payload, "첨삭 요청 문구를 복사했습니다! 채팅에 붙여넣기 하세요.");
    });
    document.getElementById("speakDraftBtn").addEventListener("click", () => {
      const draft = writingArea.value.trim();
      if (!draft) {
        showToast("읽을 작문 내용이 없습니다.");
        return;
      }
      speakGerman(draft, 0.9);
    });
    document.getElementById("clearDraftBtn").addEventListener("click", () => {
      writingArea.value = "";
      handleDraftChange();
    });

    // Monolog 2-min timer
    document.getElementById("monologStartBtn").addEventListener("click", () => {
      if (monologInterval) {
        clearInterval(monologInterval);
        monologInterval = null;
        document.getElementById("monologStartBtn").textContent = "▶ 시작";
      } else {
        document.getElementById("monologStartBtn").textContent = "⏸ 정지";
        monologInterval = setInterval(() => {
          monologSeconds--;
          const m = Math.floor(Math.max(0, monologSeconds) / 60);
          const s = Math.max(0, monologSeconds) % 60;
          document.getElementById("monologClock").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
          if (monologSeconds <= 0) {
            clearInterval(monologInterval);
            monologInterval = null;
            document.getElementById("monologStartBtn").textContent = "▶ 시작";
            showToast("⏰ 2분 독백 완료! 잘하셨습니다!");
          }
        }, 1000);
      }
    });
    document.getElementById("monologResetBtn").addEventListener("click", () => {
      clearInterval(monologInterval);
      monologInterval = null;
      monologSeconds = 120;
      document.getElementById("monologClock").textContent = "02:00";
      document.getElementById("monologStartBtn").textContent = "▶ 시작";
    });

    // Roadmap filter
    document.querySelectorAll("#roadmapPhaseFilter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#roadmapPhaseFilter .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        roadmapPhase = btn.dataset.phase;
        renderRoadmapGrid();
      });
    });
  }

  function renderAll() {
    populateVocabCategories();
    rebuildVocabQueue(true);
    renderDashboard();
    renderFlashcard();
    renderVocabTable();
    renderReviewView(true);
    renderGrammarView();
    renderReadingView();
    renderOutputView();
  }

  // ---- Init ----
  (async function bootstrap() {
    applyTheme();
    await discoverAndLoadDays();
    initDaySwitcher();
    bindEvents();
    renderAll();
    initZeroKnowledgeSync();
  })();
})();
