(() => {
  const floorLabel = (f) => (f === 0 ? "G" : String(f));

  const MAX_WEIGHT_KG = 600;
  const MAX_PASSENGERS = 8;
  const TRAVEL_SEC_PER_FLOOR = 3;
  const STOP_DURATION_SEC = 5;
  const DOOR_OP_SEC = 4;

  // Configured emergency destination (empty in web prototype — never fakes a connection)
  const EMERGENCY_CONFIG = {
    phoneNumber: "",
    serviceEndpoint: ""
  };

  const I18N = {
    en: {
      appTitle: "Smart Lift",
      statusAvailable: "Available",
      statusOverload: "Overloaded",
      statusUnavailable: "Unavailable",
      currentFloor: "Floor",
      direction: "Direction",
      dirIdle: "Idle",
      dirUp: "Up",
      dirDown: "Down",
      motionState: "Status",
      stateMoving: "Moving",
      stateStopped: "Stopped",
      doors: "Doors",
      doorClosed: "Door Closed",
      doorOpen: "Door Open",
      doorOpening: "Door Opening",
      doorClosing: "Door Closing",
      doorUnavailable: "Door Operation Unavailable",
      capacityTitle: "Automatic Load & Count",
      detectedWeight: "Weight",
      passengersLabel: "Passengers",
      remainingCap: "Remaining",
      selectDestTitle: "Select Destination Floors",
      tapToRequest: "Tap floor to request",
      openDoor: "Open Door",
      closeDoor: "Close Door",
      doorOpeningVoice: "The lift door is opening.",
      doorOpenVoice: "The lift door is open.",
      doorClosingVoice: "The lift door is closing.",
      doorClosedVoice: "The lift door is closed.",
      doorFailVoice: "Door operation unavailable. Please try again.",
      emergencyCallBtn: "Emergency Call",
      settingsTitle: "Settings & Accessibility",
      language: "Language",
      tamilVoiceMissing: "Tamil speech voice (ta-IN) is unavailable on this device.",
      spokenFeedback: "Voice Announcements",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast Mode",
      reducedMotion: "Reduced Motion",
      maintenanceMode: "Maintenance / Fault Mode",
      warnOverload: "OVERLOADED – PLEASE REDUCE THE LOAD.",
      warnPaxLimit: "MAXIMUM PASSENGER LIMIT EXCEEDED.",
      msgPaxMax: "Maximum passenger capacity reached – 8 persons.",
      msgWeightMax: "Maximum capacity reached",
      msgNearMax: "Near maximum capacity",
      msgUnavailable: "LIFT TEMPORARILY UNAVAILABLE.",
      msgEmgNoConfig: "Emergency destination is not configured in this web prototype. Configure a valid phone number or control-room endpoint.",
      msgEmgConnecting: "CONNECTING TO THE MAINTENANCE TEAM",
      reqFailedVoice: "Floor request unsuccessful. Please try again.",
      unavailVoice: "The lift is temporarily unavailable.",
      selectedVoice: (f) => (f === 0 ? "Ground floor has been selected." : `Floor ${f} has been selected.`),
      selectedStatus: (f) => (f === 0 ? "Destination Ground floor selected." : `Destination Floor ${f} selected.`),
      arrivedText: (f) => (f === 0 ? "The lift has arrived at the ground floor." : `The lift has arrived at Floor ${f}.`)
    },
    ta: {
      appTitle: "ஸ்மார்ட் லிஃப்ட்",
      statusAvailable: "தயார்",
      statusOverload: "அதிக எடை",
      statusUnavailable: "கிடைக்காது",
      currentFloor: "தளம்",
      direction: "திசை",
      dirIdle: "நிறுத்தம்",
      dirUp: "மேலே",
      dirDown: "கீழே",
      motionState: "நிலை",
      stateMoving: "நகர்கிறது",
      stateStopped: "நிறுத்தப்பட்டது",
      doors: "கதவுகள்",
      doorClosed: "கதவு மூடியது",
      doorOpen: "கதவு திறந்தது",
      doorOpening: "கதவு திறக்கிறது",
      doorClosing: "கதவு மூடுகிறது",
      doorUnavailable: "கதவு இயக்கம் கிடைக்காது",
      capacityTitle: "தானியங்கி எடை & எண்ணிக்கை",
      detectedWeight: "எடை",
      passengersLabel: "பயணிகள்",
      remainingCap: "மீதமுள்ளது",
      selectDestTitle: "செல்ல வேண்டிய தளங்கள்",
      tapToRequest: "தளத்தைத் தட்டவும்",
      openDoor: "கதவு திற",
      closeDoor: "கதவு மூடு",
      doorOpeningVoice: "மின்தூக்கி கதவு திறக்கிறது.",
      doorOpenVoice: "மின்தூக்கி கதவு திறந்துள்ளது.",
      doorClosingVoice: "மின்தூக்கி கதவு மூடுகிறது.",
      doorClosedVoice: "மின்தூக்கி கதவு மூடப்பட்டுள்ளது.",
      doorFailVoice: "கதவு இயக்கம் கிடைக்காது. மீண்டும் முயற்சிக்கவும்.",
      emergencyCallBtn: "அவசர அழைப்பு",
      settingsTitle: "அமைப்புகள்",
      language: "மொழி",
      tamilVoiceMissing: "இந்த சாதனத்தில் தமிழ் குரல் (ta-IN) இல்லை.",
      spokenFeedback: "குரல் அறிவிப்புகள்",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      maintenanceMode: "பராமரிப்பு / பழுது முறை",
      warnOverload: "அதிக எடை – தயவுசெய்து எடையைக் குறைக்கவும்.",
      warnPaxLimit: "அதிகபட்ச பயணிகள் வரம்பு தாண்டியது.",
      msgPaxMax: "அதிகபட்ச பயணிகள் திறன் எட்டப்பட்டது – 8 நபர்கள்.",
      msgWeightMax: "அதிகபட்ச எடை திறன் எட்டப்பட்டது",
      msgNearMax: "அதிகபட்ச திறனுக்கு அருகில்",
      msgUnavailable: "லிஃப்ட் தற்காலிகமாக கிடைக்காது.",
      msgEmgNoConfig: "அவசர அழைப்பு எண் கட்டமைக்கப்படவில்லை.",
      msgEmgConnecting: "பராமரிப்பு குழுவுடன் இணைக்கப்படுகிறது…",
      reqFailedVoice: "தள கோரிக்கை தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",
      unavailVoice: "மின்தூக்கி தற்காலிகமாக கிடைக்காது.",
      selectedVoice: (f) => (f === 0 ? "தரை தளம் தேர்ந்தெடுக்கப்பட்டது." : `தளம் ${f} தேர்ந்தெடுக்கப்பட்டது.`),
      selectedStatus: (f) => (f === 0 ? "சேருமிடம் தரை தளம் தேர்ந்தெடுக்கப்பட்டது." : `சேருமிடம் தளம் ${f} தேர்ந்தெடுக்கப்பட்டது.`),
      arrivedText: (f) => (f === 0 ? "மின்தூக்கி தரை தளத்தை அடைந்துவிட்டது." : `மின்தூக்கி தளம் ${f}-ஐ அடைந்துவிட்டது.`)
    }
  };

  const PRIORITY = { EMERGENCY: 1, ARRIVAL: 2, SELECTION: 3, STATUS: 4 };

  const state = {
    lang: "en",
    currentFloor: 0,
    direction: "idle",
    isMoving: false,
    doorStatus: "closed", // closed | opening | open | closing
    obstructionDetected: false,
    maintenance: false,
    emergencyInitiating: false,
    processingFloor: null,
    requests: [], // submitted multi-user requests [{ id, userLabel, floor }]
    stopRemainingSec: 0,
    movingTimer: null,
    arrivalTimer: null,
    spokenFeedback: true
  };

  // Automatic Simulated Load & Passenger Count Sensor Service (No manual passenger entry!)
  const LoadSensorService = {
    mode: "SIMULATED",
    connected: true,
    detectedWeightKg: 0,
    passengerCount: 0,
    setReading(weightKg, count) {
      this.detectedWeightKg = Math.max(0, Number(weightKg));
      this.passengerCount = Math.max(0, Number(count));
      renderUI();
    },
    addPerson(weightKg = 75) {
      this.setReading(this.detectedWeightKg + weightKg, this.passengerCount + 1);
    },
    removePerson(weightKg = 75) {
      this.setReading(Math.max(0, this.detectedWeightKg - weightKg), Math.max(0, this.passengerCount - 1));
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
      u.rate = 0.78;
      activeUtterance = u;
      let wd = null;
      const done = () => { clearTimeout(wd); if (activeUtterance === u) { activeUtterance = null; processNext(); } };
      u.onend = done;
      u.onerror = done;
      wd = setTimeout(done, Math.max(3500, item.text.length * 140));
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

  const t = (k) => I18N[state.lang][k] || k;
  const app = document.getElementById("app");
  const alertBanner = document.getElementById("alertBanner");
  const alertText = document.getElementById("alertText");

  function showBanner(msg, isDanger = false) {
    alertText.textContent = msg;
    alertBanner.classList.remove("hidden", "danger");
    if (isDanger) alertBanner.classList.add("danger");
  }

  function clearBanner() {
    if (!state.maintenance) alertBanner.classList.add("hidden");
  }

  function updateTamilVoiceNotice() {
    const n = document.getElementById("tamilVoiceNotice");
    if (n) n.classList.toggle("hidden", !(state.lang === "ta" && !SpeechManager.hasTamilVoice()));
  }

  // Dual Safety Limits check (600 kg OR 8 persons)
  function isLoadBlocked() {
    return LoadSensorService.detectedWeightKg > MAX_WEIGHT_KG || LoadSensorService.passengerCount > MAX_PASSENGERS;
  }

  // SCAN / LOOK Scheduler
  function computePlannedRoute(curFloor = state.currentFloor, dir = state.direction, reqs = state.requests) {
    const uniqueFloors = [...new Set(reqs.map((r) => r.floor))];
    if (uniqueFloors.length === 0) return [];
    let effectiveDir = dir;
    if (effectiveDir === "idle") effectiveDir = reqs[0].floor >= curFloor ? "up" : "down";
    const aboveOrAt = uniqueFloors.filter((f) => f >= curFloor).sort((a, b) => a - b);
    const below = uniqueFloors.filter((f) => f < curFloor).sort((a, b) => b - a);
    const belowOrAt = uniqueFloors.filter((f) => f <= curFloor).sort((a, b) => b - a);
    const above = uniqueFloors.filter((f) => f > curFloor).sort((a, b) => a - b);
    return effectiveDir === "up" ? [...aboveOrAt, ...below] : [...belowOrAt, ...above];
  }

  // Dynamic ETA Calculation (accounts for stopped/door time + intermediate stops + travel)
  function calculateETAs() {
    if (state.maintenance) return { unavailable: true, route: [], floorEtas: {} };
    const route = computePlannedRoute();
    const floorEtas = {};
    const doorWait = state.doorStatus === "open" || state.doorStatus === "opening" ? DOOR_OP_SEC : 0;
    let elapsed = Math.max(doorWait, state.stopRemainingSec);
    let prev = state.currentFloor;

    route.forEach((stopFloor, idx) => {
      elapsed += Math.abs(stopFloor - prev) * TRAVEL_SEC_PER_FLOOR;
      floorEtas[stopFloor] = Math.round(elapsed);
      if (idx < route.length - 1) elapsed += STOP_DURATION_SEC + DOOR_OP_SEC;
      prev = stopFloor;
    });
    return { unavailable: false, route, floorEtas };
  }

  function submitFloorImmediate(f, userLabel = "Passenger") {
    if (state.maintenance) {
      showBanner(t("msgUnavailable"), true);
      SpeechManager.enqueue(t("unavailVoice"), PRIORITY.STATUS);
      return;
    }
    if (isLoadBlocked()) {
      showBanner(t("reqFailedVoice"), true);
      SpeechManager.enqueue(t("reqFailedVoice"), PRIORITY.STATUS);
      return;
    }
    if (state.processingFloor === f) return;

    // Prevent duplicate floor requests for same passenger
    const dup = state.requests.some((r) => r.userLabel === userLabel && r.floor === f);
    if (dup) return;

    state.processingFloor = f;
    state.requests.push({ id: Date.now() + Math.random(), userLabel, floor: f });
    showBanner(I18N[state.lang].selectedStatus(f));
    SpeechManager.enqueue(I18N[state.lang].selectedVoice(f), PRIORITY.SELECTION);
    renderUI();
    processQueue();

    setTimeout(() => {
      if (state.processingFloor === f) {
        state.processingFloor = null;
        renderUI();
      }
    }, 250);
  }

  // Independent user request helper (preserves other users' requests)
  function submitUserRequest(floor, userLabel) {
    if (state.maintenance) return;
    const dup = state.requests.some((r) => r.userLabel === userLabel && r.floor === floor);
    if (!dup) state.requests.push({ id: Date.now() + Math.random(), userLabel, floor });
    renderUI();
    processQueue();
  }

  function processQueue() {
    if (state.maintenance || state.doorStatus !== "closed" || state.movingTimer || isLoadBlocked()) return;
    const route = computePlannedRoute();
    if (route.length === 0) {
      state.direction = "idle";
      state.isMoving = false;
      renderUI();
      return;
    }
    const nextStop = route[0];
    if (nextStop === state.currentFloor) {
      state.requests = state.requests.filter((r) => r.floor !== state.currentFloor);
      const msg = I18N[state.lang].arrivedText(state.currentFloor);
      showBanner(msg);
      SpeechManager.enqueue(msg, PRIORITY.ARRIVAL);
      clearTimeout(state.arrivalTimer);
      state.arrivalTimer = setTimeout(() => clearBanner(), 3500);
      renderUI();
      setTimeout(() => processQueue(), 600);
      return;
    }
    state.direction = nextStop > state.currentFloor ? "up" : "down";
    state.isMoving = true;
    renderUI();

    const stepMs = app.classList.contains("reduced-motion") ? 200 : 1000;
    state.movingTimer = setInterval(() => {
      if (state.doorStatus !== "closed" || state.maintenance || isLoadBlocked()) {
        clearInterval(state.movingTimer);
        state.movingTimer = null;
        state.isMoving = false;
        renderUI();
        return;
      }
      const liveRoute = computePlannedRoute();
      const target = liveRoute[0];
      if (target === undefined) {
        clearInterval(state.movingTimer);
        state.movingTimer = null;
        state.isMoving = false;
        state.direction = "idle";
        renderUI();
        return;
      }
      if (state.currentFloor < target) state.currentFloor += 1;
      else if (state.currentFloor > target) state.currentFloor -= 1;

      if (state.currentFloor === target) {
        clearInterval(state.movingTimer);
        state.movingTimer = null;
        state.isMoving = false;
        state.requests = state.requests.filter((r) => r.floor !== target);
        const rem = computePlannedRoute();
        if (rem.length === 0) state.direction = "idle";
        const msg = I18N[state.lang].arrivedText(target);
        showBanner(msg);
        SpeechManager.enqueue(msg, PRIORITY.ARRIVAL);
        clearTimeout(state.arrivalTimer);
        state.arrivalTimer = setTimeout(() => clearBanner(), 3500);
        renderUI();
        if (rem.length > 0) setTimeout(() => processQueue(), 650);
      } else {
        renderUI();
      }
    }, stepMs);
  }

  // Controller-confirmed Door Operations (never bypasses safety interlocks)
  function requestOpenDoor() {
    if (state.isMoving || state.maintenance) {
      showBanner(t("doorUnavailable"), true);
      SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      return;
    }
    if (state.doorStatus === "open" || state.doorStatus === "opening") return;
    state.doorStatus = "opening";
    SpeechManager.enqueue(t("doorOpeningVoice"), PRIORITY.STATUS);
    renderUI();
    setTimeout(() => {
      state.doorStatus = "open";
      renderUI();
    }, 350);
  }

  function requestCloseDoor() {
    if (state.maintenance || state.obstructionDetected) {
      showBanner(t("doorUnavailable"), true);
      SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      return;
    }
    if (state.doorStatus === "closed" || state.doorStatus === "closing") return;
    state.doorStatus = "closing";
    SpeechManager.enqueue(t("doorClosingVoice"), PRIORITY.STATUS);
    renderUI();
    setTimeout(() => {
      if (state.obstructionDetected) {
        state.doorStatus = "open";
        showBanner(t("doorUnavailable"), true);
        SpeechManager.enqueue(t("doorFailVoice"), PRIORITY.STATUS);
      } else {
        state.doorStatus = "closed";
        clearBanner();
        processQueue();
      }
      renderUI();
    }, 350);
  }

  // Immediate Emergency Call (NO press-and-hold)
  function handleEmergencyCall() {
    if (state.emergencyInitiating) return;
    state.emergencyInitiating = true;
    const box = document.getElementById("emergencyStatusBox");
    box.textContent = t("msgEmgConnecting");
    box.classList.remove("hidden");
    SpeechManager.enqueue(t("msgEmgConnecting"), PRIORITY.EMERGENCY);

    if (EMERGENCY_CONFIG.phoneNumber) {
      window.location.href = `tel:${EMERGENCY_CONFIG.phoneNumber}`;
    }
    setTimeout(() => { state.emergencyInitiating = false; }, 1200);
  }

  function buildFloors() {
    const grid = document.getElementById("floorGrid");
    grid.innerHTML = "";
    [6, 7, 8, 3, 4, 5, 0, 1, 2].forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "floor-tile";
      btn.dataset.floor = String(f);
      btn.setAttribute("aria-label", f === 0 ? "Select Ground Floor" : `Select Floor ${f}`);
      btn.innerHTML = `<span>${floorLabel(f)}</span><span class="tile-sub"></span>`;
      btn.addEventListener("click", () => submitFloorImmediate(f));
      grid.appendChild(btn);
    });
  }

  function renderUI() {
    document.getElementById("homeFloorValue").textContent = floorLabel(state.currentFloor);
    document.getElementById("homeDirValue").textContent =
      state.direction === "up" ? t("dirUp") : state.direction === "down" ? t("dirDown") : t("dirIdle");
    document.getElementById("homeStateValue").textContent = state.isMoving ? t("stateMoving") : t("stateStopped");

    const doorKeyMap = { closed: "doorClosed", open: "doorOpen", opening: "doorOpening", closing: "doorClosing" };
    document.getElementById("homeDoorValue").textContent = t(doorKeyMap[state.doorStatus] || "doorClosed");

    const w = LoadSensorService.detectedWeightKg;
    const pax = LoadSensorService.passengerCount;
    const overWeight = w > MAX_WEIGHT_KG;
    const overPax = pax > MAX_PASSENGERS;

    // Header availability pill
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

    // Capacity Monitoring
    const remW = Math.max(0, MAX_WEIGHT_KG - w);
    document.getElementById("detectedWeightValue").textContent = `${w} / ${MAX_WEIGHT_KG} kg`;
    document.getElementById("passengerCountValue").textContent = `${pax} / ${MAX_PASSENGERS}`;
    document.getElementById("remainingCapValue").textContent = `${remW} kg`;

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
      capBadge.textContent = "OVERLOADED • Sim.";
      warnBox.textContent = t("warnOverload");
      warnBox.classList.remove("hidden");
    } else if (overPax) {
      bar.classList.add("over");
      capBadge.classList.add("over");
      capBadge.textContent = "LIMIT EXCEEDED • Sim.";
      warnBox.textContent = t("warnPaxLimit");
      warnBox.classList.remove("hidden");
    } else if (pax === MAX_PASSENGERS) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = "Max Pax • Sim.";
      warnBox.textContent = t("msgPaxMax");
      warnBox.classList.remove("hidden");
    } else if (w === MAX_WEIGHT_KG) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = `${t("msgWeightMax")} • Sim.`;
    } else if (w >= 550) {
      bar.classList.add("warn");
      capBadge.classList.add("warn");
      capBadge.textContent = `${t("msgNearMax")} • Sim.`;
    } else {
      capBadge.textContent = "Normal • Sim.";
    }

    // Floor selection & active queue highlights
    const queued = new Set(state.requests.map((r) => r.floor));
    document.querySelectorAll(".floor-tile").forEach((tile) => {
      const f = Number(tile.dataset.floor);
      const isCur = f === state.currentFloor;
      const isQ = !isCur && queued.has(f);
      tile.classList.toggle("current", isCur);
      tile.classList.toggle("queued", isQ);
      tile.querySelector(".tile-sub").textContent = isCur ? "Here" : isQ ? "✓" : "";
    });

    // Dynamic ETA summary (shown only when requests exist or lift is unavailable)
    const etaBox = document.getElementById("etaSummaryBox");
    const etaInfo = calculateETAs();
    etaBox.classList.remove("unavail");
    if (state.maintenance && state.requests.length > 0) {
      etaBox.classList.remove("hidden");
      etaBox.classList.add("unavail");
      etaBox.textContent = t("msgUnavailable");
    } else if (state.requests.length > 0) {
      etaBox.classList.remove("hidden");
      etaBox.innerHTML = etaInfo.route
        .map((fl) => `<span>Floor ${floorLabel(fl)}: estimated arrival in ${etaInfo.floorEtas[fl]}s</span>`)
        .join("");
    } else {
      etaBox.classList.add("hidden");
    }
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

  // Events
  document.getElementById("openDoorBtn").addEventListener("click", requestOpenDoor);
  document.getElementById("closeDoorBtn").addEventListener("click", requestCloseDoor);
  document.getElementById("emergencyCallBtn").addEventListener("click", handleEmergencyCall);

  document.getElementById("openSettingsBtn").addEventListener("click", () => document.getElementById("settingsModal").classList.remove("hidden"));
  document.getElementById("closeSettingsBtn").addEventListener("click", () => document.getElementById("settingsModal").classList.add("hidden"));

  document.getElementById("langEnBtn").addEventListener("click", () => { state.lang = "en"; applyI18n(); updateTamilVoiceNotice(); });
  document.getElementById("langTaBtn").addEventListener("click", () => { state.lang = "ta"; applyI18n(); updateTamilVoiceNotice(); });
  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  document.getElementById("motionToggle").addEventListener("change", (e) => app.classList.toggle("reduced-motion", e.target.checked));
  document.getElementById("speechToggle").addEventListener("change", (e) => {
    state.spokenFeedback = e.target.checked;
    if (!state.spokenFeedback) SpeechManager.cancelAll();
  });
  document.getElementById("maintToggle").addEventListener("change", (e) => {
    state.maintenance = e.target.checked;
    if (state.maintenance) {
      clearInterval(state.movingTimer);
      state.movingTimer = null;
      state.isMoving = false;
      showBanner(t("msgUnavailable"), true);
      SpeechManager.enqueue(t("unavailVoice"), PRIORITY.STATUS);
    }
    else clearBanner();
    renderUI();
  });

  document.querySelectorAll(".sim-add-btn").forEach((b) => b.addEventListener("click", () => LoadSensorService.addPerson(Number(b.dataset.kg))));
  document.getElementById("simRemoveBtn").addEventListener("click", () => LoadSensorService.removePerson(75));
  document.getElementById("simResetBtn").addEventListener("click", () => LoadSensorService.setReading(0, 0));

  window.__smartLiftDebug = { state, LoadSensorService, submitUserRequest, calculateETAs, computePlannedRoute, renderUI };

  buildFloors();
  applyI18n();
})();
