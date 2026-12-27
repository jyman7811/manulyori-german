(function () {
  "use strict";

  const STORAGE_KEY = "deutsch_b2_bootcamp_v1";
  const ROADMAP = window.DEUTSCH_ROADMAP;
  const DAYS = window.DEUTSCH_DAYS || {};

  // ---- Persistent State (stored only in browser localStorage; zero secrets!) ----
  const defaultState = {
    theme: "paper",
    currentDay: 1,
    startDate: new Date().toISOString().slice(0, 10),
    activeBlock: "vocab",
    blockSeconds: {},
    checklist: {},
    completedDays: {},
    srs: {},
    drillResults: {},
    readingQuiz: {},
    drafts: {}
  };

  let state = loadState();
  let availableDays = [];
  let activeView = "dashboard";
  let timerInterval = null;
  let timerRunning = false;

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

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state", e);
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
        state.checklist[dayKey][idx] = e.target.checked;
        // Auto-mark day completed if all 4 missions done
        const allDone = dayData.checklist.every((_, i) => state.checklist[dayKey][i]);
        if (allDone) {
          state.completedDays[state.currentDay] = true;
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
      renderDashboard();
      showToast("타이머를 일시정지했습니다.");
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        const secs = getBlockSecondsForDay();
        secs[state.activeBlock] = (secs[state.activeBlock] || 0) + 1;
        if (secs[state.activeBlock] % 5 === 0) saveState();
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
            state.drillResults[d.id] = { userAnswer: chosen, correct: chosen === d.answer };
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
          state.drillResults[d.id] = { userAnswer: val, correct: ok };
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
    state.drafts[String(state.currentDay)] = ta.value;
    updateWordCount(ta.value);
    saveState();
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
  })();
})();
