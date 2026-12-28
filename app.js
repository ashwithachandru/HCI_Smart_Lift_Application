(() => {
  const floorLabel = (f) => (f === 0 ? "G" : String(f));

  const I18N = {
    en: {
      appTitle: "Smart Lift",
      appSubtitle: "Accessible Spatial Console",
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
      selectFloorTitle: "Destinations",
      clearQueue: "Clear",
      callUp: "Up",
      callDown: "Down",
      openDoor: "Open",
      closeDoor: "Close",
      voiceAssistBtn: "Voice Commands & Tap Assist",
      statusTitle: "Live Lift View",
      shaftHint: "Tap floor or drag cab",
      direction: "Status",
      eta: "ETA",
      back: "Back",
      emgTitle: "Emergency SOS",
      emgSub: "Press and hold for 1.5 seconds to connect to Building Control.",
      holdSos: "Hold SOS",
      emgConnected: "Control Room Connected",
      endCall: "End Simulated Call",
      settingsTitle: "Accessibility & Settings",
      language: "Language",
      spokenFeedback: "Voice Announcements",
      speechSpeed: "Speech Speed",
      speedSlow: "Slow",
      speedNormal: "Normal",
      speedFast: "Comfortable",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast Mode",
      reducedMotion: "Reduced Motion",
      maintenanceMode: "Maintenance Mode",
      voiceCommands: "Voice Commands & Tap Alternatives",
      quickGuide: "First-Time Quick Guide",
      navControl: "Console",
      navShaft: "Live Lift",
      navSettings: "Settings",
      voiceTitle: "Voice & Tap Assist",
      voiceHint: "Tap Mic and speak, or use any tap alternative below:",
      startListening: "Start Listening",
      guide1: "Use the large floor buttons or the left building spine to select any floor (G–8).",
      guide2: "Slow, uninterrupted voice announcements confirm every selection, movement, and arrival.",
      guide3: "Safety Lock: The lift never moves while doors are open.",
      guide4: "Open Settings for Speech Speed, Tamil, Senior Mode, and High Contrast Mode.",
      gotIt: "Get Started",
      // Natural spoken & banner sentences
      appReady: "Smart Lift console ready. Current floor, ground floor.",
      msgDoorLock: "The doors are open. Please close the doors before moving.",
      msgMaintLock: "The lift is in maintenance mode.",
      msgDoorsOpened: "The doors are now open.",
      msgDoorsClosed: "The doors are now closed.",
      msgMaintOn: "Maintenance mode has been activated.",
      msgMaintOff: "Maintenance mode has been turned off.",
      msgEmgActive: "Emergency assistance has been activated. Control room connected.",
      msgEmgEnded: "Emergency call ended.",
      msgMovingUp: "The lift is moving up.",
      msgMovingDown: "The lift is moving down.",
      msgQueueCleared: "Pending floor selections cleared.",
      msgSpeedChanged: (label) => `Speech speed set to ${label}.`,
      tamilVoiceMissing: "Tamil speech voice (ta-IN) is unavailable on this browser/device. Tamil text remains on screen.",
      useEnglishSpeech: "Use English Voice Fallback",
      englishFallbackOn: "English voice fallback enabled for announcements.",
      langSwitched: "English language selected.",
      selectedText: (f) => (f === 0 ? "Ground floor has been selected." : `Floor ${f} has been selected.`),
      arrivedText: (f) => (f === 0 ? "The lift has arrived at the ground floor." : `The lift has arrived. Floor ${f}.`),
      currentFloorText: (f) => (f === 0 ? "Current floor is ground floor." : `Current floor is Floor ${f}.`)
    },
    ta: {
      appTitle: "ஸ்மார்ட் லிஃப்ட்",
      appSubtitle: "அணுகக்கூடிய லிஃப்ட் கட்டுப்பாடு",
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
      selectFloorTitle: "தளங்கள்",
      clearQueue: "அழி",
      callUp: "மேலே",
      callDown: "கீழே",
      openDoor: "திற",
      closeDoor: "மூடு",
      voiceAssistBtn: "குரல் கட்டளை & உதவி",
      statusTitle: "நேரடி லிஃப்ட்",
      shaftHint: "தளத்தைத் தட்டு / இழு",
      direction: "நிலை",
      eta: "நேரம்",
      back: "பின்",
      emgTitle: "அவசர SOS",
      emgSub: "கட்டுப்பாட்டு அறையுடன் இணைய 1.5 வினாடி அழுத்திப் பிடிக்கவும்.",
      holdSos: "SOS அழுத்து",
      emgConnected: "கட்டுப்பாட்டு அறை இணைக்கப்பட்டது",
      endCall: "அழைப்பை முடிக்கவும்",
      settingsTitle: "அணுகல்தன்மை & அமைப்புகள்",
      language: "மொழி",
      spokenFeedback: "குரல் அறிவிப்புகள்",
      speechSpeed: "பேச்சு வேகம்",
      speedSlow: "மெதுவாக",
      speedNormal: "சாதாரணம்",
      speedFast: "வசதியானது",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      maintenanceMode: "பராமரிப்பு முறை",
      voiceCommands: "குரல் கட்டளைகள்",
      quickGuide: "விரைவு வழிகாட்டி",
      navControl: "கட்டுப்பாடு",
      navShaft: "லிஃப்ட்",
      navSettings: "அமைப்புகள்",
      voiceTitle: "குரல் & தட்டு உதவி",
      voiceHint: "மைக் தட்டவும் அல்லது கீழே உள்ளதைத் தேர்ந்தெடுக்கவும்:",
      startListening: "கேட்கத் தொடங்கு",
      guide1: "G–8 தளங்களில் ஒன்றைத் தேர்ந்தெடுக்க பெரிய பொத்தான்களைத் தட்டவும்.",
      guide2: "ஒவ்வொரு நிறுத்தமும் தெளிவான குரலில் அறிவிக்கப்படும்.",
      guide3: "பாதுகாப்பு: கதவு திறந்திருக்கும் போது லிஃப்ட் நகராது.",
      guide4: "வேகம், தமிழ், உயர் மாறுபாடு ஆகியவற்றிற்கு அமைப்புகளுக்குச் செல்லவும்.",
      gotIt: "தொடங்கு",
      appReady: "ஸ்மார்ட் லிஃப்டிற்கு வரவேற்கிறோம்.",
      msgDoorLock: "கதவு திறந்துள்ளது. நகர்வதற்கு முன் கதவை மூடவும்.",
      msgMaintLock: "மின்தூக்கி பராமரிப்பு முறையில் உள்ளது.",
      msgDoorsOpened: "கதவுகள் திறக்கப்படுகின்றன.",
      msgDoorsClosed: "கதவுகள் மூடப்படுகின்றன.",
      msgMaintOn: "பராமரிப்பு முறை இயக்கப்பட்டது.",
      msgMaintOff: "பராமரிப்பு முறை நிறுத்தப்பட்டது.",
      msgEmgActive: "அவசரநிலை செயல்படுத்தப்பட்டது. உதவி அழைக்கப்படுகிறது.",
      msgEmgEnded: "அவசர அழைப்பு முடிந்தது.",
      msgMovingUp: "மின்தூக்கி மேலே நகர்கிறது.",
      msgMovingDown: "மின்தூக்கி கீழே நகர்கிறது.",
      msgQueueCleared: "வரிசையில் உள்ள தளங்கள் அழிக்கப்பட்டன.",
      msgSpeedChanged: (label) => `பேச்சு வேகம் ${label} என அமைக்கப்பட்டது.`,
      tamilVoiceMissing: "இந்த சாதனத்தில் தமிழ் குரல் (ta-IN) இல்லை. திரையில் தமிழ் உரை தொடரும்.",
      useEnglishSpeech: "ஆங்கிலக் குரலைப் பயன்படுத்து",
      englishFallbackOn: "அறிவிப்புகளுக்கு ஆங்கிலக் குரல் இயக்கப்பட்டது.",
      langSwitched: "தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது.",
      tamilFloorName: (f) => {
        const names = [
          "தரை தளம்",
          "முதலாவது தளம்",
          "இரண்டாவது தளம்",
          "மூன்றாவது தளம்",
          "நான்காவது தளம்",
          "ஐந்தாவது தளம்",
          "ஆறாவது தளம்",
          "ஏழாவது தளம்",
          "எட்டாவது தளம்"
        ];
        return names[f] || `தளம் ${f}`;
      },
      selectedText: (f) => `${I18N.ta.tamilFloorName(f)} தேர்ந்தெடுக்கப்பட்டது.`,
      arrivedText: (f) =>
        f === 0
          ? "நீங்கள் தேர்ந்தெடுத்த தரை தளத்தை அடைந்துவிட்டோம்."
          : `நீங்கள் தேர்ந்தெடுத்த ${I18N.ta.tamilFloorName(f)} தளத்தை அடைந்துவிட்டோம்.`,
      currentFloorText: (f) => `தற்போதைய தளம் ${I18N.ta.tamilFloorName(f)}.`
    }
  };

  // Priority constants: 1 = Emergency/Safety, 2 = Arrival, 3 = Selection, 4 = Status
  const PRIORITY = { EMERGENCY: 1, ARRIVAL: 2, SELECTION: 3, STATUS: 4 };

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
    speechRate: 0.78, // Slow ~0.78 by default
    englishFallbackForTamil: false,
    emgInterval: null,
    emgSeconds: 0
  };

  // Dedicated FIFO Priority Speech Manager (NEVER interrupts active speech on floor selection)
  const SpeechManager = (() => {
    const queue = [];
    let activeUtterance = null;
    let lastEnqueuedText = "";
    let lastEnqueuedAt = 0;
    let cachedVoices = [];

    window.__smartLiftSpeechLog = [];

    function syncVoices() {
      if ("speechSynthesis" in window && typeof window.speechSynthesis.getVoices === "function") {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      }
    }
    function refreshVoices() {
      syncVoices();
      if (state.lang === "ta" && typeof updateTamilVoiceUI === "function") {
        updateTamilVoiceUI();
      }
    }
    if ("speechSynthesis" in window) {
      syncVoices();
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      } else if ("onvoiceschanged" in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
      // Retry shortly after load in case voices populate asynchronously
      setTimeout(refreshVoices, 250);
    }

    function pickVoice(langCode) {
      syncVoices();
      if (langCode === "ta") {
        const taExact = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().replace("_", "-") === "ta-in");
        if (taExact) return taExact;
        return (
          cachedVoices.find(
            (v) =>
              (v.lang && v.lang.toLowerCase().startsWith("ta")) ||
              (v.name && v.name.toLowerCase().includes("tamil"))
          ) || null
        );
      }
      const enIn = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().replace("_", "-") === "en-in");
      if (enIn) return enIn;
      return cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) || null;
    }

    function hasTamilVoice() {
      return Boolean(pickVoice("ta"));
    }

    function processNext() {
      if (activeUtterance || !state.spokenFeedback || queue.length === 0) return;
      const item = queue.shift();

      let speakText = item.text;
      let targetLang = item.lang;
      let voice = pickVoice(targetLang);

      if (targetLang === "ta" && !voice) {
        if (state.englishFallbackForTamil && item.enFallback) {
          speakText = item.enFallback;
          targetLang = "en";
          voice = pickVoice("en");
        } else {
          // Do not silently pronounce Tamil text using an English voice
          window.__smartLiftSpeechLog.push({
            text: item.text,
            skippedReason: "no-tamil-voice",
            lang: "ta",
            rate: state.speechRate,
            startedAt: Date.now()
          });
          processNext();
          return;
        }
      }

      window.__smartLiftSpeechLog.push({
        text: speakText,
        priority: item.priority,
        lang: targetLang,
        voiceName: voice ? voice.name : null,
        voiceLang: voice ? voice.lang : null,
        rate: state.speechRate,
        startedAt: Date.now()
      });

      if (!("speechSynthesis" in window)) {
        processNext();
        return;
      }

      const u = new SpeechSynthesisUtterance(speakText);
      if (voice) u.voice = voice;
      u.lang = targetLang === "ta" ? (voice && voice.lang ? voice.lang : "ta-IN") : "en-IN";
      u.rate = state.speechRate;
      u.pitch = 1.0;
      u.volume = 1.0;

      activeUtterance = u;
      let watchdog = null;
      const done = () => {
        clearTimeout(watchdog);
        if (activeUtterance === u) {
          activeUtterance = null;
          processNext();
        }
      };
      u.onend = done;
      u.onerror = done;
      watchdog = setTimeout(done, Math.max(3500, speakText.length * 140));

      try {
        window.speechSynthesis.speak(u);
      } catch {
        clearTimeout(watchdog);
        activeUtterance = null;
        processNext();
      }
    }

    function enqueue(text, priority = PRIORITY.STATUS, enFallback = null) {
      if (!state.spokenFeedback || !text) return;
      const now = Date.now();
      if (text === lastEnqueuedText && now - lastEnqueuedAt < 700) return;
      lastEnqueuedText = text;
      lastEnqueuedAt = now;

      // Insert by priority while preserving FIFO order within same priority
      const entry = { text, priority, lang: state.lang, enFallback };
      let idx = queue.findIndex((q) => q.priority > priority);
      if (idx === -1) queue.push(entry);
      else queue.splice(idx, 0, entry);

      processNext();
    }

    function cancelAll() {
      queue.length = 0;
      activeUtterance = null;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }

    return {
      enqueue,
      cancelAll,
      pickVoice,
      hasTamilVoice,
      refreshVoices,
      isSpeaking: () => Boolean(activeUtterance),
      getQueueLength: () => queue.length
    };
  })();

  window.__smartLiftSpeechManager = SpeechManager;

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
  const spineTrack = document.getElementById("spineTrack");
  const spineCab = document.getElementById("spineCab");
  const floorTracks = document.getElementById("floorTracks");
  const buildingShaft = document.getElementById("buildingShaft");
  const liftCar = document.getElementById("liftCar");
  const carFloorBadge = document.getElementById("carFloorBadge");
  const emergencyBtn = document.getElementById("emergencyBtn");
  const emergencyRing = document.getElementById("emergencyRing");

  const t = (k) => I18N[state.lang][k] || k;

  function showArrival(floorNum) {
    const msg = I18N[state.lang].arrivedText(floorNum);
    const enMsg = I18N.en.arrivedText(floorNum);
    arrivalToastText.textContent = msg;
    arrivalToast.classList.remove("hidden");
    clearTimeout(state.arrivalTimer);
    state.arrivalTimer = setTimeout(() => {
      arrivalToast.classList.add("hidden");
    }, 3500);
    SpeechManager.enqueue(msg, PRIORITY.ARRIVAL, enMsg);
  }

  function showAlert(msg, isDanger = false, priority = PRIORITY.EMERGENCY, shouldSpeak = true) {
    alertText.textContent = msg;
    alertBanner.classList.remove("hidden", "danger");
    if (isDanger) alertBanner.classList.add("danger");
    if (shouldSpeak) SpeechManager.enqueue(msg, priority);
  }

  function updateTamilVoiceUI() {
    const notice = document.getElementById("tamilVoiceNotice");
    const banner = document.getElementById("alertBanner");
    if (!notice || !banner) return;
    const missing = state.lang === "ta" && !SpeechManager.hasTamilVoice() && !state.englishFallbackForTamil;
    notice.classList.toggle("hidden", !missing);
    if (missing) {
      showAlert(t("tamilVoiceMissing"), false, PRIORITY.STATUS, false);
    } else if (!state.doorsOpen && !state.maintenance) {
      banner.classList.add("hidden");
    }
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
      btn.setAttribute("aria-label", f === 0 ? "Go to Ground Floor" : `Go to Floor ${f}`);
      btn.innerHTML = `<span>${floorLabel(f)}</span><span class="tile-sub"></span>`;
      btn.addEventListener("click", () => requestFloor(f));
      floorGrid.appendChild(btn);
    });

    // Build spatial spine nodes (8 down to G)
    spineTrack.querySelectorAll(".spine-node").forEach((n) => n.remove());
    for (let f = 8; f >= 0; f--) {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "spine-node";
      node.dataset.floor = String(f);
      node.textContent = floorLabel(f);
      node.setAttribute("aria-label", f === 0 ? "Select Ground Floor" : `Select Floor ${f}`);
      node.addEventListener("click", () => requestFloor(f));
      spineTrack.appendChild(node);
    }

    floorTracks.innerHTML = "";
    for (let f = 8; f >= 0; f--) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "floor-row";
      row.dataset.floor = String(f);
      row.setAttribute("aria-label", f === 0 ? "Shaft Ground Floor" : `Shaft Floor ${f}`);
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
    spineCab.style.bottom = `calc(${pct}% + 1px)`;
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
      tile.querySelector(".tile-sub").textContent = isCurrent ? "Here" : isQueued ? "Queued" : "";
    });

    spineTrack.querySelectorAll(".spine-node").forEach((node) => {
      const f = Number(node.dataset.floor);
      node.classList.toggle("current", f === state.currentFloor);
      node.classList.toggle("queued", f !== state.currentFloor && state.queue.includes(f));
    });

    document.querySelectorAll(".floor-row").forEach((row) => {
      const f = Number(row.dataset.floor);
      row.classList.toggle("queued", f !== state.currentFloor && state.queue.includes(f));
      row.querySelector(".row-mark").textContent =
        f === state.currentFloor ? "●" : state.queue.includes(f) ? "⏱" : "";
    });

    document.getElementById("clearQueueBtn").classList.toggle("hidden", state.queue.length === 0);
    document.getElementById("homeUpBtn").disabled = state.maintenance;
    document.getElementById("homeDownBtn").disabled = state.maintenance;
  }

  function requestFloor(f) {
    if (state.maintenance) {
      showAlert(t("msgMaintLock"), true, PRIORITY.EMERGENCY);
      return;
    }
    if (state.doorsOpen) {
      if (!state.queue.includes(f) && f !== state.currentFloor) state.queue.push(f);
      showAlert(t("msgDoorLock"), true, PRIORITY.EMERGENCY);
      renderUI();
      return;
    }
    if (f === state.currentFloor && state.direction === "idle") {
      showArrival(f);
      return;
    }
    if (!state.queue.includes(f)) {
      state.queue.push(f);
      // Queue selection confirmation without interrupting any active utterance
      SpeechManager.enqueue(I18N[state.lang].selectedText(f), PRIORITY.SELECTION, I18N.en.selectedText(f));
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
    const newDir = state.targetFloor > state.currentFloor ? "up" : "down";
    if (state.direction !== newDir) {
      state.direction = newDir;
      SpeechManager.enqueue(
        newDir === "up" ? t("msgMovingUp") : t("msgMovingDown"),
        PRIORITY.STATUS,
        newDir === "up" ? I18N.en.msgMovingUp : I18N.en.msgMovingDown
      );
    }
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
    showAlert(t("msgDoorsOpened"), false, PRIORITY.STATUS);
    renderUI();
  }

  function closeDoors() {
    state.doorsOpen = false;
    clearAlert();
    SpeechManager.enqueue(t("msgDoorsClosed"), PRIORITY.STATUS);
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
      if (state.maintenance) return showAlert(t("msgMaintLock"), true, PRIORITY.EMERGENCY);
      if (state.doorsOpen) return showAlert(t("msgDoorLock"), true, PRIORITY.EMERGENCY);
      dragging = true;
      liftCar.classList.add("dragging");
      liftCar.setPointerCapture(e.pointerId);
    });
    liftCar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = buildingShaft.getBoundingClientRect();
      const rel = Math.max(0, Math.min(rect.height - 36, rect.bottom - e.clientY - 18));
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
    buildingShaft.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") { e.preventDefault(); requestFloor(Math.min(8, state.currentFloor + 1)); }
      else if (e.key === "ArrowDown") { e.preventDefault(); requestFloor(Math.max(0, state.currentFloor - 1)); }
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
    // Explicit emergency override
    SpeechManager.cancelAll();
    SpeechManager.enqueue(t("msgEmgActive"), PRIORITY.EMERGENCY);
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
    else if (cmd.includes("current")) SpeechManager.enqueue(I18N[state.lang].currentFloorText(state.currentFloor), PRIORITY.STATUS);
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
    SpeechManager.enqueue(t("msgQueueCleared"), PRIORITY.STATUS);
    renderUI();
  });
  document.getElementById("endEmergencyBtn").addEventListener("click", () => {
    clearInterval(state.emgInterval);
    document.getElementById("emgActiveBox").classList.add("hidden");
    SpeechManager.enqueue(t("msgEmgEnded"), PRIORITY.STATUS);
  });

  document.getElementById("langEnBtn").addEventListener("click", () => {
    state.lang = "en";
    state.englishFallbackForTamil = false;
    applyI18n();
    updateTamilVoiceUI();
    SpeechManager.enqueue(I18N.en.langSwitched, PRIORITY.STATUS);
  });
  document.getElementById("langTaBtn").addEventListener("click", () => {
    state.lang = "ta";
    applyI18n();
    updateTamilVoiceUI();
    if (SpeechManager.hasTamilVoice()) {
      SpeechManager.enqueue(I18N.ta.langSwitched, PRIORITY.STATUS);
    }
  });
  document.getElementById("useEnglishFallbackBtn").addEventListener("click", () => {
    state.englishFallbackForTamil = true;
    updateTamilVoiceUI();
    SpeechManager.enqueue(I18N.en.englishFallbackOn, PRIORITY.STATUS, I18N.en.englishFallbackOn);
  });

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speechRate = Number(btn.dataset.rate);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
      SpeechManager.enqueue(I18N[state.lang].msgSpeedChanged(btn.textContent.trim()), PRIORITY.STATUS);
    });
  });

  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  document.getElementById("motionToggle").addEventListener("change", (e) => app.classList.toggle("reduced-motion", e.target.checked));
  document.getElementById("speechToggle").addEventListener("change", (e) => {
    state.spokenFeedback = e.target.checked;
    if (!state.spokenFeedback) {
      // Explicit user action: stop active speech and clear pending announcements
      SpeechManager.cancelAll();
    } else {
      SpeechManager.enqueue("Voice announcements enabled.", PRIORITY.STATUS);
    }
  });
  document.getElementById("maintToggle").addEventListener("change", (e) => {
    state.maintenance = e.target.checked;
    if (state.maintenance) {
      clearInterval(state.movingTimer);
      state.movingTimer = null;
      state.direction = "idle";
      showAlert(t("msgMaintOn"), true, PRIORITY.EMERGENCY);
    } else {
      clearAlert();
      SpeechManager.enqueue(t("msgMaintOff"), PRIORITY.STATUS);
    }
    renderUI();
  });

  const openVoice = () => document.getElementById("voiceModal").classList.remove("hidden");
  document.getElementById("openVoiceBtn").addEventListener("click", openVoice);
  document.getElementById("consoleVoiceBtn").addEventListener("click", openVoice);
  document.getElementById("openGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.remove("hidden"));
  document.getElementById("dismissGuideBtn").addEventListener("click", () => {
    localStorage.setItem("smart_lift_guide_seen", "1");
    document.getElementById("guideModal").classList.add("hidden");
    SpeechManager.enqueue(t("appReady"), PRIORITY.STATUS);
  });
  document.querySelectorAll(".close-sheet").forEach((b) => {
    b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden"));
  });

  document.getElementById("startMicBtn").addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusText = document.getElementById("voiceStatusText");
    if (!SpeechRec) {
      statusText.textContent = "Microphone speech recognition is unavailable. Use the tap alternatives below.";
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.lang === "ta" ? "ta-IN" : "en-US";
    rec.onresult = (ev) => {
      const heard = ev.results[0][0].transcript;
      runCommand(heard);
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
  } else {
    SpeechManager.enqueue(t("appReady"), PRIORITY.STATUS);
  }
})();
