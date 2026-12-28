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

  // Vocab UI state
  let vocabQueue = [];
  let vocabIndex = 0;
  let cardFlipped = false;

  // Grammar UI state
  let lastFocusedInput = null;

  // Reading UI state
  let currentReadingIdx = 0;
  let playAllActive = false;

  // Speaking 2-min timer
  let monologSeconds = 120;
  let monologInterval = null;

  // Roadmap filter
  let roadmapPhase = "all";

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
      else if (syncBusy || syncDirty) label.textContent = "저장 중…";
      else if (syncError) label.textContent = "동기화 오류";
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
      const modeLabel = syncCreds.sessionOnly ? "공용 기기(세션 전용)" : "이 기기 기억됨";
      if (syncError) {
        metaEl.textContent = `⚠ 마지막 동기화 실패 (${syncError}) · '지금 동기화'로 재시도하세요`;
      } else if (syncPrefs.lastSyncedAt) {
        const d = new Date(syncPrefs.lastSyncedAt);
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");
        const ss = String(d.getSeconds()).padStart(2, "0");
        metaEl.textContent = `마지막 동기화: ${hh}:${mm}:${ss} · ${modeLabel} · 180일 미사용 시 자동 파기`;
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
        if (!silent && ok) showToast("☁️ 새 암호화 슬롯에 진행도를 저장했습니다!");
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
        showToast(changed ? "☁️ 다른 기기의 최신 진행도를 불러와 병합했습니다!" : "☁️ 이미 최신 상태입니다.");
      }
      return true;
    } catch (err) {
      console.warn("Sync pull failed:", err);
      syncError = err?.message || "불러오기 실패";
      if (!silent) showToast("동기화에 실패했습니다. 키가 올바른지 확인해 주세요.");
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
      if (!silent) showToast("올바른 256-bit 동기화 키(32자 이상)가 아닙니다.");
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

  async function refreshServerTtsChip() {
    const el = document.getElementById("serverTtsChip");
    if (!el) return;
    if (window.location.protocol === "file:") {
      el.textContent = "🔊 로컬 파일 모드 (브라우저 TTS)";
      return;
    }
    try {
      const res = await fetch("api/tts/status", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      el.textContent = `🔊 V4 서버 캐시 · ${data.cachedCount}개 ($${Number(data.totalCostUsd || 0).toFixed(3)})`;
    } catch {
      el.textContent = "🔊 서버 오프라인 (기본 TTS 대체)";
    }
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
        refreshServerTtsChip();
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
      rebuildVocabQueue(false);
      renderFlashcard();
      renderVocabTable();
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

    // Fallback when opened directly via file:// without server
    if (!manifest) {
      manifest = [
        { day: 1, file: "data/day01.js" },
        { day: 2, file: "data/day02.js" },
        { day: 3, file: "data/day03.js" },
        { day: 4, file: "data/day04.js" },
        { day: 5, file: "data/day05.js" },
        { day: 6, file: "data/day06.js" },
        { day: 7, file: "data/day07.js" }
      ];
    }

    await Promise.all(
      manifest.map((item) => loadScript(item.file).catch(() => null))
    );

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
    currentReadingIdx = 0;
    stopGermanSpeech();
    saveState();
    syncDayControls();
    renderAll();
    showToast(`Day ${state.currentDay}로 전환했습니다.`);
  }

  function syncDayControls() {
    const sel = document.getElementById("daySelect");
    if (sel) sel.value = String(state.currentDay);
    const idx = availableDays.indexOf(state.currentDay);
    const prevBtn = document.getElementById("prevDayBtn");
    const nextBtn = document.getElementById("nextDayBtn");
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx < 0 || idx >= availableDays.length - 1;
  }

  // ---- Topbar & Day Switcher (only ready days — zero disabled clutter!) ----
  function initDaySwitcher() {
    const sel = document.getElementById("daySelect");
    sel.innerHTML = "";
    availableDays.forEach((dayNum) => {
      const pack = window.DEUTSCH_DAYS[dayNum];
      const meta = ROADMAP.days.find((d) => d.day === dayNum);
      const phase = pack?.phase || meta?.phase || "A1";
      const opt = document.createElement("option");
      opt.value = String(dayNum);
      opt.textContent = `Day ${dayNum} · ${phase}`;
      sel.appendChild(opt);
    });

    const countEl = document.getElementById("dayReadyCount");
    if (countEl) countEl.textContent = `${availableDays.length}일 준비됨`;

    sel.addEventListener("change", () => selectDay(Number(sel.value)));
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
    const mastered = allVocab.filter((v) => isMastered(v.id)).length;
    document.getElementById("masteredCountValue").textContent = `${mastered} / ${allVocab.length}`;

    const dueCount = allVocab.filter((v) => isDue(v.id)).length;
    document.getElementById("dueBadge").textContent = String(dueCount);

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
    if (qlVocab) qlVocab.textContent = `🃏 단어장 ${allVocab.length}개 돌리기`;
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

  // ---- SRS Vocab Engine ----
  function getSrs(id) {
    return state.srs[id] || { reps: 0, intervalDays: 0, ease: 2.5, nextReviewAt: 0, lastRating: 0 };
  }

  function isDue(id) {
    const rec = getSrs(id);
    // Keep short-interval "Again (1m)" / "Hard (10m)" cards in the active due pool
    // so dueBadge & flashcard queue stay identical before and after refresh across devices.
    if ((rec.lastRating === 1 || rec.lastRating === 2) && rec.nextReviewAt <= Date.now() + 10 * 60 * 1000) {
      return true;
    }
    return rec.nextReviewAt <= Date.now();
  }

  function isMastered(id) {
    const rec = getSrs(id);
    return rec.reps >= 2 || rec.intervalDays >= 3;
  }

  function rateCard(id, rating) {
    const rec = getSrs(id);
    const now = Date.now();
    const MIN = 60 * 1000;
    const DAY = 24 * 60 * 60 * 1000;

    rec.lastRating = rating;
    if (rating === 1) {
      rec.reps = 0;
      rec.intervalDays = 0;
      rec.ease = Math.max(1.3, rec.ease - 0.2);
      rec.nextReviewAt = now + 1 * MIN;
    } else if (rating === 2) {
      rec.reps = Math.max(1, rec.reps);
      rec.intervalDays = Math.max(0.1, rec.intervalDays * 0.8);
      rec.ease = Math.max(1.3, rec.ease - 0.1);
      rec.nextReviewAt = now + 10 * MIN;
    } else if (rating === 3) {
      rec.reps += 1;
      rec.intervalDays = rec.reps === 1 ? 1 : rec.reps === 2 ? 3 : Math.round(rec.intervalDays * rec.ease);
      rec.nextReviewAt = now + rec.intervalDays * DAY;
    } else if (rating === 4) {
      rec.reps += 2;
      rec.intervalDays = rec.reps <= 2 ? 4 : Math.round(rec.intervalDays * rec.ease * 1.3);
      rec.ease = Math.min(3.0, rec.ease + 0.15);
      rec.nextReviewAt = now + rec.intervalDays * DAY;
    }

    rec.updatedAt = now;
    state.srs[id] = rec;
    saveState();
    updateHeaderStats();

    cardFlipped = false;
    const statusFilter = document.getElementById("vocabStatusFilter").value;
    if (statusFilter === "due") {
      // Remove card if no longer due, or move to end if rating 1/2
      const current = vocabQueue[vocabIndex];
      vocabQueue.splice(vocabIndex, 1);
      if (rating === 1 || rating === 2) {
        vocabQueue.push(current);
      }
      if (vocabIndex >= vocabQueue.length) vocabIndex = 0;
    } else {
      vocabIndex = (vocabIndex + 1) % Math.max(1, vocabQueue.length);
    }
    renderFlashcard();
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

  function populateVocabCategories() {
    const sel = document.getElementById("vocabCatFilter");
    const dayData = getDayData();
    const cats = [...new Set((dayData.vocab || []).map((v) => v.cat))];
    sel.innerHTML = `<option value="all">오늘 전체 카테고리 (${dayData.vocab.length})</option>`;
    if (state.currentDay > 1) {
      const cum = getCumulativeVocabUpTo(state.currentDay);
      const cumOpt = document.createElement("option");
      cumOpt.value = "__cumulative__";
      cumOpt.textContent = `🌟 누적 전체 단어 (Day 1~${state.currentDay} · ${cum.length}개)`;
      sel.appendChild(cumOpt);
    }
    cats.forEach((c) => {
      const count = dayData.vocab.filter((v) => v.cat === c).length;
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = `${c} (${count})`;
      sel.appendChild(opt);
    });
  }

  function getActiveVocabSource() {
    const cat = document.getElementById("vocabCatFilter").value;
    if (cat === "__cumulative__") {
      return getCumulativeVocabUpTo(state.currentDay);
    }
    return getDayData().vocab || [];
  }

  function rebuildVocabQueue(resetIdx = true) {
    const cat = document.getElementById("vocabCatFilter").value;
    const status = document.getElementById("vocabStatusFilter").value;
    const source = getActiveVocabSource();

    const listTab = document.getElementById("vocabListTabBtn");
    if (listTab) listTab.textContent = `전체 단어장 (${source.length})`;

    vocabQueue = source.filter((v) => {
      if (cat !== "all" && cat !== "__cumulative__" && v.cat !== cat) return false;
      const rec = getSrs(v.id);
      if (status === "due") return isDue(v.id);
      if (status === "hard") return rec.lastRating === 1 || rec.lastRating === 2;
      if (status === "mastered") return isMastered(v.id);
      return true;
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

    if (!vocabQueue.length) {
      fc.style.display = "none";
      empty.style.display = "flex";
      return;
    }
    fc.style.display = "flex";
    empty.style.display = "none";

    const card = vocabQueue[vocabIndex];
    const styleKey = getWordStyleKey(card);

    fc.className = `flashcard border-${styleKey}`;
    document.getElementById("fcCat").textContent = card.cat;
    document.getElementById("fcCounter").textContent = `${vocabIndex + 1} / ${vocabQueue.length}`;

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

    document.getElementById("fcBack").style.display = cardFlipped ? "block" : "none";
    document.getElementById("fcFlipBtn").style.display = cardFlipped ? "none" : "inline-block";
  }

  function renderVocabTable() {
    const source = getActiveVocabSource();
    const q = (document.getElementById("vocabSearch").value || "").trim().toLowerCase();
    const cat = document.getElementById("vocabCatFilter").value;
    const tbody = document.getElementById("vocabTableBody");
    tbody.innerHTML = "";

    const rows = source.filter((v) => {
      if (cat !== "all" && cat !== "__cumulative__" && v.cat !== cat) return false;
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
      const statusLabel = isMastered(v.id)
        ? "✅ 마스터"
        : rec.lastRating === 1 || rec.lastRating === 2
        ? "🔥 복습 필요"
        : rec.reps > 0
        ? "⏳ 학습 중"
        : "🆕 새 단어";
      const fullWord = v.article ? `${v.article} ${v.word}` : v.word;
      const tr = document.createElement("tr");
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
        <td><span class="small">${statusLabel}</span></td>
      `;
      tr.querySelector(".speak-row-btn").addEventListener("click", () => speakGerman(fullWord, 0.9));
      tbody.appendChild(tr);
    });
  }

  function exportAnkiCsv() {
    const dayData = getDayData();
    const isCum = document.getElementById("vocabCatFilter").value === "__cumulative__";
    const source = getActiveVocabSource();
    const lines = ["Front,Back,Example,Tag"];
    source.forEach((v) => {
      const front = v.article ? `${v.article} ${v.word} (${v.plural || "-"})` : `${v.word} (${v.extra || ""})`;
      const back = v.meaning;
      const ex = `${v.example} — ${v.exampleKo}`;
      const tag = v._day ? `Deutsch_Day${v._day}` : `Deutsch_Day${dayData.day}`;
      const csvRow = [front, back, ex, tag]
        .map((s) => `"${String(s).replace(/"/g, '""')}"`)
        .join(",");
      lines.push(csvRow);
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isCum ? `deutsch_day1_to_${dayData.day}_anki.csv` : `deutsch_day${dayData.day}_anki.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${isCum ? `Day 1~${dayData.day} 누적` : `Day ${dayData.day}`} Anki CSV(${source.length}개)를 다운로드했습니다!`);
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
          const accepted = (d.accept || [d.answer]).map(normalizeGermanAnswer);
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
          <div class="road-meta">${d.vocabTarget ? `+${d.vocabTarget}단어 · ` : ""}${escapeHtml((d.resources || []).join(", "))}</div>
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
      copyText(syncCreds.rawKey, "동기화 키를 복사했습니다! 안전한 메모장에 보관해 두세요.");
    });
    document.getElementById("syncCopyLinkBtn").addEventListener("click", () => {
      if (!syncCreds) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}#sync=${syncCreds.rawKey}`;
      copyText(shareUrl, "원클릭 연결 링크를 복사했습니다! 다른 기기 브라우저에서 열어주세요.");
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
      showToast("이 기기의 동기화 연결을 해제했습니다 (서버 데이터는 유지됨).");
    });
    document.getElementById("syncDeleteServerBtn").addEventListener("click", async () => {
      if (!syncCreds) return;
      if (!window.confirm("서버(Cloudflare D1)에 저장된 암호화 진행도를 영구 삭제할까요?\n(이 기기의 로컬 진행도는 그대로 남습니다.)")) {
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
        showToast("🗑 서버의 암호화 진행도를 영구 삭제했습니다.");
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

    // Vocab tabs & filters
    document.querySelectorAll("#vocabModeTabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#vocabModeTabs .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.dataset.vmode;
        document.getElementById("vocabStudyPane").style.display = mode === "study" ? "" : "none";
        document.getElementById("vocabListPane").style.display = mode === "list" ? "block" : "none";
        if (mode === "list") renderVocabTable();
      });
    });

    document.getElementById("vocabCatFilter").addEventListener("change", () => {
      rebuildVocabQueue(true);
      renderFlashcard();
      renderVocabTable();
    });
    document.getElementById("vocabStatusFilter").addEventListener("change", () => {
      rebuildVocabQueue(true);
      renderFlashcard();
    });
    document.getElementById("vocabSearch").addEventListener("input", renderVocabTable);
    document.getElementById("exportAnkiBtn").addEventListener("click", exportAnkiCsv);

    // Flashcard controls
    document.getElementById("fcFlipBtn").addEventListener("click", () => {
      cardFlipped = true;
      renderFlashcard();
    });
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
    document.querySelectorAll(".srs-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = vocabQueue[vocabIndex];
        if (c) rateCard(c.id, Number(btn.dataset.rate));
      });
    });
    document.getElementById("fcShowAllBtn").addEventListener("click", () => {
      document.getElementById("vocabStatusFilter").value = "all";
      rebuildVocabQueue(true);
      renderFlashcard();
    });

    // Keyboard shortcuts for flashcards
    document.addEventListener("keydown", (e) => {
      if (activeView !== "vocab") return;
      if (document.getElementById("vocabStudyPane").style.display === "none") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const c = vocabQueue[vocabIndex];
      if (!c) return;

      if (e.code === "Space") {
        e.preventDefault();
        if (!cardFlipped) {
          cardFlipped = true;
          renderFlashcard();
        }
      } else if (e.key.toLowerCase() === "a") {
        speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.95);
      } else if (e.key.toLowerCase() === "s") {
        speakGerman(c.article ? `${c.article} ${c.word}` : c.word, 0.72);
      } else if (cardFlipped && ["1", "2", "3", "4"].includes(e.key)) {
        rateCard(c.id, Number(e.key));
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
    refreshServerTtsChip();
    initZeroKnowledgeSync();
  })();
})();
