(() => {
  "use strict";

  const TOTAL_FLOORS = 9; // G (0) through 8
  const MAX_FLOOR = TOTAL_FLOORS - 1;
  const floorLabel = (f) => (f === 0 ? "G" : String(f));

  const MAX_WEIGHT_KG = 600;
  const MAX_PASSENGERS = 8;

  // Single source of truth for animation & ETA timing (milliseconds)
  const ANIM_TIMING = {
    TRAVEL_MS_PER_FLOOR: 3000, // 3 s per floor
    DOOR_OPEN_MS: 2000,        // 2 s door opening
    DOOR_WAIT_MS: 5000,        // 5 s wait while doors stay open
    DOOR_CLOSE_MS: 2000        // 2 s door closing
  };
  const FULL_STOP_MS = ANIM_TIMING.DOOR_OPEN_MS + ANIM_TIMING.DOOR_WAIT_MS + ANIM_TIMING.DOOR_CLOSE_MS;

  const I18N = {
    en: {
      appTitle: "Smart Lift",
      statusAvailable: "Available",
      statusOverload: "Overloaded",
      statusUnavailable: "Maintenance",
      currentFloor: "Floor",
      direction: "Dir",
      dirIdle: "Idle",
      dirUp: "Up",
      dirDown: "Down",
      motionState: "Status",
      stateMoving: "Moving",
      stateStopped: "Stopped",
      doors: "Doors",
      doorClosed: "Closed",
      doorOpen: "Open",
      doorOpening: "Opening",
      doorClosing: "Closing",
      doorUnavailable: "Door unavailable right now.",
      capacityTitle: "Automatic Load & Count",
      detectedWeight: "Weight",
      passengersLabel: "Persons",
      remainingCap: "Left",
      selectDestTitle: "Shaft & Floors",
      tapToRequest: "Tap floor to request",
      openDoor: "Open Door",
      closeDoor: "Close Door",
      simLabel: "Simulation",
      simOpenDoorsHint: "Open doors to change load",
      simAdjustHint: "Doors open — adjust load",
      simAddPerson: "+1 (75kg)",
      simRemovePerson: "-1 Person",
      simReset: "Reset",
      doorOpeningVoice: "The lift door is opening.",
      doorOpenVoice: "The lift door is open.",
      doorClosingVoice: "The lift door is closing.",
      doorClosedVoice: "The lift door is closed.",
      doorFailVoice: "Door operation unavailable. Please try again.",
      waitCountdown: (s) => `Closing in ${s}s`,
      waitPausedOverload: "Held open — overloaded",
      etaIdle: "Select one or more floors to see arrival times.",
      etaRow: (f, s) => `Floor ${floorLabel(f)}: ${s}s`,
      etaPaused: "ETA paused — reduce load to continue.",
      settingsTitle: "Settings & Accessibility",
      language: "Language",
      tamilVoiceMissing: "Tamil speech voice (ta-IN) is unavailable on this device.",
      spokenFeedback: "Voice Announcements",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast Mode",
      reducedMotion: "Reduced Motion",
      maintenanceMode: "Maintenance / Fault Mode",
      warnOverload: "OVERLOADED (>600 kg) – Please reduce the load. Doors stay open.",
      warnPaxLimit: "OVERLOADED (>8 persons) – Please reduce passengers. Doors stay open.",
      msgPaxMax: "Maximum passenger capacity reached – 8 persons.",
      msgWeightMax: "Maximum weight reached – 600 kg.",
      msgNearMax: "Near maximum capacity",
      msgLoadResumed: "Load safe — resuming door countdown.",
      msgUnavailable: "LIFT TEMPORARILY UNAVAILABLE (Maintenance Mode).",
      msgMaintResumed: "Maintenance cleared — resuming pending requests.",
      unavailVoice: "The lift is temporarily unavailable.",
      emgSimBadge: "SIMULATION ONLY — NOT A REAL CALL",
      emgScreenTitle: "Simulated emergency call",
      emgCalling: "Calling maintenance desk (simulated)…",
      emgConnected: "Connected — Maintenance Desk (simulated)",
      emgDisclaimer: "This prototype only simulates the intercom flow. No real phone call or emergency alert is made.",
      emgEndedMsg: "Simulated emergency call ended. No real call was made.",
      endCallBtn: "End Call",
      selectedVoice: (f) => (f === 0 ? "Ground floor selected." : `Floor ${f} selected.`),
      selectedStatus: (f) => (f === 0 ? "Ground floor requested." : `Floor ${f} requested.`),
      arrivedText: (f) => (f === 0 ? "Arrived at Ground floor. Opening doors." : `Arrived at Floor ${f}. Opening doors.`)
    },
    ta: {
      appTitle: "ஸ்மார்ட் லிஃப்ட்",
      statusAvailable: "தயார்",
      statusOverload: "அதிக எடை",
      statusUnavailable: "பராமரிப்பு",
      currentFloor: "தளம்",
      direction: "திசை",
      dirIdle: "நிறுத்தம்",
      dirUp: "மேலே",
      dirDown: "கீழே",
      motionState: "நிலை",
      stateMoving: "நகர்கிறது",
      stateStopped: "நிறுத்தப்பட்டது",
      doors: "கதவுகள்",
      doorClosed: "மூடியது",
      doorOpen: "திறந்தது",
      doorOpening: "திறக்கிறது",
      doorClosing: "மூடுகிறது",
      doorUnavailable: "இப்போது கதவை இயக்க முடியாது.",
      capacityTitle: "தானியங்கி எடை & எண்ணிக்கை",
      detectedWeight: "எடை",
      passengersLabel: "நபர்கள்",
      remainingCap: "மீதம்",
      selectDestTitle: "தண்டு & தளங்கள்",
      tapToRequest: "தளத்தைத் தட்டவும்",
      openDoor: "கதவு திற",
      closeDoor: "கதவு மூடு",
      simLabel: "உருவகப்படுத்துதல்",
      simOpenDoorsHint: "எடையை மாற்ற கதவைத் திறக்கவும்",
      simAdjustHint: "கதவு திறந்துள்ளது — எடையை மாற்றலாம்",
      simAddPerson: "+1 (75கிலோ)",
      simRemovePerson: "-1 நபர்",
      simReset: "மீட்டமை",
      doorOpeningVoice: "மின்தூக்கி கதவு திறக்கிறது.",
      doorOpenVoice: "மின்தூக்கி கதவு திறந்துள்ளது.",
      doorClosingVoice: "மின்தூக்கி கதவு மூடுகிறது.",
      doorClosedVoice: "மின்தூக்கி கதவு மூடப்பட்டுள்ளது.",
      doorFailVoice: "கதவு இயக்கம் கிடைக்காது.",
      waitCountdown: (s) => `${s} விநாடியில் மூடும்`,
      waitPausedOverload: "அதிக எடை — கதவு திறந்துள்ளது",
      etaIdle: "நேரம் காண ஒன்றிற்கு மேற்பட்ட தளங்களைத் தட்டவும்.",
      etaRow: (f, s) => `தளம் ${floorLabel(f)}: ${s} வி`,
      etaPaused: "அதிக எடை — தொடர எடையைக் குறைக்கவும்.",
      settingsTitle: "அமைப்புகள்",
      language: "மொழி",
      tamilVoiceMissing: "இந்த சாதனத்தில் தமிழ் குரல் (ta-IN) இல்லை.",
      spokenFeedback: "குரல் அறிவிப்புகள்",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      maintenanceMode: "பராமரிப்பு / பழுது முறை",
      warnOverload: "அதிக எடை (>600 கிலோ) – எடையைக் குறைக்கவும். கதவு திறந்திருக்கும்.",
      warnPaxLimit: "அதிக நபர்கள் (>8) – பயணிகளைக் குறைக்கவும். கதவு திறந்திருக்கும்.",
      msgPaxMax: "அதிகபட்ச பயணிகள் திறன் எட்டப்பட்டது – 8 நபர்கள்.",
      msgWeightMax: "அதிகபட்ச எடை எட்டப்பட்டது – 600 கிலோ.",
      msgNearMax: "அதிகபட்ச திறனுக்கு அருகில்",
      msgLoadResumed: "எடை பாதுகாப்பானது — கதவு மீண்டும் மூடத் தொடங்கும்.",
      msgUnavailable: "லிஃப்ட் தற்காலிகமாக கிடைக்காது (பராமரிப்பு).",
      msgMaintResumed: "பராமரிப்பு முடிந்தது — நிலுவை கோரிக்கைகள் தொடர்கின்றன.",
      unavailVoice: "மின்தூக்கி தற்காலிகமாக கிடைக்காது.",
      emgSimBadge: "உருவகப்படுத்தல் மட்டுமே — உண்மையான அழைப்பு அல்ல",
      emgScreenTitle: "உருவகப்படுத்தப்பட்ட அவசர அழைப்பு",
      emgCalling: "பராமரிப்பு பிரிவை அழைக்கிறது (மாதிரி)…",
      emgConnected: "இணைக்கப்பட்டது — பராமரிப்பு பிரிவு (மாதிரி)",
      emgDisclaimer: "இது மாதிரி அழைப்பு மட்டுமே. உண்மையான தொலைபேசி அழைப்பு எதுவும் செய்யப்படவில்லை.",
      emgEndedMsg: "மாதிரி அவசர அழைப்பு முடிந்தது. உண்மையான அழைப்பு செய்யப்படவில்லை.",
      endCallBtn: "அழைப்பை முடி",
      selectedVoice: (f) => (f === 0 ? "தரை தளம் தேர்ந்தெடுக்கப்பட்டது." : `தளம் ${f} தேர்ந்தெடுக்கப்பட்டது.`),
      selectedStatus: (f) => (f === 0 ? "தரை தளம் கோரப்பட்டது." : `தளம் ${f} கோரப்பட்டது.`),
      arrivedText: (f) => (f === 0 ? "தரை தளத்தை அடைந்தது. கதவு திறக்கிறது." : `தளம் ${f}-ஐ அடைந்தது. கதவு திறக்கிறது.`)
    }
  };

  const PRIORITY = { EMERGENCY: 1, ARRIVAL: 2, SELECTION: 3, STATUS: 4 };

  const state = {
    lang: "en",
    currentFloor: 0,      // integer floor most recently reached/passed
    carPos: 0,            // continuous float 0..8
    direction: "idle",    // "idle" | "up" | "down"
    phase: "idle",        // "idle" | "moving" | "opening" | "waiting" | "closing"
    doorStatus: "closed", // "closed" | "opening" | "open" | "closing"
    doorProgress: 0,      // 0 = closed, 1 = open
    waitRemainingMs: 0,   // countdown during "waiting"
    overloadedAtStop: false,
    maintenance: false,
    requests: [],         // [{ id, floor }]
    spokenFeedback: true,
    reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    bannerTimer: null,
    lastUiSec: -1,
    emgCall: {
      active: false,
      status: "idle", // "idle" | "calling" | "connected"
      elapsedMs: 0,
      connectTimer: null,
      tickTimer: null
    }
  };

  // Automatic Simulated Load & Passenger Count Sensor Service
  // Allowed to change ONLY when doors are fully open!
  const LoadSensorService = {
    detectedWeightKg: 0,
    passengerCount: 0,
    canAdjust() {
      return state.doorStatus === "open";
    },
    setReading(weightKg, count) {
      if (!this.canAdjust()) return false;
      const wasBlocked = isLoadBlocked();
      this.detectedWeightKg = Math.max(0, Number(weightKg));
      this.passengerCount = Math.max(0, Number(count));
      const nowBlocked = isLoadBlocked();

      if (nowBlocked && state.phase === "waiting") {
        state.overloadedAtStop = true;
        showBanner(this.detectedWeightKg > MAX_WEIGHT_KG ? t("warnOverload") : t("warnPaxLimit"), true);
      } else if (wasBlocked && !nowBlocked && state.phase === "waiting") {
        // Automatically resume countdown when load returns within limits!
        state.overloadedAtStop = false;
        state.waitRemainingMs = ANIM_TIMING.DOOR_WAIT_MS;
        showBanner(t("msgLoadResumed"));
        clearBannerLater(3000);
      }
      renderUI();
      return true;
    },
    addPerson(weightKg = 75) {
      return this.setReading(this.detectedWeightKg + weightKg, this.passengerCount + 1);
    },
    removePerson(weightKg = 75) {
      return this.setReading(Math.max(0, this.detectedWeightKg - weightKg), Math.max(0, this.passengerCount - 1));
    },
    reset() {
      return this.setReading(0, 0);
    }
  };

  // FIFO Priority Speech Manager
  const SpeechManager = (() => {
    const queue = [];
    let activeUtterance = null;
    let cachedVoices = [];

    function syncVoices() {
      if ("speechSynthesis" in window && typeof window.speechSynthesis.getVoices === "function") {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      }
    }
    if ("speechSynthesis" in window) {
      syncVoices();
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", () => {
          syncVoices();
          updateTamilVoiceNotice();
        });
      }
    }

    function pickVoice(langCode) {
      syncVoices();
      if (langCode === "ta") return cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ta")) || null;
      return (
        cachedVoices.find((v) => v.lang && v.lang.toLowerCase().replace("_", "-") === "en-in") ||
        cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
        null
      );
    }

    function processNext() {
      if (activeUtterance || !state.spokenFeedback || queue.length === 0) return;
      const item = queue.shift();
      const voice = pickVoice(item.lang);
      if (item.lang === "ta" && !voice) { processNext(); return; }
      if (!("speechSynthesis" in window)) { processNext(); return; }
      const u = new SpeechSynthesisUtterance(item.text);
      if (voice) u.voice = voice;
      u.lang = item.lang === "ta" ? "ta-IN" : "en-IN";
      u.rate = 0.85;
      activeUtterance = u;
      let wd = null;
      const done = () => { clearTimeout(wd); if (activeUtterance === u) { activeUtterance = null; processNext(); } };
      u.onend = done;
      u.onerror = done;
      wd = setTimeout(done, Math.max(3000, item.text.length * 120));
      try { window.speechSynthesis.speak(u); } catch { clearTimeout(wd); activeUtterance = null; processNext(); }
    }

    function enqueue(text, priority = PRIORITY.STATUS) {
      if (!state.spokenFeedback || !text) return;
      const entry = { text, priority, lang: state.lang };
      const idx = queue.findIndex((q) => q.priority > priority);
      if (idx === -1) queue.push(entry);
      else queue.splice(idx, 0, entry);
      processNext();
    }

    function cancelAll() {
      queue.length = 0;
      activeUtterance = null;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    return { enqueue, cancelAll, hasTamilVoice: () => Boolean(pickVoice("ta")) };
  })();

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const app = document.getElementById("app");
  const alertBanner = document.getElementById("alertBanner");
  const alertText = document.getElementById("alertText");

  function showBanner(msg, isDanger = false) {
    clearTimeout(state.bannerTimer);
    alertText.textContent = msg;
    alertBanner.classList.remove("hidden", "danger");
    if (isDanger) alertBanner.classList.add("danger");
  }

  function clearBannerLater(ms = 3200) {
    clearTimeout(state.bannerTimer);
    state.bannerTimer = setTimeout(() => {
      if (!state.maintenance && !isLoadBlocked()) alertBanner.classList.add("hidden");
    }, ms);
  }

  function clearBannerNow() {
    clearTimeout(state.bannerTimer);
    alertBanner.classList.add("hidden");
  }

  function updateTamilVoiceNotice() {
    const n = document.getElementById("tamilVoiceNotice");
    if (n) n.classList.toggle("hidden", !(state.lang === "ta" && !SpeechManager.hasTamilVoice()));
  }

  // Safety limits: 600 kg OR 8 persons
  function isLoadBlocked() {
    return LoadSensorService.detectedWeightKg > MAX_WEIGHT_KG || LoadSensorService.passengerCount > MAX_PASSENGERS;
  }

  // SCAN / LOOK scheduler: serve floors in the current direction first
  function computePlannedRoute(pos = state.carPos, dir = state.direction, reqs = state.requests) {
    const uniqueFloors = [...new Set(reqs.map((r) => r.floor))];
    if (uniqueFloors.length === 0) return [];
    let effectiveDir = dir;
    if (effectiveDir === "idle") effectiveDir = uniqueFloors[0] >= pos ? "up" : "down";

    const eps = 0.001;
    if (effectiveDir === "up") {
      const ahead = uniqueFloors.filter((f) => f >= pos - eps).sort((a, b) => a - b);
      const behind = uniqueFloors.filter((f) => f < pos - eps).sort((a, b) => b - a);
      return [...ahead, ...behind];
    }
    const ahead = uniqueFloors.filter((f) => f <= pos + eps).sort((a, b) => b - a);
    const behind = uniqueFloors.filter((f) => f > pos + eps).sort((a, b) => a - b);
    return [...ahead, ...behind];
  }

  // Dynamic ETA calculation using the exact same ANIM_TIMING constants as animation
  function calculateETAs() {
    if (state.maintenance) return { unavailable: true, overloaded: false, route: [], floorEtas: {} };
    const route = computePlannedRoute();
    if (route.length === 0) return { unavailable: false, overloaded: isLoadBlocked(), route: [], floorEtas: {} };
    if (isLoadBlocked() && state.phase === "waiting") {
      return { unavailable: false, overloaded: true, route, floorEtas: {} };
    }

    // Remaining time at current stop before the lift can start moving again
    let elapsedMs = 0;
    if (state.phase === "opening") {
      elapsedMs = (1 - state.doorProgress) * ANIM_TIMING.DOOR_OPEN_MS + ANIM_TIMING.DOOR_WAIT_MS + ANIM_TIMING.DOOR_CLOSE_MS;
    } else if (state.phase === "waiting") {
      elapsedMs = Math.max(0, state.waitRemainingMs) + ANIM_TIMING.DOOR_CLOSE_MS;
    } else if (state.phase === "closing") {
      elapsedMs = state.doorProgress * ANIM_TIMING.DOOR_CLOSE_MS;
    }

    const floorEtas = {};
    let prevPos = state.carPos;
    route.forEach((stopFloor, idx) => {
      elapsedMs += Math.abs(stopFloor - prevPos) * ANIM_TIMING.TRAVEL_MS_PER_FLOOR;
      floorEtas[stopFloor] = Math.max(0, Math.ceil(elapsedMs / 1000));
      if (idx < route.length - 1) elapsedMs += FULL_STOP_MS;
      prevPos = stopFloor;
    });

    return { unavailable: false, overloaded: false, route, floorEtas };
  }

  // Immediate multi-floor selection
  function submitFloor(f) {
    if (state.maintenance) {
      showBanner(t("msgUnavailable"), true);
      SpeechManager.enqueue(t("unavailVoice"), PRIORITY.STATUS);
      return;
    }

    // Tapping the current floor while stopped opens/holds the door here
    if (f === state.currentFloor && state.phase !== "moving" && Math.abs(state.carPos - f) < 0.01) {
      requestOpenDoor();
      return;
    }

    if (state.requests.some((r) => r.floor === f)) return;

    state.requests.push({ id: Date.now() + Math.random(), floor: f });
    showBanner(I18N[state.lang].selectedStatus(f));
    SpeechManager.enqueue(I18N[state.lang].selectedVoice(f), PRIORITY.SELECTION);
    clearBannerLater(2400);

    if (state.phase === "idle" && state.doorStatus === "closed" && !isLoadBlocked()) {
      startNextMove();
    }
    renderUI();
  }

  function startNextMove() {
    if (state.maintenance || state.doorStatus !== "closed" || isLoadBlocked()) return;
    const route = computePlannedRoute();
    if (route.length === 0) {
      state.direction = "idle";
      state.phase = "idle";
      renderUI();
      return;
    }
    const target = route[0];
    if (Math.abs(target - state.carPos) < 0.01) {
      arriveAtFloor(target);
      return;
    }
    state.direction = target > state.carPos ? "up" : "down";
    state.phase = "moving";
    renderUI();
  }

  function arriveAtFloor(floor) {
    state.carPos = floor;
    state.currentFloor = floor;
    state.requests = state.requests.filter((r) => r.floor !== floor);
    const msg = I18N[state.lang].arrivedText(floor);
    showBanner(msg);
    SpeechManager.enqueue(msg, PRIORITY.ARRIVAL);
    clearBannerLater(3500);
    // Enter opening phase (2 s) -> wait (5 s) -> close (2 s)
    state.phase = "opening";
    state.doorStatus = "opening";
    renderUI();
  }

  // Door Controls
  function requestOpenDoor() {
    if (state.maintenance || state.phase === "moving") {
      showBanner(t("doorUnavailable"), true);
      SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      return;
    }
    if (state.phase === "waiting") {
      // Restart the 5 s wait countdown
      state.waitRemainingMs = ANIM_TIMING.DOOR_WAIT_MS;
      renderUI();
      return;
    }
    if (state.phase === "opening") return;
    // Works from both "idle" (closed) and "closing" (re-opens smoothly)
    state.phase = "opening";
    state.doorStatus = "opening";
    SpeechManager.enqueue(t("doorOpeningVoice"), PRIORITY.STATUS);
    renderUI();
  }

  function requestCloseDoor() {
    if (state.maintenance || state.phase === "moving") {
      showBanner(t("doorUnavailable"), true);
      SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      return;
    }
    if (isLoadBlocked()) {
      showBanner(LoadSensorService.detectedWeightKg > MAX_WEIGHT_KG ? t("warnOverload") : t("warnPaxLimit"), true);
      SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      return;
    }
    if (state.phase === "idle" || state.phase === "closing") return;
    // Ends the 5 s wait early (or reverses opening) and starts closing (2 s)
    state.waitRemainingMs = 0;
    state.phase = "closing";
    state.doorStatus = "closing";
    SpeechManager.enqueue(t("doorClosingVoice"), PRIORITY.STATUS);
    renderUI();
  }

  // Simulated Emergency Call screen (never makes a real call)
  function formatCallTimer(ms) {
    const totalSec = Math.floor(ms / 1000);
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderEmergencyModal() {
    const modal = document.getElementById("emergencyModal");
    const ring = document.getElementById("emgPulseRing");
    const txt = document.getElementById("emgCallStateText");
    const timer = document.getElementById("emgCallTimer");
    modal.classList.toggle("hidden", !state.emgCall.active);
    if (!state.emgCall.active) return;

    const isConnected = state.emgCall.status === "connected";
    ring.classList.toggle("calling", !isConnected);
    ring.classList.toggle("connected", isConnected);
    txt.classList.toggle("connected", isConnected);
    txt.textContent = isConnected ? t("emgConnected") : t("emgCalling");
    timer.textContent = formatCallTimer(state.emgCall.elapsedMs);
  }

  function openEmergencyCall() {
    if (state.emgCall.active) return;
    clearTimeout(state.emgCall.connectTimer);
    clearInterval(state.emgCall.tickTimer);

    state.emgCall.active = true;
    state.emgCall.status = "calling";
    state.emgCall.elapsedMs = 0;
    renderEmergencyModal();
    SpeechManager.enqueue(t("emgCalling"), PRIORITY.EMERGENCY);

    state.emgCall.connectTimer = setTimeout(() => {
      if (!state.emgCall.active) return;
      state.emgCall.status = "connected";
      state.emgCall.elapsedMs = 0;
      renderEmergencyModal();
      SpeechManager.enqueue(t("emgConnected"), PRIORITY.EMERGENCY);
      state.emgCall.tickTimer = setInterval(() => {
        if (!state.emgCall.active || state.emgCall.status !== "connected") return;
        state.emgCall.elapsedMs += 1000;
        renderEmergencyModal();
      }, 1000);
    }, 2000);
  }

  function endEmergencyCall() {
    clearTimeout(state.emgCall.connectTimer);
    clearInterval(state.emgCall.tickTimer);
    state.emgCall.active = false;
    state.emgCall.status = "idle";
    state.emgCall.elapsedMs = 0;
    renderEmergencyModal();
    showBanner(t("emgEndedMsg"));
    clearBannerLater(3200);
  }

  // Smooth requestAnimationFrame simulation loop
  let lastFrameTime = performance.now();
  function tick(now) {
    const rawDt = now - lastFrameTime;
    lastFrameTime = now;
    const dt = state.maintenance ? 0 : Math.min(Math.max(rawDt, 0), 80);

    if (dt > 0) {
      if (state.phase === "moving") {
        const route = computePlannedRoute();
        if (route.length === 0) {
          state.phase = "idle";
          state.direction = "idle";
          renderUI();
        } else {
          const target = route[0];
          const dirSign = target > state.carPos ? 1 : target < state.carPos ? -1 : 0;
          if (dirSign === 0) {
            arriveAtFloor(target);
          } else {
            state.direction = dirSign > 0 ? "up" : "down";
            const prevPos = state.carPos;
            const nextPos = prevPos + dirSign * (dt / ANIM_TIMING.TRAVEL_MS_PER_FLOOR);

            // Check if crossing or landing on target integer floor
            if ((dirSign > 0 && nextPos >= target) || (dirSign < 0 && nextPos <= target)) {
              arriveAtFloor(target);
            } else {
              state.carPos = nextPos;
              const passedFloor = dirSign > 0 ? Math.floor(nextPos) : Math.ceil(nextPos);
              if (passedFloor !== state.currentFloor && passedFloor >= 0 && passedFloor <= MAX_FLOOR) {
                state.currentFloor = passedFloor;
                renderUI();
              }
            }
          }
        }
      } else if (state.phase === "opening") {
        state.doorProgress = clamp(state.doorProgress + dt / ANIM_TIMING.DOOR_OPEN_MS, 0, 1);
        state.doorStatus = "opening";
        if (state.doorProgress >= 1) {
          state.phase = "waiting";
          state.doorStatus = "open";
          state.waitRemainingMs = ANIM_TIMING.DOOR_WAIT_MS;
          state.overloadedAtStop = isLoadBlocked();
          if (state.overloadedAtStop) {
            showBanner(LoadSensorService.detectedWeightKg > MAX_WEIGHT_KG ? t("warnOverload") : t("warnPaxLimit"), true);
          }
          SpeechManager.enqueue(t("doorOpenVoice"), PRIORITY.STATUS);
          renderUI();
        }
      } else if (state.phase === "waiting") {
        state.doorProgress = 1;
        state.doorStatus = "open";
        if (isLoadBlocked()) {
          // Hold doors open while overloaded; do not close or move!
          state.overloadedAtStop = true;
        } else {
          state.overloadedAtStop = false;
          state.waitRemainingMs = Math.max(0, state.waitRemainingMs - dt);
          if (state.waitRemainingMs <= 0) {
            state.phase = "closing";
            state.doorStatus = "closing";
            SpeechManager.enqueue(t("doorClosingVoice"), PRIORITY.STATUS);
            renderUI();
          }
        }
      } else if (state.phase === "closing") {
        if (isLoadBlocked()) {
          // Safety interlock: reverse open immediately if overloaded while closing
          state.phase = "opening";
          state.doorStatus = "opening";
          state.overloadedAtStop = true;
          showBanner(LoadSensorService.detectedWeightKg > MAX_WEIGHT_KG ? t("warnOverload") : t("warnPaxLimit"), true);
          renderUI();
        } else {
          state.doorProgress = clamp(state.doorProgress - dt / ANIM_TIMING.DOOR_CLOSE_MS, 0, 1);
          state.doorStatus = "closing";
          if (state.doorProgress <= 0) {
            state.doorProgress = 0;
            state.doorStatus = "closed";
            state.phase = "idle";
            SpeechManager.enqueue(t("doorClosedVoice"), PRIORITY.STATUS);
            startNextMove();
            renderUI();
          }
        }
      }
    }

    // Smooth visual car & sliding door updates
    updateShaftVisuals();

    // Update countdowns & ETAs once per second
    const secBucket = Math.floor(now / 1000);
    if (secBucket !== state.lastUiSec && !state.maintenance) {
      state.lastUiSec = secBucket;
      if (state.phase !== "idle" || state.requests.length > 0) {
        renderUI();
      }
    }

    requestAnimationFrame(tick);
  }

  // DOM builders
  function buildShaftAndFloors() {
    const shaftFloors = document.getElementById("shaftFloors");
    shaftFloors.innerHTML = "";
    for (let f = MAX_FLOOR; f >= 0; f--) {
      const row = document.createElement("div");
      row.className = "shaft-floor-row";
      row.dataset.shaftFloor = String(f);
      row.innerHTML = `<span class="shaft-fl-lbl">${floorLabel(f)}</span><span class="shaft-req-dot" aria-hidden="true"></span>`;
      shaftFloors.appendChild(row);
    }

    const grid = document.getElementById("floorGrid");
    grid.innerHTML = "";
    [6, 7, 8, 3, 4, 5, 0, 1, 2].forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "floor-tile";
      btn.dataset.floor = String(f);
      btn.setAttribute("aria-label", f === 0 ? "Select Ground Floor" : `Select Floor ${f}`);
      btn.innerHTML = `<span>${floorLabel(f)}</span><span class="tile-sub"></span>`;
      btn.addEventListener("click", () => submitFloor(f));
      grid.appendChild(btn);
    });
  }

  function updateShaftVisuals() {
    const car = document.getElementById("liftCar");
    const doorLeft = document.getElementById("carDoorLeft");
    const doorRight = document.getElementById("carDoorRight");
    const arrow = document.getElementById("carArrow");
    const flBadge = document.getElementById("carFloorBadge");
    if (!car) return;

    const visualPos = state.reducedMotion ? state.currentFloor : state.carPos;
    car.style.bottom = `${((visualPos / TOTAL_FLOORS) * 100).toFixed(3)}%`;
    car.classList.toggle("is-overload", isLoadBlocked());
    car.classList.toggle("is-maint", state.maintenance);

    const doorShift = state.reducedMotion
      ? (state.doorProgress >= 0.5 ? 92 : 0)
      : state.doorProgress * 92;
    doorLeft.style.transform = `translateX(-${doorShift.toFixed(1)}%)`;
    doorRight.style.transform = `translateX(${doorShift.toFixed(1)}%)`;

    arrow.textContent = state.direction === "up" ? "↑" : state.direction === "down" ? "↓" : "●";
    flBadge.textContent = floorLabel(state.currentFloor);
  }

  function renderUI() {
    document.getElementById("homeFloorValue").textContent = floorLabel(state.currentFloor);
    document.getElementById("homeDirValue").textContent =
      state.direction === "up" ? t("dirUp") : state.direction === "down" ? t("dirDown") : t("dirIdle");
    document.getElementById("homeStateValue").textContent = state.phase === "moving" ? t("stateMoving") : t("stateStopped");

    const doorKeyMap = { closed: "doorClosed", open: "doorOpen", opening: "doorOpening", closing: "doorClosing" };
    const waitSec = Math.ceil(state.waitRemainingMs / 1000);
    document.getElementById("homeDoorValue").textContent =
      state.phase === "waiting" && !isLoadBlocked()
        ? `${t("doorOpen")} (${waitSec}s)`
        : t(doorKeyMap[state.doorStatus] || "doorClosed");

    const waitBadge = document.getElementById("doorWaitBadge");
    if (state.phase === "waiting" && isLoadBlocked()) {
      waitBadge.textContent = t("waitPausedOverload");
    } else if (state.phase === "waiting") {
      waitBadge.textContent = t("waitCountdown")(waitSec);
    } else {
      waitBadge.textContent = t("tapToRequest");
    }

    const w = LoadSensorService.detectedWeightKg;
    const pax = LoadSensorService.passengerCount;
    const overWeight = w > MAX_WEIGHT_KG;
    const overPax = pax > MAX_PASSENGERS;

    // Header pill
    const hPill = document.getElementById("headerAvailPill");
    const hTxt = document.getElementById("headerAvailText");
    hPill.classList.remove("warn", "danger");
    if (state.maintenance) {
      hTxt.textContent = t("statusUnavailable");
      hPill.classList.add("danger");
    } else if (overWeight || overPax) {
      hTxt.textContent = t("statusOverload");
      hPill.classList.add("danger");
    } else {
      hTxt.textContent = t("statusAvailable");
    }

    // Capacity card
    document.getElementById("detectedWeightValue").textContent = `${w} / ${MAX_WEIGHT_KG} kg`;
    document.getElementById("passengerCountValue").textContent = `${pax} / ${MAX_PASSENGERS}`;
    document.getElementById("remainingCapValue").textContent = `${Math.max(0, MAX_WEIGHT_KG - w)} kg`;

    const pct = Math.min(100, Math.round(Math.max(w / MAX_WEIGHT_KG, pax / MAX_PASSENGERS) * 100));
    const bar = document.getElementById("loadBarFill");
    const capBadge = document.getElementById("capBadge");
    const warnBox = document.getElementById("capacityWarningBox");
    bar.style.width = `${pct}%`;
    bar.classList.remove("warn", "over");
    capBadge.classList.remove("warn", "over");
    warnBox.classList.add("hidden");

    if (overWeight) {
      bar.classList.add("over");
      capBadge.classList.add("over");
      capBadge.textContent = t("statusOverload");
      warnBox.textContent = t("warnOverload");
      warnBox.classList.remove("hidden");
    } else if (overPax) {
      bar.classList.add("over");
      capBadge.classList.add("over");
      capBadge.textContent = t("statusOverload");
      warnBox.textContent = t("warnPaxLimit");
      warnBox.classList.remove("hidden");
    } else if (pax === MAX_PASSENGERS) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = "Max Persons";
      warnBox.textContent = t("msgPaxMax");
      warnBox.classList.remove("hidden");
    } else if (w === MAX_WEIGHT_KG) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = "Max Weight";
      warnBox.textContent = t("msgWeightMax");
      warnBox.classList.remove("hidden");
    } else if (w >= 550) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = t("msgNearMax");
    } else {
      capBadge.textContent = t("statusAvailable");
    }

    // Shaft markers & floor buttons
    const queued = new Set(state.requests.map((r) => r.floor));
    document.querySelectorAll(".shaft-floor-row").forEach((row) => {
      const f = Number(row.dataset.shaftFloor);
      row.classList.toggle("is-current", f === state.currentFloor);
      row.classList.toggle("is-requested", queued.has(f));
    });
    document.querySelectorAll(".floor-tile").forEach((tile) => {
      const f = Number(tile.dataset.floor);
      const isCur = f === state.currentFloor;
      const isQ = queued.has(f);
      tile.classList.toggle("current", isCur);
      tile.classList.toggle("queued", isQ && !isCur);
      tile.setAttribute("aria-pressed", String(isQ));
      tile.querySelector(".tile-sub").textContent = isQ ? "●" : isCur ? "Here" : "";
    });

    // Dynamic per-floor ETA countdown (English or Tamil)
    const etaBox = document.getElementById("etaSummaryBox");
    const etaInfo = calculateETAs();
    etaBox.classList.remove("unavail", "idle");
    if (etaInfo.unavailable) {
      etaBox.classList.add("unavail");
      etaBox.textContent = t("msgUnavailable");
    } else if (etaInfo.overloaded && etaInfo.route.length > 0) {
      etaBox.classList.add("unavail");
      etaBox.textContent = t("etaPaused");
    } else if (etaInfo.route.length > 0) {
      etaBox.innerHTML = etaInfo.route.map((fl) => `
        <div class="eta-row">
          <span>${floorLabel(fl)}</span>
          <span class="eta-time">${I18N[state.lang].etaRow(fl, etaInfo.floorEtas[fl])}</span>
        </div>
      `).join("");
    } else {
      etaBox.classList.add("idle");
      etaBox.textContent = t("etaIdle");
    }

    // Simulation controls enabled ONLY when doors are open
    const canSim = LoadSensorService.canAdjust();
    document.getElementById("simAddBtn").disabled = !canSim;
    document.getElementById("simRemoveBtn").disabled = !canSim || pax === 0 && w === 0;
    document.getElementById("simResetBtn").disabled = !canSim || (pax === 0 && w === 0);
    document.getElementById("simDoorHint").textContent = canSim ? t("simAdjustHint") : t("simOpenDoorsHint");

    // Door buttons reflect safety state
    document.getElementById("openDoorBtn").disabled = state.maintenance || state.phase === "moving";
    document.getElementById("closeDoorBtn").disabled = state.maintenance || state.phase === "moving" || state.phase === "idle" || state.phase === "closing";

    updateShaftVisuals();
    renderEmergencyModal();
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof I18N[state.lang][k] === "string") el.textContent = I18N[state.lang][k];
    });
    document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
    document.getElementById("langTaBtn").classList.toggle("active", state.lang === "ta");
    document.documentElement.lang = state.lang;
    renderUI();
  }

  // Wire events
  document.getElementById("openDoorBtn").addEventListener("click", requestOpenDoor);
  document.getElementById("closeDoorBtn").addEventListener("click", requestCloseDoor);
  document.getElementById("emergencyCallBtn").addEventListener("click", openEmergencyCall);
  document.getElementById("endCallBtn").addEventListener("click", endEmergencyCall);

  document.getElementById("openSettingsBtn").addEventListener("click", () => document.getElementById("settingsModal").classList.remove("hidden"));
  document.getElementById("closeSettingsBtn").addEventListener("click", () => document.getElementById("settingsModal").classList.add("hidden"));

  document.getElementById("langEnBtn").addEventListener("click", () => { state.lang = "en"; applyI18n(); updateTamilVoiceNotice(); });
  document.getElementById("langTaBtn").addEventListener("click", () => { state.lang = "ta"; applyI18n(); updateTamilVoiceNotice(); });
  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  const motionToggle = document.getElementById("motionToggle");
  motionToggle.checked = state.reducedMotion;
  app.classList.toggle("reduced-motion", state.reducedMotion);
  motionToggle.addEventListener("change", (e) => {
    state.reducedMotion = e.target.checked;
    app.classList.toggle("reduced-motion", state.reducedMotion);
    updateShaftVisuals();
  });
  document.getElementById("speechToggle").addEventListener("change", (e) => {
    state.spokenFeedback = e.target.checked;
    if (!state.spokenFeedback) SpeechManager.cancelAll();
  });

  // Maintenance Mode toggle — OFF resumes pending requests cleanly!
  document.getElementById("maintToggle").addEventListener("change", (e) => {
    state.maintenance = e.target.checked;
    if (state.maintenance) {
      showBanner(t("msgUnavailable"), true);
      SpeechManager.enqueue(t("unavailVoice"), PRIORITY.STATUS);
    } else {
      lastFrameTime = performance.now(); // avoid jump after pause
      if (state.requests.length > 0 || state.phase !== "idle") {
        showBanner(t("msgMaintResumed"));
        clearBannerLater(3000);
        if (state.phase === "idle" && state.doorStatus === "closed" && !isLoadBlocked()) {
          startNextMove();
        }
      } else {
        clearBannerNow();
      }
    }
    renderUI();
  });

  // Simulation controls (only allowed when doors are open)
  document.getElementById("simAddBtn").addEventListener("click", () => LoadSensorService.addPerson(75));
  document.getElementById("simRemoveBtn").addEventListener("click", () => LoadSensorService.removePerson(75));
  document.getElementById("simResetBtn").addEventListener("click", () => LoadSensorService.reset());

  window.__smartLiftDebug = {
    ANIM_TIMING,
    state,
    LoadSensorService,
    submitFloor,
    requestOpenDoor,
    requestCloseDoor,
    openEmergencyCall,
    endEmergencyCall,
    calculateETAs,
    computePlannedRoute,
    renderUI
  };

  buildShaftAndFloors();
  applyI18n();
  requestAnimationFrame(tick);
})();
