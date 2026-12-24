(() => {
  const floorLabel = (f) => (f === 0 ? "G" : String(f));

  const I18N = {
    en: {
      appTitle: "Smart Lift",
      appSubtitle: "Tower A • Floors G–8",
      sosShort: "SOS",
      currentFloor: "Current Floor",
      statusIdle: "Idle",
      statusUp: "Moving Up",
      statusDown: "Moving Down",
      statusDoorOpen: "Door Open",
      statusMaint: "Maintenance",
      doors: "Doors",
      doorClosed: "Closed",
      doorOpen: "Open",
      selectFloorTitle: "Select Floor",
      clearQueue: "Clear Queue",
      callUp: "Move Up",
      callDown: "Move Down",
      openDoor: "Open Door",
      closeDoor: "Close Door",
      statusTitle: "Live Shaft",
      shaftHint: "Tap floor or drag car",
      direction: "Status",
      eta: "ETA",
      back: "Back",
      emgTitle: "Emergency SOS",
      emgSub: "Press and hold for 1.5 seconds to connect to Building Control.",
      holdSos: "Hold SOS",
      emgConnected: "Control Room Connected",
      endCall: "End Simulated Call",
      settingsTitle: "Settings",
      language: "Language",
      spokenFeedback: "Voice Announcements",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast",
      reducedMotion: "Reduced Motion",
      maintenanceMode: "Maintenance Mode",
      voiceCommands: "Voice Commands & Tap Fallback",
      quickGuide: "First-Time Quick Guide",
      navControl: "Control",
      navShaft: "Live Shaft",
      navSettings: "Settings",
      voiceTitle: "Voice Commands",
      voiceHint: "Tap Mic to speak, or choose a quick command:",
      startListening: "Start Listening",
      guide1: "Tap any floor button (G–8) on the Control screen to travel immediately.",
      guide2: "Voice announcements and arrival banners confirm every stop automatically.",
      guide3: "Safety Lock: The lift never moves while doors are open.",
      guide4: "Use Live Shaft to drag the lift car, or Settings for Tamil and Accessibility modes.",
      gotIt: "Get Started",
      msgDoorLock: "Doors are open. Close doors before moving.",
      msgMaintLock: "Maintenance mode active. Lift dispatch disabled.",
      msgDoorsOpened: "Doors opened.",
      msgDoorsClosed: "Doors closed.",
      msgMaintOn: "Maintenance mode enabled.",
      msgMaintOff: "Maintenance mode disabled.",
      arrivedText: (f) => (f === 0 ? "Lift has arrived at Ground Floor." : `Lift has arrived at Floor ${f}.`),
      goingText: (f) => (f === 0 ? "Going to Ground Floor." : `Going to Floor ${f}.`),
      alreadyHereText: (f) => (f === 0 ? "Lift is already at Ground Floor." : `Lift is already at Floor ${f}.`)
    },
    ta: {
      appTitle: "ஸ்மார்ட் லிஃப்ட்",
      appSubtitle: "டவர் A • தளங்கள் G–8",
      sosShort: "SOS",
      currentFloor: "தற்போதைய தளம்",
      statusIdle: "நிறுத்தம்",
      statusUp: "மேலே செல்கிறது",
      statusDown: "கீழே செல்கிறது",
      statusDoorOpen: "கதவு திறந்துள்ளது",
      statusMaint: "பராமரிப்பு",
      doors: "கதவுகள்",
      doorClosed: "மூடியது",
      doorOpen: "திறந்தது",
      selectFloorTitle: "தளத்தைத் தேர்ந்தெடு",
      clearQueue: "வரிசையை அழி",
      callUp: "மேலே",
      callDown: "கீழே",
      openDoor: "கதவு திற",
      closeDoor: "கதவு மூடு",
      statusTitle: "லிஃப்ட் நிலை",
      shaftHint: "தளத்தைத் தட்டு / இழு",
      direction: "நிலை",
      eta: "நேரம்",
      back: "பின்",
      emgTitle: "அவசர SOS",
      emgSub: "கட்டுப்பாட்டு அறையுடன் இணைய 1.5 வினாடி அழுத்திப் பிடிக்கவும்.",
      holdSos: "SOS அழுத்து",
      emgConnected: "கட்டுப்பாட்டு அறை இணைக்கப்பட்டது",
      endCall: "அழைப்பை முடிக்கவும்",
      settingsTitle: "அமைப்புகள்",
      language: "மொழி",
      spokenFeedback: "குரல் அறிவிப்புகள்",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      maintenanceMode: "பராமரிப்பு முறை",
      voiceCommands: "குரல் கட்டளைகள்",
      quickGuide: "விரைவு வழிகாட்டி",
      navControl: "கட்டுப்பாடு",
      navShaft: "லிஃப்ட்",
      navSettings: "அமைப்புகள்",
      voiceTitle: "குரல் கட்டளைகள்",
      voiceHint: "மைக் தட்டவும் அல்லது கட்டளையைத் தேர்ந்தெடுக்கவும்:",
      startListening: "கேட்கத் தொடங்கு",
      guide1: "கட்டுப்பாடு திரையில் G–8 தளங்களில் ஒன்றைத் தட்டவும்.",
      guide2: "ஒவ்வொரு நிறுத்தத்திலும் குரல் மற்றும் திரை அறிவிப்பு வரும்.",
      guide3: "பாதுகாப்பு: கதவு திறந்திருக்கும் போது லிஃப்ட் நகராது.",
      guide4: "தமிழ் மற்றும் அணுகல்தன்மைக்கு அமைப்புகளுக்குச் செல்லவும்.",
      gotIt: "தொடங்கு",
      msgDoorLock: "கதவு திறந்துள்ளது. நகர்வதற்கு முன் மூடவும்.",
      msgMaintLock: "பராமரிப்பு முறை இயக்கத்தில் உள்ளது.",
      msgDoorsOpened: "கதவுகள் திறந்தன.",
      msgDoorsClosed: "கதவுகள் மூடின.",
      msgMaintOn: "பராமரிப்பு முறை இயக்கப்பட்டது.",
      msgMaintOff: "பராமரிப்பு முறை நிறுத்தப்பட்டது.",
      arrivedText: (f) => (f === 0 ? "லிஃப்ட் தரை தளத்திற்கு வந்துவிட்டது." : `லிஃப்ட் தளம் ${f}-க்கு வந்துவிட்டது.`),
      goingText: (f) => (f === 0 ? "தரை தளத்திற்குச் செல்கிறது." : `தளம் ${f}-க்குச் செல்கிறது.`),
      alreadyHereText: (f) => (f === 0 ? "லிஃப்ட் ஏற்கனவே தரை தளத்தில் உள்ளது." : `லிஃப்ட் ஏற்கனவே தளம் ${f}-ல் உள்ளது.`)
    }
  };

  const state = {
    lang: "en",
    activeView: "Control",
    currentFloor: 0,
    targetFloor: null,
    direction: "idle",
    doorsOpen: false,
    maintenance: false,
    queue: [],
    movingTimer: null,
    arrivalTimer: null,
    spokenFeedback: true,
    lastSpokenText: "",
    lastSpokenAt: 0,
    emgInterval: null,
    emgSeconds: 0
  };

  // Expose speech history for automated verification
  window.__smartLiftSpeechLog = [];

  const app = document.getElementById("app");
  const alertBanner = document.getElementById("alertBanner");
  const alertText = document.getElementById("alertText");
  const arrivalToast = document.getElementById("arrivalToast");
  const arrivalToastText = document.getElementById("arrivalToastText");
  const homeFloorValue = document.getElementById("homeFloorValue");
  const homeStatusPill = document.getElementById("homeStatusPill");
  const homeStatusText = document.getElementById("homeStatusText");
  const homeDoorBadge = document.getElementById("homeDoorBadge");
  const floorGrid = document.getElementById("floorGrid");
  const floorTracks = document.getElementById("floorTracks");
  const buildingShaft = document.getElementById("buildingShaft");
  const liftCar = document.getElementById("liftCar");
  const carFloorBadge = document.getElementById("carFloorBadge");
  const emergencyBtn = document.getElementById("emergencyBtn");
  const emergencyRing = document.getElementById("emergencyRing");

  const t = (k) => I18N[state.lang][k] || k;

  function speak(text) {
    if (!state.spokenFeedback || !text) return;
    const now = Date.now();
    // Prevent duplicate/overlapping announcements within 600ms
    if (text === state.lastSpokenText && now - state.lastSpokenAt < 600) return;
    state.lastSpokenText = text;
    state.lastSpokenAt = now;
    window.__smartLiftSpeechLog.push({ text, lang: state.lang, ts: now });

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = state.lang === "ta" ? "ta-IN" : "en-US";
      u.rate = 0.98;
      window.speechSynthesis.speak(u);
    }
  }

  function showArrival(floorNum) {
    const msg = I18N[state.lang].arrivedText(floorNum);
    arrivalToastText.textContent = msg;
    arrivalToast.classList.remove("hidden");
    clearTimeout(state.arrivalTimer);
    // Keep arrival message visible for 3.5 seconds (comfortably > 2s)
    state.arrivalTimer = setTimeout(() => {
      arrivalToast.classList.add("hidden");
    }, 3500);
    speak(msg);
  }

  function showAlert(msg, isDanger = false, shouldSpeak = true) {
    alertText.textContent = msg;
    alertBanner.classList.remove("hidden", "danger");
    if (isDanger) alertBanner.classList.add("danger");
    if (shouldSpeak) speak(msg);
  }

  function clearAlert() {
    if (!state.doorsOpen && !state.maintenance) {
      alertBanner.classList.add("hidden");
    }
  }

  function switchView(name) {
    state.activeView = name;
    ["Control", "Status", "Emergency", "Settings"].forEach((v) => {
      const el = document.getElementById(`view${v}`);
      el.classList.toggle("hidden", v !== name);
      el.classList.toggle("active", v === name);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const match = tab.dataset.view === name;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });
  }

  function buildFloorsAndShaft() {
    floorGrid.innerHTML = "";
    const order = [6, 7, 8, 3, 4, 5, 0, 1, 2];
    order.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "floor-tile";
      btn.dataset.floor = String(f);
      btn.setAttribute("aria-label", f === 0 ? "Ground Floor" : `Floor ${f}`);
      btn.innerHTML = `<span>${floorLabel(f)}</span><span class="tile-sub"></span>`;
      btn.addEventListener("click", () => requestFloor(f));
      floorGrid.appendChild(btn);
    });

    floorTracks.innerHTML = "";
    for (let f = 8; f >= 0; f--) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "floor-row";
      row.dataset.floor = String(f);
      row.innerHTML = `<span>${floorLabel(f)}</span><span class="row-mark"></span>`;
      row.addEventListener("click", () => requestFloor(f));
      floorTracks.appendChild(row);
    }
  }

  function renderUI() {
    const fl = floorLabel(state.currentFloor);
    homeFloorValue.textContent = fl;
    carFloorBadge.textContent = fl;

    const pct = (state.currentFloor / 9) * 100;
    liftCar.style.bottom = `calc(${pct}% + 3px)`;
    liftCar.classList.toggle("doors-open", state.doorsOpen);
    buildingShaft.setAttribute("aria-valuenow", String(state.currentFloor));

    homeStatusPill.classList.remove("moving", "open", "maint");
    let statusKey = "statusIdle";
    if (state.maintenance) {
      statusKey = "statusMaint";
      homeStatusPill.classList.add("maint");
    } else if (state.doorsOpen) {
      statusKey = "statusDoorOpen";
      homeStatusPill.classList.add("open");
    } else if (state.direction === "up") {
      statusKey = "statusUp";
      homeStatusPill.classList.add("moving");
    } else if (state.direction === "down") {
      statusKey = "statusDown";
      homeStatusPill.classList.add("moving");
    }

    const etaStr =
      state.targetFloor !== null && state.targetFloor !== state.currentFloor
        ? `${(Math.abs(state.targetFloor - state.currentFloor) * 1.1).toFixed(1)}s`
        : "—";

    homeStatusText.textContent =
      state.direction !== "idle" && state.targetFloor !== null
        ? `${t(statusKey)} → ${floorLabel(state.targetFloor)}`
        : t(statusKey);

    homeDoorBadge.textContent = state.doorsOpen ? t("doorOpen") : t("doorClosed");
    document.getElementById("dialUpChevron").classList.toggle("active", state.direction === "up");
    document.getElementById("dialDownChevron").classList.toggle("active", state.direction === "down");

    document.getElementById("statusDirValue").textContent = t(statusKey);
    document.getElementById("statusDoorValue").textContent = state.doorsOpen ? t("doorOpen") : t("doorClosed");
    document.getElementById("statusEtaValue").textContent = etaStr;

    document.querySelectorAll(".floor-tile").forEach((tile) => {
      const f = Number(tile.dataset.floor);
      const isCurrent = f === state.currentFloor;
      const isQueued = !isCurrent && state.queue.includes(f);
      tile.classList.toggle("current", isCurrent);
      tile.classList.toggle("queued", isQueued);
      tile.querySelector(".tile-sub").textContent =
        isCurrent ? "Here" : isQueued ? "Queued" : "";
    });

    document.querySelectorAll(".floor-row").forEach((row) => {
      const f = Number(row.dataset.floor);
      row.classList.toggle("queued", state.queue.includes(f));
      row.querySelector(".row-mark").textContent =
        f === state.currentFloor ? "●" : state.queue.includes(f) ? "⏱" : "";
    });

    document.getElementById("clearQueueBtn").classList.toggle("hidden", state.queue.length === 0);
    document.getElementById("homeUpBtn").disabled = state.maintenance;
    document.getElementById("homeDownBtn").disabled = state.maintenance;
  }

  function requestFloor(f) {
    if (state.maintenance) {
      showAlert(t("msgMaintLock"), true);
      return;
    }
    if (state.doorsOpen) {
      if (!state.queue.includes(f) && f !== state.currentFloor) state.queue.push(f);
      showAlert(t("msgDoorLock"), true);
      renderUI();
      return;
    }
    if (f === state.currentFloor && state.direction === "idle") {
      showArrival(f);
      return;
    }
    if (!state.queue.includes(f)) {
      state.queue.push(f);
      if (state.queue.length === 1 && !state.movingTimer) {
        speak(I18N[state.lang].goingText(f));
      }
    }
    renderUI();
    processQueue();
  }

  function processQueue() {
    if (state.maintenance || state.doorsOpen || state.movingTimer) return;
    if (state.queue.length === 0) {
      state.direction = "idle";
      state.targetFloor = null;
      clearAlert();
      renderUI();
      return;
    }
    state.targetFloor = state.queue[0];
    if (state.targetFloor === state.currentFloor) {
      state.queue.shift();
      processQueue();
      return;
    }
    state.direction = state.targetFloor > state.currentFloor ? "up" : "down";
    renderUI();

    const stepMs = app.classList.contains("reduced-motion") ? 180 : 750;
    state.movingTimer = setInterval(() => {
      if (state.doorsOpen || state.maintenance) {
        clearInterval(state.movingTimer);
        state.movingTimer = null;
        state.direction = "idle";
        renderUI();
        return;
      }
      if (state.currentFloor < state.targetFloor) state.currentFloor += 1;
      else if (state.currentFloor > state.targetFloor) state.currentFloor -= 1;

      if (state.currentFloor === state.targetFloor) {
        const arrivedFloor = state.currentFloor;
        clearInterval(state.movingTimer);
        state.movingTimer = null;
        state.queue.shift();
        state.direction = "idle";
        state.targetFloor = null;
        renderUI();
        showArrival(arrivedFloor);
        if (state.queue.length > 0) {
          setTimeout(() => processQueue(), 700);
        }
      } else {
        renderUI();
      }
    }, stepMs);
  }

  function openDoors() {
    if (state.movingTimer) {
      clearInterval(state.movingTimer);
      state.movingTimer = null;
      state.direction = "idle";
    }
    state.doorsOpen = true;
    showAlert(t("msgDoorsOpened"), false, true);
    renderUI();
  }

  function closeDoors() {
    state.doorsOpen = false;
    clearAlert();
    speak(t("msgDoorsClosed"));
    renderUI();
    processQueue();
  }

  function setupDrag() {
    let dragging = false;
    const pointerToFloor = (y) => {
      const rect = buildingShaft.getBoundingClientRect();
      const rel = Math.max(0, Math.min(rect.height, rect.bottom - y));
      return Math.max(0, Math.min(8, Math.round((rel / rect.height) * 8)));
    };
    liftCar.addEventListener("pointerdown", (e) => {
      if (state.maintenance) return showAlert(t("msgMaintLock"), true);
      if (state.doorsOpen) return showAlert(t("msgDoorLock"), true);
      dragging = true;
      liftCar.classList.add("dragging");
      liftCar.setPointerCapture(e.pointerId);
    });
    liftCar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = buildingShaft.getBoundingClientRect();
      const rel = Math.max(0, Math.min(rect.height - 38, rect.bottom - e.clientY - 19));
      liftCar.style.bottom = `${rel}px`;
    });
    liftCar.addEventListener("pointerup", (e) => {
      if (!dragging) return;
      dragging = false;
      liftCar.classList.remove("dragging");
      const target = pointerToFloor(e.clientY);
      renderUI();
      requestFloor(target);
    });
  }

  function setupEmergencyHold() {
    let raf = null;
    let start = 0;
    const HOLD_MS = 1500;
    const CIRC = 339.29;
    const reset = () => {
      cancelAnimationFrame(raf);
      raf = null;
      emergencyRing.style.strokeDashoffset = String(CIRC);
    };
    const tick = () => {
      const p = Math.min(1, (performance.now() - start) / HOLD_MS);
      emergencyRing.style.strokeDashoffset = String(CIRC * (1 - p));
      if (p >= 1) {
        reset();
        triggerEmergency();
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    const begin = (e) => {
      e.preventDefault();
      start = performance.now();
      raf = requestAnimationFrame(tick);
    };
    emergencyBtn.addEventListener("pointerdown", begin);
    emergencyBtn.addEventListener("pointerup", reset);
    emergencyBtn.addEventListener("pointerleave", reset);
    emergencyBtn.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !raf) begin(e);
    });
    emergencyBtn.addEventListener("keyup", reset);
  }

  function triggerEmergency() {
    switchView("Emergency");
    document.getElementById("emgFloor").textContent = floorLabel(state.currentFloor);
    document.getElementById("emgActiveBox").classList.remove("hidden");
    state.emgSeconds = 0;
    document.getElementById("emgTimer").textContent = "00:00";
    speak(t("emgConnected"));
    clearInterval(state.emgInterval);
    state.emgInterval = setInterval(() => {
      state.emgSeconds += 1;
      const m = String(Math.floor(state.emgSeconds / 60)).padStart(2, "0");
      const s = String(state.emgSeconds % 60).padStart(2, "0");
      document.getElementById("emgTimer").textContent = `${m}:${s}`;
    }, 1000);
  }

  function runCommand(raw) {
    const cmd = raw.toLowerCase().trim();
    if (cmd.includes("open")) openDoors();
    else if (cmd.includes("close")) closeDoors();
    else if (cmd.includes("emergency") || cmd.includes("sos")) triggerEmergency();
    else if (cmd.includes("ground") || cmd.includes("floor 0")) requestFloor(0);
    else {
      const m = cmd.match(/\b([0-8])\b/);
      if (m) requestFloor(Number(m[1]));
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
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.getElementById("topSosBtn").addEventListener("click", () => switchView("Emergency"));
  document.getElementById("emgBackBtn").addEventListener("click", () => switchView("Control"));
  document.getElementById("homeUpBtn").addEventListener("click", () => requestFloor(Math.min(8, state.currentFloor + 1)));
  document.getElementById("homeDownBtn").addEventListener("click", () => requestFloor(Math.max(0, state.currentFloor - 1)));
  document.getElementById("openDoorBtn").addEventListener("click", openDoors);
  document.getElementById("closeDoorBtn").addEventListener("click", closeDoors);
  document.getElementById("clearQueueBtn").addEventListener("click", () => {
    state.queue = [];
    renderUI();
  });
  document.getElementById("endEmergencyBtn").addEventListener("click", () => {
    clearInterval(state.emgInterval);
    document.getElementById("emgActiveBox").classList.add("hidden");
  });

  document.getElementById("langEnBtn").addEventListener("click", () => { state.lang = "en"; applyI18n(); });
  document.getElementById("langTaBtn").addEventListener("click", () => { state.lang = "ta"; applyI18n(); });

  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  document.getElementById("motionToggle").addEventListener("change", (e) => app.classList.toggle("reduced-motion", e.target.checked));
  document.getElementById("speechToggle").addEventListener("change", (e) => {
    state.spokenFeedback = e.target.checked;
    if (state.spokenFeedback) speak("Voice announcements enabled.");
  });
  document.getElementById("maintToggle").addEventListener("change", (e) => {
    state.maintenance = e.target.checked;
    if (state.maintenance) {
      clearInterval(state.movingTimer);
      state.movingTimer = null;
      state.direction = "idle";
      showAlert(t("msgMaintOn"), true);
    } else {
      clearAlert();
      speak(t("msgMaintOff"));
    }
    renderUI();
  });

  document.getElementById("openVoiceBtn").addEventListener("click", () => document.getElementById("voiceModal").classList.remove("hidden"));
  document.getElementById("openGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.remove("hidden"));
  document.getElementById("dismissGuideBtn").addEventListener("click", () => {
    localStorage.setItem("smart_lift_guide_seen", "1");
    document.getElementById("guideModal").classList.add("hidden");
  });
  document.querySelectorAll(".close-sheet").forEach((b) => {
    b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden"));
  });

  document.getElementById("startMicBtn").addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusText = document.getElementById("voiceStatusText");
    if (!SpeechRec) {
      statusText.textContent = "Mic speech recognition not supported. Use quick commands below.";
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.lang === "ta" ? "ta-IN" : "en-US";
    rec.onresult = (ev) => {
      runCommand(ev.results[0][0].transcript);
      document.getElementById("voiceModal").classList.add("hidden");
    };
    rec.start();
  });

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      document.getElementById("voiceModal").classList.add("hidden");
    });
  });

  buildFloorsAndShaft();
  setupDrag();
  setupEmergencyHold();
  applyI18n();

  if (!localStorage.getItem("smart_lift_guide_seen")) {
    document.getElementById("guideModal").classList.remove("hidden");
  }
})();
