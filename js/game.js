// Main game controller for Magic Keys — Keyboard Adventure (Challenges & Rewards Edition)
(() => {
  const STORAGE_KEY = "magic_keys_progress_v1";

  const BASE_PETS = [
    { icon: "🦄", name: "Sparkle" },
    { icon: "🐰", name: "Mochi" },
    { icon: "🐱", name: "Luna" },
    { icon: "🦋", name: "Pip" },
    { icon: "🐼", name: "Boba" },
  ];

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

  const RACE_RIVALS = {
    easy: { emoji: "🐢", name: "Shelly", speedPerSec: 3.1, reward: 25 },
    normal: { emoji: "🦊", name: "Pip", speedPerSec: 5.0, reward: 35 },
    turbo: { emoji: "🐲", name: "Zippy", speedPerSec: 7.2, reward: 45 },
  };

  // Persistent State (backwards-compatible with v1!)
  const defaultProgress = {
    stars: {},
    gems: 25, // welcoming starter gems!
    xp: 0,
    chests: 0,
    bestBalloons: 0,
    totalRaceWins: 0,
    totalChallengeWins: 0,
    pet: "🦄",
    petName: "Sparkle",
    ownedItems: ["hat-none", "gear-none", "aura-none"],
    equipped: { hat: "hat-none", gear: "gear-none", aura: "aura-none" },
    challengeMode: false,
    lowercase: false,
    showHands: true,
    sound: true,
    voice: true,
    seenStickers: [],
    quests: null,
    questStats: {
      wordsTyped: 0,
      bestStreakSession: 0,
      balloonsPopped: 0,
      racesWon: 0,
      challengeLevels: 0,
      bossesBeaten: 0,
      goldBalloons: 0,
    },
    migratedV2: true,
  };

  let progress = loadProgress();
  let currentView = "map";
  let activeRewardTab = "hat";

  // Active Lesson State
  let activeLevel = null;
  let activeItems = [];
  let itemIndex = 0;
  let charIndex = 0;
  let totalTyped = 0;
  let totalCorrect = 0;
  let streak = 0;
  let bestStreak = 0;
  let sessionGems = 0;
  let lessonLocked = false;
  let challengeHintTimer = null;
  let challengeHintRevealed = false;
  let bossTimerInterval = null;
  let bossTimeLeft = 0;
  let bossBoostUsed = false;

  // Unicorn Dash Race State
  let raceRunning = false;
  let raceDeck = "animals";
  let raceSpeed = "easy";
  let racePlayerPct = 0;
  let raceRivalPct = 0;
  let raceWords = [];
  let raceWordIdx = 0;
  let raceCharIdx = 0;
  let raceWordsTyped = 0;
  let raceRaf = null;
  let lastRaceFrame = 0;
  let modalMode = "lesson"; // "lesson" | "race"

  // Balloon Mode State
  let balloonRunning = false;
  let balloonSet = "home";
  let balloonSpeed = "slow";
  let balloonScore = 0;
  let balloonCombo = 0;
  let balloonSlowUntil = 0;
  let balloons = [];
  let lockedBalloonId = null;
  let balloonRaf = null;
  let lastBalloonFrame = 0;
  let balloonSpawnTimer = 0;
  let balloonIdCounter = 0;

  // Chest Modal State
  let chestTaps = 0;
  let chestOpened = false;

  // Free Play Studio State
  let studioText = "";

  // DOM References
  const views = {
    map: document.getElementById("view-map"),
    play: document.getElementById("view-play"),
    race: document.getElementById("view-race"),
    balloon: document.getElementById("view-balloon"),
    studio: document.getElementById("view-studio"),
    rewards: document.getElementById("view-rewards"),
  };

  const els = {
    totalGems: document.getElementById("total-gems"),
    gemPill: document.getElementById("gem-pill"),
    totalStars: document.getElementById("total-stars"),
    btnHome: document.getElementById("btn-home"),
    btnChallenge: document.getElementById("btn-challenge"),
    challengeLabel: document.getElementById("challenge-label"),
    btnCase: document.getElementById("btn-case"),
    btnHands: document.getElementById("btn-hands"),
    btnVoice: document.getElementById("btn-voice"),
    btnSound: document.getElementById("btn-sound"),

    // Hero & Map
    heroPetBtn: document.getElementById("hero-pet-btn"),
    petNameLabel: document.getElementById("pet-name-label"),
    petPicker: document.getElementById("pet-picker"),
    rankBadge: document.getElementById("rank-badge"),
    xpFill: document.getElementById("xp-fill"),
    xpLabel: document.getElementById("xp-label"),
    btnPlayNext: document.getElementById("btn-play-next"),
    btnOpenRace: document.getElementById("btn-open-race"),
    btnOpenBoutique: document.getElementById("btn-open-boutique"),
    questsGrid: document.getElementById("quests-grid"),
    btnOpenChest: document.getElementById("btn-open-chest"),
    chestCount: document.getElementById("chest-count"),
    worldsContainer: document.getElementById("worlds-container"),

    // Play view
    btnBackMap: document.getElementById("btn-back-map"),
    playWorldBadge: document.getElementById("play-world-badge"),
    playLevelTitle: document.getElementById("play-level-title"),
    playModePill: document.getElementById("play-mode-pill"),
    playProgressFill: document.getElementById("play-progress-fill"),
    playProgressText: document.getElementById("play-progress-text"),
    bossBanner: document.getElementById("boss-banner"),
    bossAvatar: document.getElementById("boss-avatar"),
    bossName: document.getElementById("boss-name"),
    bossAction: document.getElementById("boss-action"),
    bossMeterFill: document.getElementById("boss-meter-fill"),
    bossTimer: document.getElementById("boss-timer"),
    playPet: document.getElementById("play-pet"),
    petBubble: document.getElementById("pet-bubble"),
    streakCount: document.getElementById("streak-count"),
    sessionGems: document.getElementById("session-gems"),
    wordIllustration: document.getElementById("word-illustration"),
    promptDisplay: document.getElementById("prompt-display"),
    fingerHintBanner: document.getElementById("finger-hint-banner"),
    keyboardContainer: document.getElementById("keyboard-container"),
    handsContainer: document.getElementById("hands-container"),

    // Race view
    btnRaceStart: document.getElementById("btn-race-start"),
    racePlayerTrail: document.getElementById("race-player-trail"),
    racePlayerToken: document.getElementById("race-player-token"),
    raceRivalTrail: document.getElementById("race-rival-trail"),
    raceRivalToken: document.getElementById("race-rival-token"),
    rivalNameTag: document.getElementById("rival-name-tag"),
    raceStatusBanner: document.getElementById("race-status-banner"),
    raceWordEmoji: document.getElementById("race-word-emoji"),
    racePromptDisplay: document.getElementById("race-prompt-display"),
    raceKbMini: document.getElementById("race-keyboard-mini"),

    // Balloon view
    balloonSky: document.getElementById("balloon-sky"),
    balloonFeverBanner: document.getElementById("balloon-fever-banner"),
    balloonStartOverlay: document.getElementById("balloon-start-overlay"),
    balloonScore: document.getElementById("balloon-score"),
    balloonCombo: document.getElementById("balloon-combo"),
    balloonComboPill: document.getElementById("balloon-combo-pill"),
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

    // Rewards / Boutique view
    boutiquePetPreview: document.getElementById("boutique-pet-preview"),
    boutiquePetTitle: document.getElementById("boutique-pet-title"),
    boutiqueRankLabel: document.getElementById("boutique-rank-label"),
    boutiqueGems: document.getElementById("boutique-gems"),
    btnBuyChest: document.getElementById("btn-buy-chest"),
    btnFreeChest: document.getElementById("btn-free-chest"),
    boutiqueChestCount: document.getElementById("boutique-chest-count"),
    stickerTabCount: document.getElementById("sticker-tab-count"),
    shopGrid: document.getElementById("shop-grid"),
    stickersGrid: document.getElementById("stickers-grid"),

    // Celebration modal
    celModal: document.getElementById("celebration-modal"),
    celPet: document.getElementById("cel-pet"),
    celTitle: document.getElementById("cel-title"),
    celStars: document.getElementById("cel-stars"),
    celMessage: document.getElementById("cel-message"),
    celGemReward: document.getElementById("cel-gem-reward"),
    celStickerUnlock: document.getElementById("cel-sticker-unlock"),
    celStickerIcon: document.getElementById("cel-sticker-icon"),
    celStickerName: document.getElementById("cel-sticker-name"),
    celStat1Label: document.getElementById("cel-stat1-label"),
    celStat2Label: document.getElementById("cel-stat2-label"),
    celAccuracy: document.getElementById("cel-accuracy"),
    celStreak: document.getElementById("cel-streak"),
    btnCelReplay: document.getElementById("btn-cel-replay"),
    btnCelNext: document.getElementById("btn-cel-next"),

    // Chest modal
    chestModal: document.getElementById("chest-modal"),
    chestPrompt: document.getElementById("chest-prompt"),
    chestTapBtn: document.getElementById("chest-tap-btn"),
    chestTapsDots: document.getElementById("chest-taps-dots"),
    chestPrizeBox: document.getElementById("chest-prize-box"),
    chestPrizeIcon: document.getElementById("chest-prize-icon"),
    chestPrizeName: document.getElementById("chest-prize-name"),
    chestPrizeDesc: document.getElementById("chest-prize-desc"),
    btnChestClose: document.getElementById("btn-chest-close"),
  };

  function pickFreshQuests() {
    const picked = MagicLevels.sampleItems(MagicLevels.QUEST_POOL, 3);
    return picked.map((q) => ({ id: q.id, claimed: false }));
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = {
          ...defaultProgress,
          stars: {},
          ownedItems: [...defaultProgress.ownedItems],
          equipped: { ...defaultProgress.equipped },
          questStats: { ...defaultProgress.questStats },
          quests: pickFreshQuests(),
        };
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const stars = { ...(parsed.stars || {}) };
      const existingStarsTotal = Object.values(stars).reduce((a, v) => a + (Number(v) || 0), 0);

      // Retroactive reward if upgrading from v1!
      const isUpgrade = !parsed.migratedV2;
      const merged = {
        ...defaultProgress,
        ...parsed,
        stars,
        ownedItems: Array.isArray(parsed.ownedItems)
          ? Array.from(new Set([...defaultProgress.ownedItems, ...parsed.ownedItems]))
          : [...defaultProgress.ownedItems],
        equipped: { ...defaultProgress.equipped, ...(parsed.equipped || {}) },
        seenStickers: Array.isArray(parsed.seenStickers) ? parsed.seenStickers : [],
        questStats: { ...defaultProgress.questStats, ...(parsed.questStats || {}) },
        quests: Array.isArray(parsed.quests) && parsed.quests.length === 3 ? parsed.quests : pickFreshQuests(),
        migratedV2: true,
      };
      if (isUpgrade) {
        merged.gems = Math.max(30, existingStarsTotal * 10);
        merged.xp = existingStarsTotal * 15;
        if (existingStarsTotal >= 3) merged.chests = 1;
      }
      return merged;
    } catch (_) {
      return {
        ...defaultProgress,
        quests: pickFreshQuests(),
      };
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

  function addGems(amount) {
    if (!amount || amount <= 0) return;
    progress.gems = (progress.gems || 0) + amount;
    els.totalGems.textContent = String(progress.gems);
    els.boutiqueGems.textContent = String(progress.gems);
    els.gemPill.classList.remove("pop-bump");
    void els.gemPill.offsetWidth;
    els.gemPill.classList.add("pop-bump");
  }

  function addXp(amount) {
    if (!amount || amount <= 0) return;
    progress.xp = (progress.xp || 0) + amount;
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

  function getShopItem(id) {
    return MagicLevels.SHOP_ITEMS.find((i) => i.id === id) || null;
  }

  // Render dressed-up buddy with equipped hat, gear, and aura!
  function renderDressedPet(el) {
    if (!el) return;
    const hatItem = getShopItem(progress.equipped.hat);
    const gearItem = getShopItem(progress.equipped.gear);
    const auraId = progress.equipped.aura || "aura-none";

    el.classList.remove("aura-pink", "aura-gold", "aura-rainbow", "aura-galaxy");
    if (auraId !== "aura-none") el.classList.add(auraId);

    const hatHtml = hatItem && !hatItem.free ? `<span class="pet-hat">${hatItem.icon}</span>` : "";
    const gearHtml = gearItem && !gearItem.free ? `<span class="pet-gear">${gearItem.icon}</span>` : "";
    el.innerHTML = `${hatHtml}<span class="pet-core">${progress.pet}</span>${gearHtml}`;
  }

  function renderAllDressedPets() {
    renderDressedPet(els.heroPetBtn);
    renderDressedPet(els.playPet);
    renderDressedPet(els.racePlayerToken);
    renderDressedPet(els.boutiquePetPreview);
    renderDressedPet(els.celPet);
  }

  function renderPetPicker() {
    const unlockedExtraPets = MagicLevels.SHOP_ITEMS.filter(
      (i) => i.slot === "pet" && progress.ownedItems.includes(i.id)
    ).map((i) => ({ icon: i.icon, name: i.name }));
    const allPets = BASE_PETS.concat(unlockedExtraPets);

    els.petPicker.innerHTML = "";
    allPets.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pet-choice${p.icon === progress.pet ? " active" : ""}`;
      btn.dataset.pet = p.icon;
      btn.dataset.name = p.name;
      btn.title = p.name;
      btn.textContent = p.icon;
      btn.addEventListener("click", () => {
        progress.pet = p.icon;
        progress.petName = p.name;
        saveProgress();
        syncSettingsUI();
        MagicSound.playCorrect(2);
        MagicSound.speak(`Hi! I am ${progress.petName}!`);
      });
      els.petPicker.appendChild(btn);
    });
  }

  // ---------- TOP BAR & SETTINGS ----------
  function syncSettingsUI() {
    els.totalStars.textContent = String(getTotalStars());
    els.totalGems.textContent = String(progress.gems || 0);
    els.boutiqueGems.textContent = String(progress.gems || 0);

    // Rank & XP bar
    const { cur, next } = MagicLevels.getRank(progress.xp || 0);
    els.rankBadge.textContent = `${cur.icon} ${cur.title}`;
    els.boutiqueRankLabel.textContent = `${cur.icon} ${cur.title}`;
    if (next) {
      const span = Math.max(1, next.minXp - cur.minXp);
      const pct = Math.min(100, Math.round(((progress.xp - cur.minXp) / span) * 100));
      els.xpFill.style.width = `${Math.max(6, pct)}%`;
      els.xpLabel.textContent = `${progress.xp} / ${next.minXp} XP`;
    } else {
      els.xpFill.style.width = "100%";
      els.xpLabel.textContent = `${progress.xp} XP • MAX!`;
    }

    // Chest buttons
    const chests = progress.chests || 0;
    els.chestCount.textContent = String(chests);
    els.boutiqueChestCount.textContent = String(chests);
    els.btnOpenChest.classList.toggle("hidden", chests <= 0);
    els.btnFreeChest.classList.toggle("hidden", chests <= 0);

    // Challenge mode toggle
    els.btnChallenge.classList.toggle("challenge-on", progress.challengeMode);
    els.challengeLabel.textContent = progress.challengeMode ? "Challenge 2x" : "Guided";
    els.playModePill.classList.toggle("hidden", !progress.challengeMode);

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

    els.petNameLabel.textContent = progress.petName;
    els.boutiquePetTitle.textContent = progress.petName;

    renderPetPicker();
    renderAllDressedPets();

    MagicKeyboard.updateCase(els.keyboardContainer, progress.lowercase);
    MagicKeyboard.updateCase(els.raceKbMini, progress.lowercase);
    MagicKeyboard.updateCase(els.balloonKbMini, progress.lowercase);
    MagicKeyboard.updateCase(els.studioKeyboard, progress.lowercase);

    if (currentView === "play" && activeLevel) {
      renderCurrentPrompt();
    }
    if (currentView === "race" && raceRunning) {
      renderRacePrompt();
    }
  }

  function switchView(name) {
    if (currentView === "balloon" && name !== "balloon") stopBalloons();
    if (currentView === "race" && name !== "race") stopRace();
    if (currentView === "play" && name !== "play") stopLessonTimers();

    currentView = name;
    Object.keys(views).forEach((k) => {
      views[k].classList.toggle("active", k === name);
    });
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      const target = tab.dataset.view;
      tab.classList.toggle("active", target === name || (name === "play" && target === "map"));
    });

    if (name === "map") {
      renderQuests();
      renderWorldsMap();
    } else if (name === "rewards") {
      renderRewardsView();
    } else if (name === "race") {
      updateRaceRivalUI();
    }
  }

  // ---------- MAGIC QUESTS ----------
  function recordQuestMetric(metric, delta = 1, setMax = false) {
    if (!progress.questStats) progress.questStats = {};
    if (setMax) {
      progress.questStats[metric] = Math.max(progress.questStats[metric] || 0, delta);
    } else {
      progress.questStats[metric] = (progress.questStats[metric] || 0) + delta;
    }
  }

  function renderQuests() {
    els.questsGrid.innerHTML = "";
    const activeQuests = progress.quests || [];

    activeQuests.forEach((qState, idx) => {
      const def = MagicLevels.QUEST_POOL.find((q) => q.id === qState.id);
      if (!def) return;
      const curVal = Math.min(def.target, progress.questStats[def.metric] || 0);
      const isDone = curVal >= def.target;
      const pct = Math.round((curVal / def.target) * 100);

      const card = document.createElement("div");
      card.className = `quest-item${qState.claimed ? " claimed" : isDone ? " ready" : ""}`;

      const actionHtml = qState.claimed
        ? `<span class="quest-reward-tag">Done! ✅</span>`
        : isDone
        ? `<button type="button" class="quest-claim-btn" data-qidx="${idx}">Claim +${def.reward} 💎</button>`
        : `<span class="quest-reward-tag">+${def.reward} 💎</span>`;

      card.innerHTML = `
        <div class="quest-left">
          <span class="quest-icon">${def.icon}</span>
          <div>
            <div class="quest-title">${def.title}</div>
            <div class="quest-bar-track"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
            <div class="quest-progress-txt">${curVal} / ${def.target}</div>
          </div>
        </div>
        ${actionHtml}
      `;

      const claimBtn = card.querySelector(".quest-claim-btn");
      if (claimBtn) {
        claimBtn.addEventListener("click", () => claimQuest(idx, def));
      }
      els.questsGrid.appendChild(card);
    });
  }

  function claimQuest(idx, def) {
    progress.quests[idx].claimed = true;
    addGems(def.reward);
    addXp(25);
    MagicSound.playGemChime();
    launchConfetti(45);

    // If all 3 quests claimed -> bonus Mystery Chest + fresh 3 quests!
    if (progress.quests.every((q) => q.claimed)) {
      progress.chests = (progress.chests || 0) + 1;
      progress.quests = pickFreshQuests();
      progress.questStats = {
        wordsTyped: 0,
        bestStreakSession: 0,
        balloonsPopped: 0,
        racesWon: 0,
        challengeLevels: 0,
        bossesBeaten: 0,
        goldBalloons: 0,
      };
      MagicSound.speak("Woohoo! All quests complete! You earned a Mystery Treasure Chest!");
    }

    saveProgress();
    syncSettingsUI();
    renderQuests();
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
        if (lvl.mode === "boss") card.classList.add("boss-card");
        if (lvl.mode === "mystery") card.classList.add("mystery-card");
        if (lvl.id === recommendedId) card.classList.add("recommended");

        const badgeText =
          lvl.mode === "boss"
            ? `🐉 BOSS ${lvl.num}`
            : lvl.mode === "mystery"
            ? `🔍 Mystery ${lvl.num}`
            : `Level ${lvl.num}`;

        const starsHtml = [1, 2, 3]
          .map((n) => (n <= earned ? "⭐" : '<span class="dim">⭐</span>'))
          .join("");

        card.innerHTML = `
          <div class="level-top">
            <span class="level-num">${badgeText}</span>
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

  // ---------- TYPING LESSON / MYSTERY / BOSS ENGINE ----------
  function stopLessonTimers() {
    if (challengeHintTimer) {
      clearTimeout(challengeHintTimer);
      challengeHintTimer = null;
    }
    if (bossTimerInterval) {
      clearInterval(bossTimerInterval);
      bossTimerInterval = null;
    }
  }

  function startLevel(levelId) {
    stopLessonTimers();
    activeLevel = MagicLevels.findLevel(levelId);
    activeItems = MagicLevels.buildLevelItems(activeLevel);
    itemIndex = 0;
    charIndex = 0;
    totalTyped = 0;
    totalCorrect = 0;
    streak = 0;
    bestStreak = 0;
    sessionGems = 0;
    lessonLocked = false;
    challengeHintRevealed = false;
    bossBoostUsed = false;

    els.celModal.classList.add("hidden");
    els.playWorldBadge.textContent =
      activeLevel.mode === "boss"
        ? "🐉 BOSS BATTLE"
        : activeLevel.mode === "mystery"
        ? "🔍 MYSTERY PUZZLE"
        : `Level ${activeLevel.num}`;
    els.playLevelTitle.textContent = activeLevel.title;
    els.playModePill.classList.toggle("hidden", !progress.challengeMode);
    els.streakCount.textContent = "0";
    els.sessionGems.textContent = "0";
    els.petBubble.textContent = activeLevel.tip;

    // Boss Battle setup
    if (activeLevel.mode === "boss") {
      els.bossBanner.classList.remove("hidden");
      els.bossAvatar.textContent = activeLevel.bossEmoji || "🐉";
      els.bossName.textContent = activeLevel.bossName || "Magic Boss";
      els.bossAction.textContent = activeLevel.bossAction || "Type words to power up!";
      els.bossMeterFill.style.width = "0%";
      bossTimeLeft = activeLevel.bossTimerSec || 60;
      els.bossTimer.textContent = String(bossTimeLeft);

      bossTimerInterval = setInterval(() => {
        if (lessonLocked) return;
        bossTimeLeft -= 1;
        if (bossTimeLeft <= 0) {
          bossBoostUsed = true;
          bossTimeLeft = 20;
          els.petBubble.textContent = "✨ Magic Time Boost! +20 more seconds — you've got this!";
          MagicSound.playGemChime();
        }
        els.bossTimer.textContent = String(bossTimeLeft);
      }, 1000);
    } else {
      els.bossBanner.classList.add("hidden");
    }

    switchView("play");
    renderCurrentPrompt();
    announceCurrentItem();
  }

  function getCurrentItem() {
    return activeItems[itemIndex];
  }

  function getExpectedChar() {
    const item = getCurrentItem();
    return item ? item.text[charIndex] : null;
  }

  function scheduleChallengeHint(expected) {
    if (challengeHintTimer) clearTimeout(challengeHintTimer);
    challengeHintRevealed = false;

    if (!expected) {
      MagicKeyboard.highlightTarget(els.keyboardContainer, null);
      MagicKeyboard.highlightFinger(els.handsContainer, null);
      return;
    }

    if (!progress.challengeMode) {
      MagicKeyboard.highlightTarget(els.keyboardContainer, expected);
      MagicKeyboard.highlightFinger(els.handsContainer, expected);
      return;
    }

    // In Challenge Mode, hide key glow for 2.8 seconds so she finds it from memory!
    MagicKeyboard.highlightTarget(els.keyboardContainer, null);
    MagicKeyboard.highlightFinger(els.handsContainer, null);
    challengeHintTimer = setTimeout(() => {
      if (currentView !== "play" || lessonLocked) return;
      challengeHintRevealed = true;
      MagicKeyboard.highlightTarget(els.keyboardContainer, expected);
      MagicKeyboard.highlightFinger(els.handsContainer, expected);
    }, 2800);
  }

  function renderCurrentPrompt() {
    const item = getCurrentItem();
    if (!item) return;

    const totalItems = activeItems.length;
    const pct = Math.round((itemIndex / totalItems) * 100);
    els.playProgressFill.style.width = `${pct}%`;
    els.playProgressText.textContent = `${itemIndex} / ${totalItems}`;
    if (activeLevel.mode === "boss") {
      els.bossMeterFill.style.width = `${pct}%`;
    }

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
      // Mystery mode gives soft tracing-paper letters for upcoming characters!
      if (activeLevel.mode === "mystery" && i > charIndex && ch !== " ") {
        span.style.opacity = "0.45";
      }
      span.textContent = formatDisplayChar(ch);
      els.promptDisplay.appendChild(span);
    }

    const expected = getExpectedChar();
    scheduleChallengeHint(expected);

    if (expected) {
      const finger = MagicKeyboard.getFingerInfo(expected);
      const keyName = expected === " " ? "SPACE" : formatDisplayChar(expected);
      const fingerName = finger ? finger.name : "matching finger";
      els.fingerHintBanner.innerHTML = progress.challengeMode
        ? `🧠 Challenge Mode (2x 💎): Find <strong>${keyName}</strong> from memory! (Hint glows in 3s)`
        : `Press <strong>${keyName}</strong> with your <strong>${fingerName}</strong>!`;
    } else {
      els.fingerHintBanner.innerHTML = `Awesome! <strong>All done!</strong> ✨`;
    }
  }

  function announceCurrentItem() {
    const item = getCurrentItem();
    if (!item) return;
    if (item.speak) MagicSound.speak(item.speak);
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

    const pressed = rawKey === " " ? " " : rawKey.toUpperCase();
    if (pressed.length !== 1) return;

    totalTyped += 1;

    if (pressed === expected.toUpperCase()) {
      totalCorrect += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      els.streakCount.textContent = String(streak);
      recordQuestMetric("bestStreakSession", streak, true);

      MagicKeyboard.flashKey(els.keyboardContainer, pressed, "correct");
      MagicSound.playCorrect(streak - 1);
      animatePet("hop");

      charIndex += 1;
      const item = getCurrentItem();

      if (charIndex >= item.text.length) {
        // Finished this word/item!
        lessonLocked = true;
        if (challengeHintTimer) clearTimeout(challengeHintTimer);

        const wordGems = progress.challengeMode ? 4 : 2;
        sessionGems += wordGems;
        addGems(wordGems);
        addXp(5);
        els.sessionGems.textContent = String(sessionGems);
        recordQuestMetric("wordsTyped", 1);

        if (activeLevel.mode === "boss") {
          els.bossAvatar.classList.remove("hit");
          void els.bossAvatar.offsetWidth;
          els.bossAvatar.classList.add("hit");
        }

        renderCurrentPrompt();
        els.promptDisplay.querySelectorAll(".prompt-char").forEach((c) => {
          c.classList.remove("current");
          c.classList.add("done");
          c.style.opacity = "1";
        });

        itemIndex += 1;
        charIndex = 0;

        const pct = Math.round((itemIndex / activeItems.length) * 100);
        els.playProgressFill.style.width = `${pct}%`;
        els.playProgressText.textContent = `${itemIndex} / ${activeItems.length}`;
        if (activeLevel.mode === "boss") els.bossMeterFill.style.width = `${pct}%`;

        if (itemIndex >= activeItems.length) {
          setTimeout(completeLevel, 320);
        } else {
          if (item.text.length > 1) MagicSound.playWordDone();
          els.petBubble.textContent = CHEER_MESSAGES[itemIndex % CHEER_MESSAGES.length];
          setTimeout(() => {
            lessonLocked = false;
            renderCurrentPrompt();
            announceCurrentItem();
          }, 300);
        }
      } else {
        renderCurrentPrompt();
      }
    } else {
      streak = 0;
      els.streakCount.textContent = "0";
      MagicKeyboard.flashKey(els.keyboardContainer, pressed, "wrong");
      MagicSound.playWrong();
      animatePet("wiggle");

      // In Challenge Mode, immediately reveal helpful glow on a wrong tap so she isn't stuck!
      if (progress.challengeMode && !challengeHintRevealed) {
        challengeHintRevealed = true;
        MagicKeyboard.highlightTarget(els.keyboardContainer, expected);
        MagicKeyboard.highlightFinger(els.handsContainer, expected);
      }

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
    stopLessonTimers();
    lessonLocked = true;
    modalMode = "lesson";

    const accuracy = totalTyped > 0 ? Math.round((totalCorrect / totalTyped) * 100) : 100;
    let earnedStars = 1;
    if (accuracy >= 92 && !bossBoostUsed) earnedStars = 3;
    else if (accuracy >= 78) earnedStars = 2;

    const prevStars = progress.stars[activeLevel.id] || 0;
    if (earnedStars > prevStars) progress.stars[activeLevel.id] = earnedStars;

    const isBoss = activeLevel.mode === "boss";
    let bonusGems = isBoss ? 35 : 15;
    if (progress.challengeMode) {
      bonusGems *= 2;
      progress.totalChallengeWins = (progress.totalChallengeWins || 0) + 1;
      recordQuestMetric("challengeLevels", 1);
    }
    if (isBoss) {
      recordQuestMetric("bossesBeaten", 1);
      progress.chests = (progress.chests || 0) + 1;
    }

    addGems(bonusGems);
    addXp(isBoss ? 50 : 25);
    const totalWonGems = sessionGems + bonusGems;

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
    MagicSound.speak(isBoss ? `Amazing! You beat ${activeLevel.bossName}!` : `Hooray! You finished ${activeLevel.title}!`);
    launchConfetti(isBoss ? 140 : 95);

    els.celTitle.textContent = isBoss
      ? `🎉 Boss Victory! ${activeLevel.bossName}!`
      : `Hooray! ${activeLevel.title} Done!`;
    els.celStars.textContent = "⭐".repeat(earnedStars) + "☆".repeat(3 - earnedStars);
    els.celMessage.textContent = isBoss
      ? `${progress.petName} is cheering! Plus you won a FREE 🎁 Mystery Chest!`
      : earnedStars === 3
      ? `${progress.petName} is so proud! Three sparkling stars!`
      : `Wonderful job! ${progress.petName} loves your magic typing!`;
    els.celGemReward.textContent = `+${totalWonGems} 💎 Magic Gems!${progress.challengeMode ? " (2x Challenge!)" : ""}`;
    els.celStat1Label.textContent = "Accuracy";
    els.celStat2Label.textContent = "Best Streak";
    els.celAccuracy.textContent = `${accuracy}%`;
    els.celStreak.textContent = String(bestStreak);

    if (newlyUnlocked) {
      els.celStickerIcon.textContent = newlyUnlocked.icon;
      els.celStickerName.textContent = newlyUnlocked.name;
      els.celStickerUnlock.classList.remove("hidden");
    } else if (isBoss) {
      els.celStickerIcon.textContent = "🎁";
      els.celStickerName.textContent = "Free Mystery Chest Ready!";
      els.celStickerUnlock.classList.remove("hidden");
    } else {
      els.celStickerUnlock.classList.add("hidden");
    }

    const nextLvl = MagicLevels.getNextLevel(activeLevel.id);
    els.btnCelReplay.textContent = "🔁 Play Again (New Words!)";
    els.btnCelNext.textContent = nextLvl ? `Next: ${nextLvl.title} ➡` : "Open Boutique 👑";
    els.celModal.classList.remove("hidden");
  }

  // ---------- UNICORN DASH RACING MODE ----------
  function getRacePool() {
    if (raceDeck === "mix") {
      return [
        ...MagicLevels.RACE_DECKS.animals,
        ...MagicLevels.RACE_DECKS.magic,
        ...MagicLevels.RACE_DECKS.treats,
      ];
    }
    return MagicLevels.RACE_DECKS[raceDeck] || MagicLevels.RACE_DECKS.animals;
  }

  function updateRaceRivalUI() {
    const rival = RACE_RIVALS[raceSpeed] || RACE_RIVALS.easy;
    els.raceRivalToken.textContent = rival.emoji;
    els.rivalNameTag.textContent = rival.name.toUpperCase();
  }

  function startRace() {
    stopRace();
    raceRunning = true;
    racePlayerPct = 0;
    raceRivalPct = 0;
    raceWords = MagicLevels.sampleItems(getRacePool(), 16);
    raceWordIdx = 0;
    raceCharIdx = 0;
    raceWordsTyped = 0;

    updateRaceRivalUI();
    els.celModal.classList.add("hidden");
    els.btnRaceStart.textContent = "⏹ Stop Race";
    els.raceStatusBanner.innerHTML = `GO!! Type each word to give <strong>${progress.petName}</strong> a Rainbow Turbo Boost! 🌈`;

    updateRacePositions();
    renderRacePrompt();
    MagicSound.playTurboBoost();
    MagicSound.speak("Ready, set, go!");

    lastRaceFrame = performance.now();
    raceRaf = requestAnimationFrame(tickRace);
  }

  function stopRace() {
    raceRunning = false;
    if (raceRaf) cancelAnimationFrame(raceRaf);
    raceRaf = null;
    els.btnRaceStart.textContent = "🏁 Start Race!";
    MagicKeyboard.highlightTarget(els.raceKbMini, null);
  }

  function updateRacePositions() {
    const pVisual = Math.min(96, 2 + racePlayerPct * 0.94);
    const rVisual = Math.min(96, 2 + raceRivalPct * 0.94);
    els.racePlayerToken.style.left = `${pVisual}%`;
    els.racePlayerTrail.style.width = `${pVisual}%`;
    els.raceRivalToken.style.left = `${rVisual}%`;
    els.raceRivalTrail.style.width = `${rVisual}%`;
  }

  function renderRacePrompt() {
    const wordObj = raceWords[raceWordIdx % raceWords.length];
    if (!wordObj) return;

    els.raceWordEmoji.textContent = wordObj.emoji;
    els.racePromptDisplay.innerHTML = "";
    for (let i = 0; i < wordObj.text.length; i++) {
      const ch = wordObj.text[i];
      const span = document.createElement("span");
      span.className = "prompt-char";
      if (i < raceCharIdx) span.classList.add("done");
      if (i === raceCharIdx) span.classList.add("current");
      span.textContent = formatDisplayChar(ch);
      els.racePromptDisplay.appendChild(span);
    }

    const expected = wordObj.text[raceCharIdx];
    MagicKeyboard.highlightTarget(els.raceKbMini, progress.challengeMode ? null : expected);
  }

  function handleRaceKey(rawKey) {
    if (!raceRunning) return;
    const pressed = rawKey.toUpperCase();
    if (pressed.length !== 1) return;

    const wordObj = raceWords[raceWordIdx % raceWords.length];
    const expected = wordObj.text[raceCharIdx];

    if (pressed === expected) {
      MagicSound.playCorrect(raceCharIdx);
      MagicKeyboard.flashKey(els.raceKbMini, pressed, "correct");
      raceCharIdx += 1;
      racePlayerPct = Math.min(100, racePlayerPct + 2.4);

      if (raceCharIdx >= wordObj.text.length) {
        // Turbo Boost for completing a full word!
        raceWordsTyped += 1;
        recordQuestMetric("wordsTyped", 1);
        racePlayerPct = Math.min(100, racePlayerPct + 7.5);
        MagicSound.playTurboBoost();

        els.racePlayerToken.classList.add("boost");
        setTimeout(() => els.racePlayerToken.classList.remove("boost"), 280);

        raceWordIdx += 1;
        raceCharIdx = 0;
        if (racePlayerPct >= 100) {
          updateRacePositions();
          finishRace(true);
          return;
        }
      }
      updateRacePositions();
      renderRacePrompt();
    } else {
      MagicSound.playWrong();
      MagicKeyboard.flashKey(els.raceKbMini, pressed, "wrong");
      MagicKeyboard.highlightTarget(els.raceKbMini, expected);
    }
  }

  function tickRace(now) {
    if (!raceRunning) return;
    const dt = Math.min(0.05, (now - lastRaceFrame) / 1000);
    lastRaceFrame = now;

    const rival = RACE_RIVALS[raceSpeed] || RACE_RIVALS.easy;
    raceRivalPct = Math.min(100, raceRivalPct + rival.speedPerSec * dt);
    updateRacePositions();

    if (raceRivalPct >= 100) {
      finishRace(false);
      return;
    }
    raceRaf = requestAnimationFrame(tickRace);
  }

  function finishRace(playerWon) {
    stopRace();
    modalMode = "race";
    const rival = RACE_RIVALS[raceSpeed] || RACE_RIVALS.easy;
    const gemsWon = playerWon ? rival.reward : 10;

    if (playerWon) {
      progress.totalRaceWins = (progress.totalRaceWins || 0) + 1;
      recordQuestMetric("racesWon", 1);
      addXp(35);
      MagicSound.playWinFanfare();
      MagicSound.speak(`Woohoo! ${progress.petName} won the race!`);
      launchConfetti(120);
    } else {
      addXp(15);
      MagicSound.playWordDone();
      MagicSound.speak(`Good race! ${rival.name} was fast! Try again!`);
    }

    addGems(gemsWon);
    saveProgress();
    syncSettingsUI();

    els.celTitle.textContent = playerWon
      ? `🏆 ${progress.petName} Won the Race!`
      : `🌈 Great Race! So Close!`;
    els.celStars.textContent = playerWon ? "🏆⭐⭐" : "⭐🌈⭐";
    els.celMessage.textContent = playerWon
      ? `You zoomed past ${rival.emoji} ${rival.name} to the finish line!`
      : `${rival.emoji} ${rival.name} reached the flag first — try again for the trophy!`;
    els.celGemReward.textContent = `+${gemsWon} 💎 Magic Gems!`;
    els.celStickerUnlock.classList.add("hidden");
    els.celStat1Label.textContent = "Words Typed";
    els.celStat2Label.textContent = "Rival";
    els.celAccuracy.textContent = String(raceWordsTyped);
    els.celStreak.textContent = `${rival.emoji} ${rival.name}`;
    els.btnCelReplay.textContent = "🏁 Race Again!";
    els.btnCelNext.textContent = "Open Boutique 👑";
    els.celModal.classList.remove("hidden");
  }

  // ---------- UPGRADED BALLOON POP ARCADE ----------
  function getBalloonPool() {
    if (balloonSet === "home") return "ASDFGHJKL".split("");
    if (balloonSet === "numbers") return "123456789".split("");
    if (balloonSet === "words") {
      return [
        "CAT", "DOG", "SUN", "STAR", "CAKE", "PINK", "PONY", "FROG", "DUCK",
        "BEAR", "FISH", "BIRD", "MOON", "ROSE", "LOVE", "MAGIC", "BUNNY", "ZOO",
      ];
    }
    return "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  }

  function updateBalloonComboUI() {
    els.balloonCombo.textContent = String(balloonCombo);
    const isFever = balloonCombo >= 5;
    els.balloonComboPill.classList.toggle("fever", isFever);
    els.balloonSky.classList.toggle("fever-sky", isFever);
    els.balloonFeverBanner.classList.toggle("hidden", !isFever);
  }

  function startBalloons() {
    balloonRunning = true;
    balloonScore = 0;
    balloonCombo = 0;
    balloonSlowUntil = 0;
    balloons = [];
    lockedBalloonId = null;
    els.balloonScore.textContent = "0";
    updateBalloonComboUI();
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
    els.balloonFeverBanner.classList.add("hidden");
    els.balloonSky.classList.remove("fever-sky");
    clearBalloonDOM();
    MagicKeyboard.highlightTarget(els.balloonKbMini, null);
  }

  function clearBalloonDOM() {
    els.balloonSky.querySelectorAll(".balloon-item, .balloon-pop-burst").forEach((n) => n.remove());
  }

  function renderBalloonText(bObj) {
    if (bObj.text.length === 1) {
      bObj.el.textContent = (bObj.isGold ? "⭐" : "") + formatDisplayChar(bObj.text);
      return;
    }
    const donePart = bObj.text.slice(0, bObj.typed).split("").map(formatDisplayChar).join("");
    const restPart = bObj.text.slice(bObj.typed).split("").map(formatDisplayChar).join("");
    bObj.el.innerHTML = `${bObj.isGold ? "⭐" : ""}<span class="b-done">${donePart}</span><span>${restPart}</span>`;
  }

  function spawnBalloon() {
    if (!balloonRunning) return;
    const pool = getBalloonPool();
    const activeTexts = new Set(balloons.map((b) => b.text));
    const available = pool.filter((t) => !activeTexts.has(t));
    const pickFrom = available.length ? available : pool;
    const text = pickFrom[Math.floor(Math.random() * pickFrom.length)];

    const isWord = text.length > 1;
    const isGold = Math.random() < 0.18;
    const skyWidth = els.balloonSky.clientWidth || 700;
    const x = 36 + Math.random() * Math.max(120, skyWidth - (isWord ? 180 : 130));
    const y = (els.balloonSky.clientHeight || 360) + 10;

    let baseSpeed = balloonSpeed === "slow" ? 34 : balloonSpeed === "medium" ? 56 : 78;
    if (isWord) baseSpeed *= 0.72; // extra gentle for multi-letter word balloons!
    const speed = baseSpeed + Math.random() * 12;
    const color = BALLOON_COLORS[balloonIdCounter % BALLOON_COLORS.length];

    const el = document.createElement("div");
    el.className = `balloon-item${isWord ? " word-balloon" : ""}${isGold ? " gold-balloon" : ""}`;
    el.style.background = color;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    const bObj = {
      id: ++balloonIdCounter,
      text,
      typed: 0,
      isGold,
      x,
      y,
      speed,
      swayPhase: Math.random() * Math.PI * 2,
      el,
    };
    renderBalloonText(bObj);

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
    const locked = balloons.find((b) => b.id === lockedBalloonId);
    const target = locked || balloons.reduce((best, cur) => (cur.y < best.y ? cur : best), balloons[0]);
    const nextChar = target.text[target.typed];
    MagicKeyboard.highlightTarget(els.balloonKbMini, progress.challengeMode ? null : nextChar);
  }

  function popBalloon(bObj) {
    const idx = balloons.findIndex((b) => b.id === bObj.id);
    if (idx === -1) return;
    balloons.splice(idx, 1);
    if (lockedBalloonId === bObj.id) lockedBalloonId = null;

    balloonScore += 1;
    balloonCombo += 1;
    const isFever = balloonCombo >= 5;
    let gemGain = bObj.isGold ? 5 : bObj.text.length > 1 ? 2 : 1;
    if (isFever) gemGain *= 2;

    if (bObj.isGold) {
      balloonSlowUntil = performance.now() + 3500;
      recordQuestMetric("goldBalloons", 1);
    }
    recordQuestMetric("balloonsPopped", 1);
    if (bObj.text.length > 1) recordQuestMetric("wordsTyped", 1);

    const burst = document.createElement("div");
    burst.className = "balloon-pop-burst";
    burst.textContent = bObj.isGold ? `⭐+${gemGain}💎` : isFever ? `🌈+${gemGain}💎` : "💥✨";
    burst.style.left = `${bObj.x + 12}px`;
    burst.style.top = `${bObj.y + 10}px`;
    els.balloonSky.appendChild(burst);
    setTimeout(() => burst.remove(), 550);

    bObj.el.remove();
    els.balloonScore.textContent = String(balloonScore);
    updateBalloonComboUI();
    addGems(gemGain);
    addXp(3);
    MagicSound.playPop(bObj.isGold);
    MagicKeyboard.flashKey(els.balloonKbMini, bObj.text[bObj.text.length - 1], "correct");

    if (balloonScore > (progress.bestBalloons || 0)) {
      progress.bestBalloons = balloonScore;
    }
    saveProgress();

    if (balloonScore % 10 === 0) {
      launchConfetti(45);
      MagicSound.speak(`Awesome! ${balloonScore} balloons popped!`);
    }
    highlightNextBalloonKey();
  }

  function handleBalloonKey(rawKey) {
    if (!balloonRunning) return;
    const key = rawKey.toUpperCase();
    if (key.length !== 1) return;

    // If locked onto a word balloon, continue typing it
    if (lockedBalloonId !== null) {
      const locked = balloons.find((b) => b.id === lockedBalloonId);
      if (locked) {
        if (locked.text[locked.typed] === key) {
          locked.typed += 1;
          MagicSound.playCorrect(locked.typed);
          MagicKeyboard.flashKey(els.balloonKbMini, key, "correct");
          if (locked.typed >= locked.text.length) popBalloon(locked);
          else {
            renderBalloonText(locked);
            highlightNextBalloonKey();
          }
          return;
        } else {
          MagicKeyboard.flashKey(els.balloonKbMini, key, "wrong");
          MagicSound.playWrong();
          return;
        }
      } else {
        lockedBalloonId = null;
      }
    }

    const matches = balloons.filter((b) => b.text[b.typed] === key);
    if (matches.length) {
      const target = matches.reduce((best, cur) => (cur.y < best.y ? cur : best), matches[0]);
      target.typed += 1;
      if (target.typed >= target.text.length) {
        popBalloon(target);
      } else {
        lockedBalloonId = target.id;
        MagicSound.playCorrect(1);
        MagicKeyboard.flashKey(els.balloonKbMini, key, "correct");
        renderBalloonText(target);
        highlightNextBalloonKey();
      }
    } else {
      balloonCombo = 0;
      updateBalloonComboUI();
      MagicKeyboard.flashKey(els.balloonKbMini, key, "wrong");
      MagicSound.playWrong();
    }
  }

  function tickBalloons(now) {
    if (!balloonRunning) return;
    const dt = Math.min(0.05, (now - lastBalloonFrame) / 1000);
    lastBalloonFrame = now;

    const slowMult = now < balloonSlowUntil ? 0.45 : 1;
    const maxBalloons = balloonSet === "words" ? 4 : 6;
    const spawnInterval =
      balloonSpeed === "slow" ? 2.2 : balloonSpeed === "medium" ? 1.45 : 1.05;

    balloonSpawnTimer += dt;
    if (balloonSpawnTimer >= spawnInterval && balloons.length < maxBalloons) {
      balloonSpawnTimer = 0;
      spawnBalloon();
    }

    for (let i = balloons.length - 1; i >= 0; i--) {
      const b = balloons[i];
      b.y -= b.speed * slowMult * dt;
      b.swayPhase += dt * 2.2;
      const swayX = Math.sin(b.swayPhase) * 14;
      b.el.style.top = `${b.y}px`;
      b.el.style.transform = `translateX(${swayX}px)`;

      if (b.y < -115) {
        if (lockedBalloonId === b.id) lockedBalloonId = null;
        b.el.remove();
        balloons.splice(i, 1);
        balloonCombo = 0;
        updateBalloonComboUI();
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
    if (rawKey.length !== 1 || !/^[a-zA-Z0-9 ;,.]$/.test(rawKey)) return;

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

    if (ch === " ") MagicSound.speak("space");
    else if (/^[A-Z0-9]$/.test(ch)) MagicSound.speak(ch.toLowerCase());
  }

  // ---------- BOUTIQUE & STICKER BOOK ----------
  function renderRewardsView() {
    const totalStars = getTotalStars();
    const unlockedStickers = MagicLevels.STICKERS.filter((s) => s.check(progress, totalStars)).length;
    els.stickerTabCount.textContent = `${unlockedStickers}/${MagicLevels.STICKERS.length}`;

    document.querySelectorAll(".subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.rtab === activeRewardTab);
    });

    if (activeRewardTab === "stickers") {
      els.shopGrid.classList.add("hidden");
      els.stickersGrid.classList.remove("hidden");
      renderStickersBook();
      return;
    }

    els.stickersGrid.classList.add("hidden");
    els.shopGrid.classList.remove("hidden");
    els.shopGrid.innerHTML = "";

    const items = MagicLevels.SHOP_ITEMS.filter((i) => i.slot === activeRewardTab);
    items.forEach((item) => {
      const owned = item.free || progress.ownedItems.includes(item.id);
      const isEquipped =
        item.slot === "pet"
          ? progress.pet === item.icon
          : progress.equipped[item.slot] === item.id;

      const card = document.createElement("div");
      card.className = `shop-card${isEquipped ? " equipped" : owned ? " owned" : ""}`;

      let btnHtml = "";
      if (isEquipped) {
        btnHtml = `<button type="button" class="shop-action-btn wearing">Wearing ✨</button>`;
      } else if (owned) {
        btnHtml = `<button type="button" class="shop-action-btn equip">${item.slot === "pet" ? "Pick Buddy" : "Wear It!"}</button>`;
      } else {
        const canAfford = (progress.gems || 0) >= item.price;
        btnHtml = `<button type="button" class="shop-action-btn buy" ${canAfford ? "" : "disabled"}>Buy • ${item.price} 💎</button>`;
      }

      card.innerHTML = `
        <div class="shop-icon">${item.icon}</div>
        <div class="shop-name">${item.name}</div>
        ${btnHtml}
      `;

      const btn = card.querySelector(".shop-action-btn");
      btn.addEventListener("click", () => handleShopAction(item));
      els.shopGrid.appendChild(card);
    });
  }

  function handleShopAction(item) {
    const owned = item.free || progress.ownedItems.includes(item.id);
    if (!owned) {
      if ((progress.gems || 0) < item.price) return;
      progress.gems -= item.price;
      progress.ownedItems.push(item.id);
      MagicSound.playChestOpen();
      launchConfetti(55);
      MagicSound.speak(`Yay! You got ${item.name}!`);
    } else {
      MagicSound.playGemChime();
    }

    if (item.slot === "pet") {
      progress.pet = item.icon;
      progress.petName = item.name;
    } else {
      progress.equipped[item.slot] = item.id;
    }

    saveProgress();
    syncSettingsUI();
    renderRewardsView();
  }

  function renderStickersBook() {
    const totalStars = getTotalStars();
    els.stickersGrid.innerHTML = "";
    MagicLevels.STICKERS.forEach((st) => {
      const unlocked = st.check(progress, totalStars);
      const card = document.createElement("div");
      card.className = `sticker-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="sticker-icon">${unlocked ? st.icon : "🔒"}</div>
        <div class="sticker-name">${st.name}</div>
        <div class="sticker-req">${unlocked ? "Unlocked! ✨" : st.reqText}</div>
      `;
      els.stickersGrid.appendChild(card);
    });
  }

  // ---------- INTERACTIVE MYSTERY TREASURE CHEST ----------
  function openChestModal(useFreeChest) {
    if (useFreeChest) {
      if ((progress.chests || 0) <= 0) return;
      progress.chests -= 1;
    } else {
      if ((progress.gems || 0) < 35) {
        MagicSound.playWrong();
        MagicSound.speak("You need 35 gems for a mystery chest! Keep typing!");
        return;
      }
      progress.gems -= 35;
    }
    saveProgress();
    syncSettingsUI();

    chestTaps = 0;
    chestOpened = false;
    els.chestTapBtn.textContent = "🎁";
    els.chestTapBtn.classList.remove("hidden");
    els.chestTapsDots.textContent = "✨ ✨ ✨";
    els.chestTapsDots.classList.remove("hidden");
    els.chestPrompt.textContent = "Tap the glowing treasure chest 3 times to crack it open!";
    els.chestPrizeBox.classList.add("hidden");
    els.chestModal.classList.remove("hidden");
  }

  function tapTreasureChest() {
    if (chestOpened) return;
    chestTaps += 1;
    els.chestTapBtn.classList.remove("shake");
    void els.chestTapBtn.offsetWidth;
    els.chestTapBtn.classList.add("shake");
    MagicSound.playCorrect(chestTaps * 2);

    if (chestTaps < 3) {
      const left = 3 - chestTaps;
      els.chestTapsDots.textContent = "💥 ".repeat(chestTaps) + "✨ ".repeat(left);
      els.chestPrompt.textContent = left === 1 ? "One more tap!! 🎉" : "Keep tapping! Almost open! ✨";
      return;
    }

    // Open chest!
    chestOpened = true;
    els.chestTapBtn.classList.add("hidden");
    els.chestTapsDots.classList.add("hidden");
    els.chestPrompt.textContent = "WOOHOO! Look what was inside!";

    const lockedShopItems = MagicLevels.SHOP_ITEMS.filter(
      (i) => !i.free && !progress.ownedItems.includes(i.id)
    );

    if (lockedShopItems.length > 0 && Math.random() < 0.78) {
      const prize = lockedShopItems[Math.floor(Math.random() * lockedShopItems.length)];
      progress.ownedItems.push(prize.id);
      if (prize.slot === "pet") {
        progress.pet = prize.icon;
        progress.petName = prize.name;
      } else {
        progress.equipped[prize.slot] = prize.id;
      }
      els.chestPrizeIcon.textContent = prize.icon;
      els.chestPrizeName.textContent = `${prize.name} Unlocked!`;
      els.chestPrizeDesc.textContent = "Your buddy is already wearing your brand new surprise!";
      MagicSound.speak(`Wow! You unlocked ${prize.name}!`);
    } else {
      const jackpot = 45 + Math.floor(Math.random() * 20);
      addGems(jackpot);
      els.chestPrizeIcon.textContent = "💎";
      els.chestPrizeName.textContent = `+${jackpot} Magic Gems Jackpot!`;
      els.chestPrizeDesc.textContent = "Spend your shiny gems in the Dress-Up Boutique!";
      MagicSound.speak(`Jackpot! ${jackpot} magic gems!`);
    }

    MagicSound.playChestOpen();
    launchConfetti(130);
    saveProgress();
    syncSettingsUI();
    if (currentView === "rewards") renderRewardsView();
    els.chestPrizeBox.classList.remove("hidden");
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
      if (alive && frames < 160) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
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

    if (
      currentView === "play" ||
      currentView === "studio" ||
      (currentView === "race" && raceRunning) ||
      (currentView === "balloon" && balloonRunning)
    ) {
      if (e.key === " " || e.key === "Backspace") e.preventDefault();
    }

    if (!els.chestModal.classList.contains("hidden")) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!chestOpened) tapTreasureChest();
        else els.chestModal.classList.add("hidden");
      }
      return;
    }

    if (!els.celModal.classList.contains("hidden")) {
      if (e.key === "Enter") {
        e.preventDefault();
        els.btnCelNext.click();
      }
      return;
    }

    if (currentView === "play") handleLessonKey(e.key);
    else if (currentView === "race") handleRaceKey(e.key);
    else if (currentView === "balloon") handleBalloonKey(e.key);
    else if (currentView === "studio") handleStudioKey(e.key);
  });

  // ---------- EVENT WIRING ----------
  function bindEvents() {
    els.btnHome.addEventListener("click", () => switchView("map"));
    els.btnBackMap.addEventListener("click", () => switchView("map"));
    els.heroPetBtn.addEventListener("click", () => switchView("rewards"));

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.btnPlayNext.addEventListener("click", () => startLevel(getRecommendedLevelId()));
    els.btnOpenRace.addEventListener("click", () => switchView("race"));
    els.btnOpenBoutique.addEventListener("click", () => switchView("rewards"));

    els.btnChallenge.addEventListener("click", () => {
      progress.challengeMode = !progress.challengeMode;
      saveProgress();
      syncSettingsUI();
      MagicSound.playCorrect(progress.challengeMode ? 4 : 1);
      if (progress.challengeMode) {
        MagicSound.speak("Challenge mode on! Double gems!");
      }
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
      if (modalMode === "race") startRace();
      else if (activeLevel) startLevel(activeLevel.id);
    });

    els.btnCelNext.addEventListener("click", () => {
      els.celModal.classList.add("hidden");
      if (modalMode === "race") {
        switchView("rewards");
        return;
      }
      const next = activeLevel ? MagicLevels.getNextLevel(activeLevel.id) : null;
      if (next) startLevel(next.id);
      else switchView("rewards");
    });

    // Race controls
    document.querySelectorAll("[data-rdeck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        raceDeck = btn.dataset.rdeck;
        document.querySelectorAll("[data-rdeck]").forEach((b) => b.classList.toggle("active", b === btn));
        if (raceRunning) startRace();
      });
    });

    document.querySelectorAll("[data-rspeed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        raceSpeed = btn.dataset.rspeed;
        document.querySelectorAll("[data-rspeed]").forEach((b) => b.classList.toggle("active", b === btn));
        updateRaceRivalUI();
        if (raceRunning) startRace();
      });
    });

    els.btnRaceStart.addEventListener("click", () => {
      if (raceRunning) stopRace();
      else startRace();
    });

    // Balloon controls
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
      if (studioText.trim()) MagicSound.speak(studioText.trim());
      else MagicSound.speak("Type some letters first!");
    });

    // Boutique subtabs & Chests
    document.querySelectorAll(".subtab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRewardTab = btn.dataset.rtab;
        renderRewardsView();
      });
    });

    els.btnOpenChest.addEventListener("click", () => openChestModal(true));
    els.btnFreeChest.addEventListener("click", () => openChestModal(true));
    els.btnBuyChest.addEventListener("click", () => openChestModal(false));
    els.chestTapBtn.addEventListener("click", tapTreasureChest);
    els.btnChestClose.addEventListener("click", () => els.chestModal.classList.add("hidden"));
  }

  // ---------- INIT ----------
  function init() {
    MagicKeyboard.renderKeyboard(els.keyboardContainer, {
      lowercase: progress.lowercase,
      onKeyClick: (key) => handleLessonKey(key),
    });
    MagicKeyboard.renderHands(els.handsContainer);

    MagicKeyboard.renderKeyboard(els.raceKbMini, {
      lowercase: progress.lowercase,
      onKeyClick: (key) => handleRaceKey(key),
    });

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
    renderQuests();
    renderWorldsMap();
    renderRewardsView();
    updateRaceRivalUI();
  }

  init();
})();
