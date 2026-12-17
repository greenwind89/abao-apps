// Main game controller for Magic Keys — Keyboard Adventure
(() => {
  const STORAGE_KEY = "magic_keys_progress_v1";

  const CHEER_MESSAGES = [
    "Yay! You got it! ✨",
    "Super star typing! 🌟",
    "Magic fingers! 🪄",
    "You are doing amazing! 💖",
    "Woohoo! Keep going! 🎉",
    "Awesome job! 🌈",
  ];

  const GENTLE_TRY_MESSAGES = [
    "Almost! Look at the glowing key below! 👇",
    "Oopsie! Try the bouncy glowing key! ✨",
    "Good try! Find the glowing letter! 🦄",
  ];

  const STUDIO_COLORS = [
    "#ff6fb5", "#8e6cff", "#ff9f43", "#26c485", "#38a9ff", "#ff6b6b", "#b66dff",
  ];

  const BALLOON_COLORS = [
    "linear-gradient(135deg, #ff7eb9, #ff549c)",
    "linear-gradient(135deg, #a78bfa, #7c3aed)",
    "linear-gradient(135deg, #60c5ff, #2596f3)",
    "linear-gradient(135deg, #5ee6b1, #19b37a)",
    "linear-gradient(135deg, #ffbd59, #ff8f2b)",
    "linear-gradient(135deg, #ff8c8c, #f25555)",
  ];

  // Persistent State
  const defaultProgress = {
    stars: {},
    bestBalloons: 0,
    pet: "🦄",
    petName: "Sparkle",
    lowercase: false,
    showHands: true,
    sound: true,
    voice: true,
    seenStickers: [],
  };

  let progress = loadProgress();
  let currentView = "map";

  // Active Lesson State
  let activeLevel = null;
  let itemIndex = 0;
  let charIndex = 0;
  let totalTyped = 0;
  let totalCorrect = 0;
  let streak = 0;
  let bestStreak = 0;
  let lessonLocked = false;

  // Balloon Mode State
  let balloonRunning = false;
  let balloonSet = "home";
  let balloonSpeed = "slow";
  let balloonScore = 0;
  let balloons = [];
  let balloonRaf = null;
  let lastBalloonFrame = 0;
  let balloonSpawnTimer = 0;
  let balloonIdCounter = 0;

  // Free Play Studio State
  let studioText = "";

  // DOM References
  const views = {
    map: document.getElementById("view-map"),
    play: document.getElementById("view-play"),
    balloon: document.getElementById("view-balloon"),
    studio: document.getElementById("view-studio"),
    stickers: document.getElementById("view-stickers"),
  };

  const els = {
    totalStars: document.getElementById("total-stars"),
    btnHome: document.getElementById("btn-home"),
    btnCase: document.getElementById("btn-case"),
    btnHands: document.getElementById("btn-hands"),
    btnVoice: document.getElementById("btn-voice"),
    btnSound: document.getElementById("btn-sound"),
    heroPetBtn: document.getElementById("hero-pet-btn"),
    petNameLabel: document.getElementById("pet-name-label"),
    petPicker: document.getElementById("pet-picker"),
    btnPlayNext: document.getElementById("btn-play-next"),
    btnOpenBalloon: document.getElementById("btn-open-balloon"),
    worldsContainer: document.getElementById("worlds-container"),

    // Play view
    btnBackMap: document.getElementById("btn-back-map"),
    playWorldBadge: document.getElementById("play-world-badge"),
    playLevelTitle: document.getElementById("play-level-title"),
    playProgressFill: document.getElementById("play-progress-fill"),
    playProgressText: document.getElementById("play-progress-text"),
    playPet: document.getElementById("play-pet"),
    petBubble: document.getElementById("pet-bubble"),
    streakCount: document.getElementById("streak-count"),
    wordIllustration: document.getElementById("word-illustration"),
    promptDisplay: document.getElementById("prompt-display"),
    hintKeyName: document.getElementById("hint-key-name"),
    hintFingerName: document.getElementById("hint-finger-name"),
    keyboardContainer: document.getElementById("keyboard-container"),
    handsContainer: document.getElementById("hands-container"),

    // Balloon view
    balloonSky: document.getElementById("balloon-sky"),
    balloonStartOverlay: document.getElementById("balloon-start-overlay"),
    balloonScore: document.getElementById("balloon-score"),
    btnBalloonToggle: document.getElementById("btn-balloon-toggle"),
    btnBalloonStartBig: document.getElementById("btn-balloon-start-big"),
    balloonKbMini: document.getElementById("balloon-keyboard-mini"),

    // Studio view
    studioOutput: document.getElementById("studio-output"),
    studioLastKey: document.getElementById("studio-last-key"),
    studioKeyboard: document.getElementById("studio-keyboard"),
    studioHands: document.getElementById("studio-hands"),
    btnStudioSpeak: document.getElementById("btn-studio-speak"),
    btnStudioClear: document.getElementById("btn-studio-clear"),

    // Stickers view
    stickersGrid: document.getElementById("stickers-grid"),
    stickerCountBadge: document.getElementById("sticker-count-badge"),

    // Celebration modal
    celModal: document.getElementById("celebration-modal"),
    celPet: document.getElementById("cel-pet"),
    celTitle: document.getElementById("cel-title"),
    celStars: document.getElementById("cel-stars"),
    celMessage: document.getElementById("cel-message"),
    celStickerUnlock: document.getElementById("cel-sticker-unlock"),
    celStickerIcon: document.getElementById("cel-sticker-icon"),
    celStickerName: document.getElementById("cel-sticker-name"),
    celAccuracy: document.getElementById("cel-accuracy"),
    celStreak: document.getElementById("cel-streak"),
    btnCelReplay: document.getElementById("btn-cel-replay"),
    btnCelNext: document.getElementById("btn-cel-next"),
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultProgress };
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress,
        ...parsed,
        stars: { ...(parsed.stars || {}) },
        seenStickers: Array.isArray(parsed.seenStickers) ? parsed.seenStickers : [],
      };
    } catch (_) {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function getTotalStars() {
    return Object.values(progress.stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
  }

  function formatDisplayChar(ch) {
    if (ch === " ") return "SPACE";
    if (progress.lowercase && /^[A-Z]$/.test(ch)) return ch.toLowerCase();
    return ch;
  }

  function getRecommendedLevelId() {
    const all = MagicLevels.getAllLevels();
    const firstIncomplete = all.find((l) => !(progress.stars[l.id] > 0));
    return firstIncomplete ? firstIncomplete.id : all[all.length - 1].id;
  }

  // ---------- TOP BAR & SETTINGS ----------
  function syncSettingsUI() {
    els.totalStars.textContent = String(getTotalStars());
    els.btnCase.textContent = progress.lowercase ? "abc" : "ABC";
    els.btnCase.classList.toggle("active", progress.lowercase);

    els.btnHands.classList.toggle("active", progress.showHands);
    els.handsContainer.classList.toggle("hidden", !progress.showHands);
    els.studioHands.classList.toggle("hidden", !progress.showHands);

    els.btnVoice.classList.toggle("active", progress.voice);
    els.btnVoice.textContent = progress.voice ? "🗣️" : "🤫";
    MagicSound.setVoice(progress.voice);

    els.btnSound.classList.toggle("active", progress.sound);
    els.btnSound.textContent = progress.sound ? "🔊" : "🔇";
    MagicSound.setSound(progress.sound);

    els.heroPetBtn.textContent = progress.pet;
    els.playPet.textContent = progress.pet;
    els.celPet.textContent = progress.pet;
    els.petNameLabel.textContent = progress.petName;

    els.petPicker.querySelectorAll(".pet-choice").forEach((b) => {
      b.classList.toggle("active", b.dataset.pet === progress.pet);
    });

    MagicKeyboard.updateCase(els.keyboardContainer, progress.lowercase);
    MagicKeyboard.updateCase(els.balloonKbMini, progress.lowercase);
    MagicKeyboard.updateCase(els.studioKeyboard, progress.lowercase);

    if (currentView === "play" && activeLevel) {
      renderCurrentPrompt();
    }
  }

  function switchView(name) {
    if (currentView === "balloon" && name !== "balloon") {
      stopBalloons();
    }
    currentView = name;
    Object.keys(views).forEach((k) => {
      views[k].classList.toggle("active", k === name);
    });
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      const target = tab.dataset.view;
      tab.classList.toggle("active", target === name || (name === "play" && target === "map"));
    });

    if (name === "map") {
      renderWorldsMap();
    } else if (name === "stickers") {
      renderStickersBook();
    }
  }

  // ---------- ADVENTURE MAP ----------
  function renderWorldsMap() {
    const recommendedId = getRecommendedLevelId();
    els.worldsContainer.innerHTML = "";

    MagicLevels.WORLDS.forEach((world) => {
      const section = document.createElement("section");
      section.className = "world-section";

      const head = document.createElement("div");
      head.className = "world-head";
      head.innerHTML = `
        <div class="world-title-row">
          <div class="world-icon">${world.icon}</div>
          <div>
            <h2>${world.name}</h2>
            <div class="world-desc">${world.desc}</div>
          </div>
        </div>
        <span class="world-keys-tag">${world.keysTag}</span>
      `;
      section.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "levels-grid";

      world.levels.forEach((lvl) => {
        const earned = progress.stars[lvl.id] || 0;
        const card = document.createElement("button");
        card.type = "button";
        card.className = "level-card";
        if (earned > 0) card.classList.add("completed");
        if (lvl.id === recommendedId) card.classList.add("recommended");

        const starsHtml = [1, 2, 3]
          .map((n) => (n <= earned ? "⭐" : '<span class="dim">⭐</span>'))
          .join("");

        card.innerHTML = `
          <div class="level-top">
            <span class="level-num">Level ${lvl.num}</span>
            <span class="level-emoji">${lvl.emoji}</span>
          </div>
          <div class="level-name">${lvl.title}</div>
          <div class="level-keys-preview">${lvl.keysLabel}</div>
          <div class="level-stars">${starsHtml}</div>
        `;

        card.addEventListener("click", () => startLevel(lvl.id));
        grid.appendChild(card);
      });

      section.appendChild(grid);
      els.worldsContainer.appendChild(section);
    });
  }

  // ---------- TYPING LESSON ENGINE ----------
  function startLevel(levelId) {
    activeLevel = MagicLevels.findLevel(levelId);
    itemIndex = 0;
    charIndex = 0;
    totalTyped = 0;
    totalCorrect = 0;
    streak = 0;
    bestStreak = 0;
    lessonLocked = false;

    els.celModal.classList.add("hidden");
    els.playWorldBadge.textContent = `Level ${activeLevel.num}`;
    els.playLevelTitle.textContent = activeLevel.title;
    els.streakCount.textContent = "0";
    els.petBubble.textContent = activeLevel.tip;

    switchView("play");
    renderCurrentPrompt();
    announceCurrentItem();
  }

  function getCurrentItem() {
    return activeLevel.items[itemIndex];
  }

  function getExpectedChar() {
    const item = getCurrentItem();
    return item ? item.text[charIndex] : null;
  }

  function renderCurrentPrompt() {
    const item = getCurrentItem();
    if (!item) return;

    const totalItems = activeLevel.items.length;
    const pct = Math.round((itemIndex / totalItems) * 100);
    els.playProgressFill.style.width = `${pct}%`;
    els.playProgressText.textContent = `${itemIndex} / ${totalItems}`;

    if (item.emoji) {
      els.wordIllustration.textContent = item.emoji;
      els.wordIllustration.classList.remove("hidden");
    } else {
      els.wordIllustration.classList.add("hidden");
    }

    els.promptDisplay.innerHTML = "";
    for (let i = 0; i < item.text.length; i++) {
      const ch = item.text[i];
      const span = document.createElement("span");
      span.className = "prompt-char";
      if (ch === " ") span.classList.add("space-char");
      if (i < charIndex) span.classList.add("done");
      if (i === charIndex) span.classList.add("current");
      span.textContent = formatDisplayChar(ch);
      els.promptDisplay.appendChild(span);
    }

    const expected = getExpectedChar();
    MagicKeyboard.highlightTarget(els.keyboardContainer, expected);
    MagicKeyboard.highlightFinger(els.handsContainer, expected);

    const fingerBanner = document.getElementById("finger-hint-banner");
    if (expected) {
      const finger = MagicKeyboard.getFingerInfo(expected);
      const keyName = expected === " " ? "SPACE" : formatDisplayChar(expected);
      const fingerName = finger ? finger.name : "matching finger";
      fingerBanner.innerHTML = `Press <strong id="hint-key-name">${keyName}</strong> with your <strong id="hint-finger-name">${fingerName}</strong>!`;
    } else {
      fingerBanner.innerHTML = `Awesome! <strong>All done!</strong> ✨`;
    }
  }

  function announceCurrentItem() {
    const item = getCurrentItem();
    if (!item) return;
    if (item.speak) {
      MagicSound.speak(item.speak);
    }
  }

  function animatePet(className) {
    els.playPet.classList.remove("hop", "wiggle");
    void els.playPet.offsetWidth;
    els.playPet.classList.add(className);
  }

  function handleLessonKey(rawKey) {
    if (lessonLocked || !activeLevel) return;
    const expected = getExpectedChar();
    if (!expected) return;

    // Normalize single-character input
    const pressed = rawKey === " " ? " " : rawKey.toUpperCase();
    if (pressed.length !== 1) return;

    totalTyped += 1;

    if (pressed === expected.toUpperCase()) {
      totalCorrect += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      els.streakCount.textContent = String(streak);

      MagicKeyboard.flashKey(els.keyboardContainer, pressed, "correct");
      MagicSound.playCorrect(streak - 1);
      animatePet("hop");

      charIndex += 1;
      const item = getCurrentItem();

      if (charIndex >= item.text.length) {
        // Finished this word/letter group!
        lessonLocked = true;
        renderCurrentPrompt();
        const doneChars = els.promptDisplay.querySelectorAll(".prompt-char");
        doneChars.forEach((c) => {
          c.classList.remove("current");
          c.classList.add("done");
        });

        itemIndex += 1;
        charIndex = 0;

        const pct = Math.round((itemIndex / activeLevel.items.length) * 100);
        els.playProgressFill.style.width = `${pct}%`;
        els.playProgressText.textContent = `${itemIndex} / ${activeLevel.items.length}`;

        if (itemIndex >= activeLevel.items.length) {
          setTimeout(completeLevel, 320);
        } else {
          if (item.text.length > 1) {
            MagicSound.playWordDone();
          }
          els.petBubble.textContent = CHEER_MESSAGES[itemIndex % CHEER_MESSAGES.length];
          setTimeout(() => {
            lessonLocked = false;
            renderCurrentPrompt();
            announceCurrentItem();
          }, 320);
        }
      } else {
        renderCurrentPrompt();
      }
    } else {
      // Gentle encouraging feedback — never punitive
      streak = 0;
      els.streakCount.textContent = "0";
      MagicKeyboard.flashKey(els.keyboardContainer, pressed, "wrong");
      MagicSound.playWrong();
      animatePet("wiggle");

      const currentEl = els.promptDisplay.querySelector(".prompt-char.current");
      if (currentEl) {
        currentEl.classList.remove("wrong-shake");
        void currentEl.offsetWidth;
        currentEl.classList.add("wrong-shake");
      }
      els.petBubble.textContent = GENTLE_TRY_MESSAGES[totalTyped % GENTLE_TRY_MESSAGES.length];
    }
  }

  function completeLevel() {
    lessonLocked = true;
    const accuracy = totalTyped > 0 ? Math.round((totalCorrect / totalTyped) * 100) : 100;
    let earnedStars = 1;
    if (accuracy >= 92) earnedStars = 3;
    else if (accuracy >= 78) earnedStars = 2;

    const prevStars = progress.stars[activeLevel.id] || 0;
    if (earnedStars > prevStars) {
      progress.stars[activeLevel.id] = earnedStars;
    }

    // Check for newly unlocked stickers
    const totalStars = getTotalStars();
    let newlyUnlocked = null;
    MagicLevels.STICKERS.forEach((st) => {
      if (st.check(progress, totalStars) && !progress.seenStickers.includes(st.id)) {
        progress.seenStickers.push(st.id);
        if (!newlyUnlocked) newlyUnlocked = st;
      }
    });

    saveProgress();
    syncSettingsUI();

    MagicSound.playWinFanfare();
    MagicSound.speak(`Hooray! You finished ${activeLevel.title}!`);
    launchConfetti();

    els.celTitle.textContent = `Hooray! ${activeLevel.title} Done!`;
    els.celStars.textContent = "⭐".repeat(earnedStars) + "☆".repeat(3 - earnedStars);
    els.celMessage.textContent =
      earnedStars === 3
        ? `${progress.petName} is so proud! Three sparkling stars!`
        : earnedStars === 2
        ? `Wonderful job! ${progress.petName} loves your magic typing!`
        : `You finished the level! Play again anytime for more stars!`;
    els.celAccuracy.textContent = `${accuracy}%`;
    els.celStreak.textContent = String(bestStreak);

    if (newlyUnlocked) {
      els.celStickerIcon.textContent = newlyUnlocked.icon;
      els.celStickerName.textContent = newlyUnlocked.name;
      els.celStickerUnlock.classList.remove("hidden");
    } else {
      els.celStickerUnlock.classList.add("hidden");
    }

    const nextLvl = MagicLevels.getNextLevel(activeLevel.id);
    els.btnCelNext.textContent = nextLvl ? `Next: ${nextLvl.title} ➡` : "Back to Map 🗺️";
    els.celModal.classList.remove("hidden");
  }

  // ---------- BALLOON POP ARCADE ----------
  function getBalloonPool() {
    if (balloonSet === "home") return "ASDFGHJKL".split("");
    if (balloonSet === "numbers") return "123456789".split("");
    return "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  }

  function startBalloons() {
    balloonRunning = true;
    balloonScore = 0;
    balloons = [];
    els.balloonScore.textContent = "0";
    els.balloonStartOverlay.classList.add("hidden");
    els.btnBalloonToggle.textContent = "⏹ Stop";
    clearBalloonDOM();

    lastBalloonFrame = performance.now();
    balloonSpawnTimer = 0;
    spawnBalloon();
    balloonRaf = requestAnimationFrame(tickBalloons);
  }

  function stopBalloons() {
    balloonRunning = false;
    if (balloonRaf) cancelAnimationFrame(balloonRaf);
    balloonRaf = null;
    els.btnBalloonToggle.textContent = "▶ Start!";
    els.balloonStartOverlay.classList.remove("hidden");
    clearBalloonDOM();
    MagicKeyboard.highlightTarget(els.balloonKbMini, null);
  }

  function clearBalloonDOM() {
    els.balloonSky.querySelectorAll(".balloon-item, .balloon-pop-burst").forEach((n) => n.remove());
  }

  function spawnBalloon() {
    if (!balloonRunning) return;
    const pool = getBalloonPool();
    // Avoid duplicating letters already on screen if possible
    const activeLetters = new Set(balloons.map((b) => b.letter));
    const available = pool.filter((l) => !activeLetters.has(l));
    const pickFrom = available.length ? available : pool;
    const letter = pickFrom[Math.floor(Math.random() * pickFrom.length)];

    const skyWidth = els.balloonSky.clientWidth || 700;
    const x = 36 + Math.random() * Math.max(120, skyWidth - 130);
    const y = (els.balloonSky.clientHeight || 360) + 10;
    const baseSpeed = balloonSpeed === "slow" ? 36 : 62;
    const speed = baseSpeed + Math.random() * 14;
    const color = BALLOON_COLORS[balloonIdCounter % BALLOON_COLORS.length];

    const el = document.createElement("div");
    el.className = "balloon-item";
    el.style.background = color;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.textContent = formatDisplayChar(letter);

    const bObj = {
      id: ++balloonIdCounter,
      letter,
      x,
      y,
      speed,
      swayPhase: Math.random() * Math.PI * 2,
      el,
    };

    el.addEventListener("click", () => popBalloon(bObj));
    els.balloonSky.appendChild(el);
    balloons.push(bObj);
    highlightNextBalloonKey();
  }

  function highlightNextBalloonKey() {
    if (!balloons.length) {
      MagicKeyboard.highlightTarget(els.balloonKbMini, null);
      return;
    }
    // Highlight the highest (closest to escaping) balloon's key on the mini-keyboard as a friendly hint
    const highest = balloons.reduce((best, cur) => (cur.y < best.y ? cur : best), balloons[0]);
    MagicKeyboard.highlightTarget(els.balloonKbMini, highest.letter);
  }

  function popBalloon(bObj) {
    const idx = balloons.findIndex((b) => b.id === bObj.id);
    if (idx === -1) return;
    balloons.splice(idx, 1);

    const burst = document.createElement("div");
    burst.className = "balloon-pop-burst";
    burst.textContent = "💥✨";
    burst.style.left = `${bObj.x + 12}px`;
    burst.style.top = `${bObj.y + 10}px`;
    els.balloonSky.appendChild(burst);
    setTimeout(() => burst.remove(), 500);

    bObj.el.remove();
    balloonScore += 1;
    els.balloonScore.textContent = String(balloonScore);
    MagicSound.playPop();
    MagicKeyboard.flashKey(els.balloonKbMini, bObj.letter, "correct");

    if (balloonScore > (progress.bestBalloons || 0)) {
      progress.bestBalloons = balloonScore;
      saveProgress();
    }

    if (balloonScore % 10 === 0) {
      launchConfetti(35);
      MagicSound.speak(`Awesome! ${balloonScore} balloons popped!`);
    }

    highlightNextBalloonKey();
  }

  function handleBalloonKey(rawKey) {
    if (!balloonRunning) return;
    const key = rawKey.toUpperCase();
    if (key.length !== 1) return;
    const matches = balloons.filter((b) => b.letter === key);
    if (matches.length) {
      // Pop the one closest to the top
      const target = matches.reduce((best, cur) => (cur.y < best.y ? cur : best), matches[0]);
      popBalloon(target);
    } else {
      MagicKeyboard.flashKey(els.balloonKbMini, key, "wrong");
      MagicSound.playWrong();
    }
  }

  function tickBalloons(now) {
    if (!balloonRunning) return;
    const dt = Math.min(0.05, (now - lastBalloonFrame) / 1000);
    lastBalloonFrame = now;

    const spawnInterval = balloonSpeed === "slow" ? 2.1 : 1.35;
    balloonSpawnTimer += dt;
    if (balloonSpawnTimer >= spawnInterval && balloons.length < 6) {
      balloonSpawnTimer = 0;
      spawnBalloon();
    }

    for (let i = balloons.length - 1; i >= 0; i--) {
      const b = balloons[i];
      b.y -= b.speed * dt;
      b.swayPhase += dt * 2.2;
      const swayX = Math.sin(b.swayPhase) * 14;
      b.el.style.top = `${b.y}px`;
      b.el.style.transform = `translateX(${swayX}px)`;

      if (b.y < -115) {
        b.el.remove();
        balloons.splice(i, 1);
      }
    }

    highlightNextBalloonKey();
    balloonRaf = requestAnimationFrame(tickBalloons);
  }

  // ---------- FREE PLAY STUDIO ----------
  function renderStudioBoard() {
    els.studioOutput.innerHTML = "";
    if (!studioText.length) {
      els.studioOutput.innerHTML =
        '<span class="studio-placeholder">Start pressing keys on your keyboard... ✨</span>';
      return;
    }
    for (let i = 0; i < studioText.length; i++) {
      const ch = studioText[i];
      const span = document.createElement("span");
      span.className = "studio-letter";
      span.style.color = STUDIO_COLORS[i % STUDIO_COLORS.length];
      span.textContent = ch === " " ? "\u00A0\u00A0" : formatDisplayChar(ch);
      els.studioOutput.appendChild(span);
    }
  }

  function handleStudioKey(rawKey) {
    if (rawKey === "Backspace") {
      if (studioText.length > 0) {
        studioText = studioText.slice(0, -1);
        renderStudioBoard();
        MagicKeyboard.flashKey(els.studioKeyboard, "BACKSPACE", "correct");
        MagicSound.playWrong();
      }
      return;
    }
    if (rawKey === "Enter") {
      if (studioText.trim()) MagicSound.speak(studioText.trim());
      return;
    }
    if (rawKey.length !== 1) return;
    if (!/^[a-zA-Z0-9 ;,.]$/.test(rawKey)) return;

    if (studioText.length < 60) {
      studioText += rawKey.toUpperCase();
      renderStudioBoard();
    }

    const ch = rawKey === " " ? " " : rawKey.toUpperCase();
    MagicKeyboard.flashKey(els.studioKeyboard, ch, "correct");
    MagicKeyboard.highlightTarget(els.studioKeyboard, ch);
    MagicKeyboard.highlightFinger(els.studioHands, ch);
    MagicSound.playCorrect(studioText.length);

    const finger = MagicKeyboard.getFingerInfo(ch);
    const keyLabel = ch === " " ? "SPACE" : formatDisplayChar(ch);
    els.studioLastKey.textContent = finger
      ? `You pressed "${keyLabel}" — ${finger.name}! ✨`
      : `You pressed "${keyLabel}"! ✨`;

    if (ch === " ") {
      MagicSound.speak("space");
    } else if (/^[A-Z0-9]$/.test(ch)) {
      MagicSound.speak(ch.toLowerCase());
    }
  }

  // ---------- STICKER BOOK ----------
  function renderStickersBook() {
    const totalStars = getTotalStars();
    let unlockedCount = 0;
    els.stickersGrid.innerHTML = "";

    MagicLevels.STICKERS.forEach((st) => {
      const unlocked = st.check(progress, totalStars);
      if (unlocked) unlockedCount += 1;
      const card = document.createElement("div");
      card.className = `sticker-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="sticker-icon">${unlocked ? st.icon : "🔒"}</div>
        <div class="sticker-name">${st.name}</div>
        <div class="sticker-req">${unlocked ? "Unlocked! ✨" : st.reqText}</div>
      `;
      els.stickersGrid.appendChild(card);
    });

    els.stickerCountBadge.textContent = `${unlockedCount} / ${MagicLevels.STICKERS.length} Unlocked`;
  }

  // ---------- CONFETTI CELEBRATION ----------
  function launchConfetti(count = 95) {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ff6fb5", "#8e6cff", "#ffb830", "#38c996", "#48b8ff", "#ff7b7b"];
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frames = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
        ctx.restore();
      });
      frames += 1;
      if (alive && frames < 160) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(draw);
  }

  // ---------- PHYSICAL KEYBOARD LISTENER ----------
  const IGNORED_KEYS = new Set([
    "Shift", "Control", "Alt", "Meta", "CapsLock", "Tab", "Escape",
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
  ]);

  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (IGNORED_KEYS.has(e.key)) return;

    // Prevent Space / Backspace from scrolling or clicking focused buttons during gameplay
    if (currentView === "play" || currentView === "studio" || (currentView === "balloon" && balloonRunning)) {
      if (e.key === " " || e.key === "Backspace") {
        e.preventDefault();
      }
    }

    // If modal is open, allow Enter to advance
    if (!els.celModal.classList.contains("hidden")) {
      if (e.key === "Enter") {
        e.preventDefault();
        els.btnCelNext.click();
      }
      return;
    }

    if (currentView === "play") {
      handleLessonKey(e.key);
    } else if (currentView === "balloon") {
      handleBalloonKey(e.key);
    } else if (currentView === "studio") {
      handleStudioKey(e.key);
    }
  });

  // ---------- EVENT WIRING ----------
  function bindEvents() {
    els.btnHome.addEventListener("click", () => switchView("map"));
    els.btnBackMap.addEventListener("click", () => switchView("map"));

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.btnPlayNext.addEventListener("click", () => {
      startLevel(getRecommendedLevelId());
    });

    els.btnOpenBalloon.addEventListener("click", () => {
      switchView("balloon");
    });

    els.petPicker.querySelectorAll(".pet-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        progress.pet = btn.dataset.pet;
        progress.petName = btn.dataset.name;
        saveProgress();
        syncSettingsUI();
        MagicSound.playCorrect(2);
        MagicSound.speak(`Hi! I am ${progress.petName}!`);
      });
    });

    els.btnCase.addEventListener("click", () => {
      progress.lowercase = !progress.lowercase;
      saveProgress();
      syncSettingsUI();
      if (currentView === "studio") renderStudioBoard();
    });

    els.btnHands.addEventListener("click", () => {
      progress.showHands = !progress.showHands;
      saveProgress();
      syncSettingsUI();
    });

    els.btnVoice.addEventListener("click", () => {
      progress.voice = !progress.voice;
      saveProgress();
      syncSettingsUI();
    });

    els.btnSound.addEventListener("click", () => {
      progress.sound = !progress.sound;
      saveProgress();
      syncSettingsUI();
    });

    // Celebration modal actions
    els.btnCelReplay.addEventListener("click", () => {
      els.celModal.classList.add("hidden");
      startLevel(activeLevel.id);
    });

    els.btnCelNext.addEventListener("click", () => {
      els.celModal.classList.add("hidden");
      const next = MagicLevels.getNextLevel(activeLevel.id);
      if (next) startLevel(next.id);
      else switchView("map");
    });

    // Balloon mode controls
    document.querySelectorAll("[data-bset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        balloonSet = btn.dataset.bset;
        document.querySelectorAll("[data-bset]").forEach((b) => b.classList.toggle("active", b === btn));
        if (balloonRunning) {
          stopBalloons();
          startBalloons();
        }
      });
    });

    document.querySelectorAll("[data-bspeed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        balloonSpeed = btn.dataset.bspeed;
        document.querySelectorAll("[data-bspeed]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    els.btnBalloonToggle.addEventListener("click", () => {
      if (balloonRunning) stopBalloons();
      else startBalloons();
    });

    els.btnBalloonStartBig.addEventListener("click", startBalloons);

    // Studio controls
    els.btnStudioClear.addEventListener("click", () => {
      studioText = "";
      renderStudioBoard();
      els.studioLastKey.textContent = "Board cleared! Press any key to start again! ✨";
    });

    els.btnStudioSpeak.addEventListener("click", () => {
      if (studioText.trim()) {
        MagicSound.speak(studioText.trim());
      } else {
        MagicSound.speak("Type some letters first!");
      }
    });
  }

  // ---------- INIT ----------
  function init() {
    MagicKeyboard.renderKeyboard(els.keyboardContainer, {
      lowercase: progress.lowercase,
      onKeyClick: (key) => handleLessonKey(key),
    });
    MagicKeyboard.renderHands(els.handsContainer);

    MagicKeyboard.renderKeyboard(els.balloonKbMini, {
      lowercase: progress.lowercase,
      onKeyClick: (key) => handleBalloonKey(key),
    });

    MagicKeyboard.renderKeyboard(els.studioKeyboard, {
      lowercase: progress.lowercase,
      onKeyClick: (key) => handleStudioKey(key),
    });
    MagicKeyboard.renderHands(els.studioHands);

    bindEvents();
    syncSettingsUI();
    renderWorldsMap();
    renderStickersBook();
  }

  init();
})();
