// Word Quest — English Vocabulary Adventure (Kindergarten to Grade 2)
(() => {
  const STORAGE_KEY = "word_quest_progress_v1";

  const BASE_PETS = [
    { icon: "🦄", name: "Sparkle" },
    { icon: "🐰", name: "Mochi" },
    { icon: "🐱", name: "Luna" },
    { icon: "🦋", name: "Pip" },
    { icon: "🐼", name: "Boba" },
  ];

  const DIFF_META = {
    explorer: { icon: "🌱", label: "Explorer", mult: 1, choices: 3 },
    scholar: { icon: "🧠", label: "Scholar 2x", mult: 2, choices: 4 },
    pro: { icon: "🔥", label: "Grade 2 Pro 3x", mult: 3, choices: 4 },
  };

  const defaultProgress = {
    mastery: {}, // { word: 0..3 }
    bossCleared: {}, // { worldId: true }
    gems: 25,
    xp: 0,
    chests: 0,
    bestBlitz: 0,
    pet: "🦄",
    petName: "Sparkle",
    ownedItems: ["hat-none", "gear-none", "aura-none"],
    equipped: { hat: "hat-none", gear: "gear-none", aura: "aura-none" },
    difficulty: "explorer", // "explorer" | "scholar" | "pro"
    sound: true,
    voice: true,
    quests: null,
    questStats: {
      correctAnswers: 0,
      wordsSpelled: 0,
      memoryWins: 0,
      bestBlitzScore: 0,
      bossWins: 0,
      proRounds: 0,
      bestStreak: 0,
    },
  };

  let progress = loadProgress();
  let currentView = "map";
  let activeShopTab = "hat";
  let albumFilter = "all";

  // Active World Quiz State
  let activeWorld = null;
  let isBossMode = false;
  let questions = [];
  let qIndex = 0;
  let qAnswered = false;
  let correctCount = 0;
  let streak = 0;
  let bestStreak = 0;
  let sessionGems = 0;
  let hearts = 3;
  let bossTimerInterval = null;
  let bossTimeLeft = 90;
  let modalMode = "world"; // "world" | "memory" | "blitz" | "retry"

  // Spell Scramble State
  let spellTiles = [];
  let spellSelected = []; // indices into spellTiles

  // Memory Flip State
  let memSize = 6;
  let memCards = [];
  let memFlipped = [];
  let memMatchedPairs = 0;
  let memMoves = 0;
  let memLocked = false;

  // Word Blitz State
  let blitzRunning = false;
  let blitzWave = 1;
  let blitzScore = 0;
  let blitzHearts = 3;
  let blitzTimeLeft = 12;
  let blitzTimeMax = 12;
  let blitzInterval = null;
  let blitzCurrent = null;
  let blitzLocked = false;

  // Chest Modal State
  let chestTaps = 0;
  let chestOpened = false;

  const views = {
    map: document.getElementById("view-map"),
    play: document.getElementById("view-play"),
    memory: document.getElementById("view-memory"),
    blitz: document.getElementById("view-blitz"),
    album: document.getElementById("view-album"),
    boutique: document.getElementById("view-boutique"),
  };

  const els = {
    btnHome: document.getElementById("btn-home"),
    totalGems: document.getElementById("total-gems"),
    gemPill: document.getElementById("gem-pill"),
    masteredCount: document.getElementById("mastered-count"),
    btnDiff: document.getElementById("btn-diff"),
    diffIcon: document.getElementById("diff-icon"),
    diffLabel: document.getElementById("diff-label"),
    btnVoice: document.getElementById("btn-voice"),
    btnSound: document.getElementById("btn-sound"),

    // Hero & Map
    heroPetBtn: document.getElementById("hero-pet-btn"),
    petPicker: document.getElementById("pet-picker"),
    petNameLabel: document.getElementById("pet-name-label"),
    rankBadge: document.getElementById("rank-badge"),
    xpFill: document.getElementById("xp-fill"),
    xpLabel: document.getElementById("xp-label"),
    btnPlayNext: document.getElementById("btn-play-next"),
    btnOpenBlitz: document.getElementById("btn-open-blitz"),
    btnOpenMemory: document.getElementById("btn-open-memory"),
    questsGrid: document.getElementById("quests-grid"),
    btnOpenChest: document.getElementById("btn-open-chest"),
    chestCount: document.getElementById("chest-count"),
    worldsGrid: document.getElementById("worlds-grid"),

    // Play view
    btnBackMap: document.getElementById("btn-back-map"),
    playWorldBadge: document.getElementById("play-world-badge"),
    playWorldTitle: document.getElementById("play-world-title"),
    playModePill: document.getElementById("play-mode-pill"),
    playProgressFill: document.getElementById("play-progress-fill"),
    playProgressText: document.getElementById("play-progress-text"),
    bossBanner: document.getElementById("boss-banner"),
    bossAvatar: document.getElementById("boss-avatar"),
    bossName: document.getElementById("boss-name"),
    bossHearts: document.getElementById("boss-hearts"),
    bossTimer: document.getElementById("boss-timer"),
    playPet: document.getElementById("play-pet"),
    petBubble: document.getElementById("pet-bubble"),
    playHearts: document.getElementById("play-hearts"),
    streakCount: document.getElementById("streak-count"),
    sessionGems: document.getElementById("session-gems"),
    questionTypeTag: document.getElementById("question-type-tag"),
    qVisual: document.getElementById("q-visual"),
    qText: document.getElementById("q-text"),
    btnSpeakNormal: document.getElementById("btn-speak-normal"),
    btnSpeakSlow: document.getElementById("btn-speak-slow"),
    choicesGrid: document.getElementById("choices-grid"),
    spellArea: document.getElementById("spell-area"),
    spellSlots: document.getElementById("spell-slots"),
    spellTiles: document.getElementById("spell-tiles"),
    btnSpellHint: document.getElementById("btn-spell-hint"),
    btnSpellClear: document.getElementById("btn-spell-clear"),
    feedbackBar: document.getElementById("feedback-bar"),
    feedbackContent: document.getElementById("feedback-content"),
    btnNextQuestion: document.getElementById("btn-next-question"),

    // Memory view
    memWorldSelect: document.getElementById("mem-world-select"),
    memMatches: document.getElementById("mem-matches"),
    memTotal: document.getElementById("mem-total"),
    memMoves: document.getElementById("mem-moves"),
    btnMemRestart: document.getElementById("btn-mem-restart"),
    memoryGrid: document.getElementById("memory-grid"),

    // Blitz view
    blitzWave: document.getElementById("blitz-wave"),
    blitzScore: document.getElementById("blitz-score"),
    blitzHearts: document.getElementById("blitz-hearts"),
    blitzTimer: document.getElementById("blitz-timer"),
    btnBlitzStart: document.getElementById("btn-blitz-start"),
    btnBlitzStartBig: document.getElementById("btn-blitz-start-big"),
    blitzIdle: document.getElementById("blitz-idle"),
    blitzActive: document.getElementById("blitz-active"),
    blitzBestScore: document.getElementById("blitz-best-score"),
    blitzTimerBar: document.getElementById("blitz-timer-bar"),
    blitzQTag: document.getElementById("blitz-q-tag"),
    blitzVisual: document.getElementById("blitz-visual"),
    blitzPrompt: document.getElementById("blitz-prompt"),
    btnBlitzSpeak: document.getElementById("btn-blitz-speak"),
    blitzChoices: document.getElementById("blitz-choices"),

    // Album view
    albumWorldFilter: document.getElementById("album-world-filter"),
    albumGrid: document.getElementById("album-grid"),

    // Boutique view
    boutiquePetPreview: document.getElementById("boutique-pet-preview"),
    boutiquePetTitle: document.getElementById("boutique-pet-title"),
    boutiqueRankLabel: document.getElementById("boutique-rank-label"),
    boutiqueGems: document.getElementById("boutique-gems"),
    btnBuyChest: document.getElementById("btn-buy-chest"),
    btnFreeChest: document.getElementById("btn-free-chest"),
    boutiqueChestCount: document.getElementById("boutique-chest-count"),
    shopGrid: document.getElementById("shop-grid"),

    // Modals
    celModal: document.getElementById("celebration-modal"),
    celPet: document.getElementById("cel-pet"),
    celTitle: document.getElementById("cel-title"),
    celStars: document.getElementById("cel-stars"),
    celMessage: document.getElementById("cel-message"),
    celGemReward: document.getElementById("cel-gem-reward"),
    celBonusBanner: document.getElementById("cel-bonus-banner"),
    celBonusIcon: document.getElementById("cel-bonus-icon"),
    celBonusName: document.getElementById("cel-bonus-name"),
    celStat1Label: document.getElementById("cel-stat1-label"),
    celStat1Val: document.getElementById("cel-stat1-val"),
    celStat2Label: document.getElementById("cel-stat2-label"),
    celStat2Val: document.getElementById("cel-stat2-val"),
    btnCelReplay: document.getElementById("btn-cel-replay"),
    btnCelNext: document.getElementById("btn-cel-next"),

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
    return VocabData.shuffle(VocabData.QUEST_POOL).slice(0, 3).map((q) => ({ id: q.id, claimed: false }));
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          ...defaultProgress,
          mastery: {},
          bossCleared: {},
          ownedItems: [...defaultProgress.ownedItems],
          equipped: { ...defaultProgress.equipped },
          questStats: { ...defaultProgress.questStats },
          quests: pickFreshQuests(),
        };
      }
      const parsed = JSON.parse(raw);
      let quests = Array.isArray(parsed.quests)
        ? parsed.quests.filter((q) => VocabData.QUEST_POOL.some((d) => d.id === q.id))
        : [];
      if (quests.length !== 3) quests = pickFreshQuests();
      return {
        ...defaultProgress,
        ...parsed,
        difficulty: DIFF_META[parsed.difficulty] ? parsed.difficulty : "explorer",
        mastery: { ...(parsed.mastery || {}) },
        bossCleared: { ...(parsed.bossCleared || {}) },
        ownedItems: Array.from(new Set([...defaultProgress.ownedItems, ...(parsed.ownedItems || [])])),
        equipped: { ...defaultProgress.equipped, ...(parsed.equipped || {}) },
        questStats: { ...defaultProgress.questStats, ...(parsed.questStats || {}) },
        quests,
      };
    } catch (_) {
      return { ...defaultProgress, quests: pickFreshQuests() };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function getDiff() {
    return DIFF_META[progress.difficulty] || DIFF_META.explorer;
  }

  function getMasteredCount() {
    return Object.values(progress.mastery).filter((v) => v >= 1).length;
  }

  function markWordMastery(word, correct) {
    const cur = progress.mastery[word] || 0;
    if (correct) progress.mastery[word] = Math.min(3, cur + 1);
    else if (cur > 0) progress.mastery[word] = Math.max(0, cur - 1);
  }

  function addGems(amount) {
    if (!amount || amount <= 0) return;
    progress.gems = (progress.gems || 0) + amount;
    els.totalGems.textContent = String(progress.gems);
    els.boutiqueGems.textContent = String(progress.gems);
  }

  function addXp(amount) {
    if (!amount || amount <= 0) return;
    progress.xp = (progress.xp || 0) + amount;
  }

  function recordQuest(metric, delta = 1, setMax = false) {
    if (!progress.questStats) progress.questStats = {};
    if (setMax) progress.questStats[metric] = Math.max(progress.questStats[metric] || 0, delta);
    else progress.questStats[metric] = (progress.questStats[metric] || 0) + delta;
  }

  function getShopItem(id) {
    return VocabData.SHOP_ITEMS.find((i) => i.id === id) || null;
  }

  function renderDressedPet(el) {
    if (!el) return;
    const hat = getShopItem(progress.equipped.hat);
    const gear = getShopItem(progress.equipped.gear);
    const aura = progress.equipped.aura || "aura-none";
    el.classList.remove("aura-mint", "aura-gold", "aura-rainbow", "aura-galaxy");
    if (aura !== "aura-none") el.classList.add(aura);

    const hatHtml = hat && !hat.free ? `<span class="pet-hat">${hat.icon}</span>` : "";
    const gearHtml = gear && !gear.free ? `<span class="pet-gear">${gear.icon}</span>` : "";
    el.innerHTML = `${hatHtml}<span class="pet-core">${progress.pet}</span>${gearHtml}`;
  }

  function renderPetPicker() {
    const extras = VocabData.SHOP_ITEMS.filter(
      (i) => i.slot === "pet" && progress.ownedItems.includes(i.id)
    ).map((i) => ({ icon: i.icon, name: i.name }));
    const allPets = BASE_PETS.concat(extras);
    els.petPicker.innerHTML = "";
    allPets.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pet-choice${p.icon === progress.pet ? " active" : ""}`;
      btn.textContent = p.icon;
      btn.title = p.name;
      btn.addEventListener("click", () => {
        progress.pet = p.icon;
        progress.petName = p.name;
        saveProgress();
        syncUI();
        VocabAudio.playCorrect(2);
        VocabAudio.speak(`Hi! I am ${p.name}!`);
      });
      els.petPicker.appendChild(btn);
    });
  }

  function syncUI() {
    els.totalGems.textContent = String(progress.gems || 0);
    els.boutiqueGems.textContent = String(progress.gems || 0);
    els.masteredCount.textContent = String(getMasteredCount());
    els.blitzBestScore.textContent = String(progress.bestBlitz || 0);

    const { cur, next } = VocabData.getRank(progress.xp || 0);
    els.rankBadge.textContent = `${cur.icon} ${cur.title}`;
    els.boutiqueRankLabel.textContent = `${cur.icon} ${cur.title}`;
    if (next) {
      const pct = Math.min(100, Math.round(((progress.xp - cur.minXp) / Math.max(1, next.minXp - cur.minXp)) * 100));
      els.xpFill.style.width = `${Math.max(6, pct)}%`;
      els.xpLabel.textContent = `${progress.xp} / ${next.minXp} XP`;
    } else {
      els.xpFill.style.width = "100%";
      els.xpLabel.textContent = `${progress.xp} XP • MAX!`;
    }

    const chests = progress.chests || 0;
    els.chestCount.textContent = String(chests);
    els.boutiqueChestCount.textContent = String(chests);
    els.btnOpenChest.classList.toggle("hidden", chests <= 0);
    els.btnFreeChest.classList.toggle("hidden", chests <= 0);

    const diff = getDiff();
    els.diffIcon.textContent = diff.icon;
    els.diffLabel.textContent = diff.label;
    els.btnDiff.classList.toggle("scholar-on", progress.difficulty === "scholar");
    els.btnDiff.classList.toggle("pro-on", progress.difficulty === "pro");

    els.btnVoice.classList.toggle("active", progress.voice);
    els.btnVoice.textContent = progress.voice ? "🗣️" : "🤫";
    VocabAudio.setVoice(progress.voice);

    els.btnSound.classList.toggle("active", progress.sound);
    els.btnSound.textContent = progress.sound ? "🔊" : "🔇";
    VocabAudio.setSound(progress.sound);

    els.petNameLabel.textContent = progress.petName;
    els.boutiquePetTitle.textContent = progress.petName;

    renderPetPicker();
    [els.heroPetBtn, els.playPet, els.boutiquePetPreview, els.celPet].forEach(renderDressedPet);
  }

  function switchView(name) {
    if (currentView === "play" && name !== "play") stopBossTimer();
    if (currentView === "blitz" && name !== "blitz") stopBlitz();

    currentView = name;
    Object.keys(views).forEach((k) => views[k].classList.toggle("active", k === name));
    document.querySelectorAll(".mode-tab").forEach((t) => {
      const target = t.dataset.view;
      t.classList.toggle("active", target === name || (name === "play" && target === "map"));
    });

    if (name === "map") {
      renderQuests();
      renderWorldsGrid();
    } else if (name === "memory") {
      if (!memCards.length) startMemoryGame();
    } else if (name === "album") {
      renderAlbum();
    } else if (name === "boutique") {
      renderBoutique();
    }
  }

  // ---------- QUESTS ----------
  function renderQuests() {
    els.questsGrid.innerHTML = "";
    (progress.quests || []).forEach((qState, idx) => {
      const def = VocabData.QUEST_POOL.find((d) => d.id === qState.id);
      if (!def) return;
      const val = Math.min(def.target, progress.questStats[def.metric] || 0);
      const isDone = val >= def.target;
      const pct = Math.round((val / def.target) * 100);

      const card = document.createElement("div");
      card.className = `quest-item${qState.claimed ? " claimed" : isDone ? " ready" : ""}`;
      const action = qState.claimed
        ? `<span class="quest-reward-tag">Done ✅</span>`
        : isDone
        ? `<button type="button" class="quest-claim-btn">Claim +${def.reward} 💎</button>`
        : `<span class="quest-reward-tag">+${def.reward} 💎</span>`;

      card.innerHTML = `
        <div class="quest-left">
          <span class="quest-icon">${def.icon}</span>
          <div>
            <div class="quest-title">${def.title}</div>
            <div class="quest-bar-track"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
            <div class="quest-progress-txt">${val} / ${def.target}</div>
          </div>
        </div>
        ${action}
      `;
      const btn = card.querySelector(".quest-claim-btn");
      if (btn) btn.addEventListener("click", () => claimQuest(idx, def));
      els.questsGrid.appendChild(card);
    });
  }

  function claimQuest(idx, def) {
    progress.quests[idx].claimed = true;
    addGems(def.reward);
    addXp(25);
    VocabAudio.playGemChime();
    launchConfetti(45);

    if (progress.quests.every((q) => q.claimed)) {
      progress.chests = (progress.chests || 0) + 1;
      progress.quests = pickFreshQuests();
      progress.questStats = { ...defaultProgress.questStats };
      VocabAudio.speak("Woohoo! All quests finished! You won a Mystery Treasure Chest!");
    }
    saveProgress();
    syncUI();
    renderQuests();
  }

  // ---------- WORLDS MAP ----------
  function getRecommendedWorld() {
    const first = VocabData.WORLDS.find((w) => !progress.bossCleared[w.id]);
    return first || VocabData.WORLDS[VocabData.WORLDS.length - 1];
  }

  function renderWorldsGrid() {
    els.worldsGrid.innerHTML = "";
    VocabData.WORLDS.forEach((world) => {
      const learned = world.words.filter((w) => (progress.mastery[w.word] || 0) >= 1).length;
      const pct = Math.round((learned / world.words.length) * 100);
      const bossWon = Boolean(progress.bossCleared[world.id]);

      const badgeClass =
        world.gradeCode === "G2+" ? "g2plus" : world.gradeCode === "G2" ? "g2" : "";

      const card = document.createElement("div");
      card.className = `world-card${bossWon ? " boss-cleared" : ""}`;
      card.innerHTML = `
        <div class="world-card-top">
          <div class="world-title-pair">
            <div class="world-icon">${world.icon}</div>
            <div>
              <div class="world-name">${world.num}. ${world.name}</div>
            </div>
          </div>
          <span class="grade-badge ${badgeClass}">${world.grade}</span>
        </div>
        <div class="world-desc">${world.desc}</div>
        <div class="world-mastery-row">
          <span>${learned} / ${world.words.length} learned</span>
          <div class="world-mastery-track"><div class="world-mastery-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="world-actions">
          <button type="button" class="world-play-btn">▶ Play Adventure</button>
          <button type="button" class="world-boss-btn${bossWon ? " won" : ""}">${world.bossEmoji} ${bossWon ? "Boss Crown 👑" : "Boss Quiz"}</button>
        </div>
      `;

      card.querySelector(".world-play-btn").addEventListener("click", () => startWorldSession(world.id, false));
      card.querySelector(".world-boss-btn").addEventListener("click", () => startWorldSession(world.id, true));
      els.worldsGrid.appendChild(card);
    });
  }

  // ---------- WORLD ADVENTURE & BOSS QUIZ ENGINE ----------
  function stopBossTimer() {
    if (bossTimerInterval) {
      clearInterval(bossTimerInterval);
      bossTimerInterval = null;
    }
  }

  function buildRoundQuestions(world, boss) {
    // Prioritize unmastered words, shuffled among equal mastery levels!
    const sorted = VocabData.shuffle(world.words).sort(
      (a, b) => (progress.mastery[a.word] || 0) - (progress.mastery[b.word] || 0)
    );
    const count = boss ? 8 : 7;
    const picked = sorted.slice(0, count);

    // Mix all 4 fun question types so it NEVER feels repetitive!
    const types = boss
      ? ["listen", "story", "riddle", "spell", "story", "riddle", "spell", "listen"]
      : ["listen", "story", "riddle", "spell", "story", "listen", "spell"];

    return picked.map((item, idx) => ({
      item,
      type: types[idx % types.length],
    }));
  }

  function startWorldSession(worldId, boss = false) {
    stopBossTimer();
    activeWorld = VocabData.findWorld(worldId);
    isBossMode = boss;
    questions = buildRoundQuestions(activeWorld, boss);
    qIndex = 0;
    qAnswered = false;
    correctCount = 0;
    streak = 0;
    bestStreak = 0;
    sessionGems = 0;
    hearts = 3;

    els.celModal.classList.add("hidden");
    els.playWorldBadge.textContent = boss ? `${activeWorld.bossEmoji} BOSS QUIZ` : `${activeWorld.grade}`;
    els.playWorldTitle.textContent = boss ? activeWorld.bossName : activeWorld.name;

    const diff = getDiff();
    els.playModePill.classList.toggle("hidden", diff.mult === 1);
    els.playModePill.textContent = `${diff.icon} ${diff.label}`;

    els.streakCount.textContent = "0";
    els.sessionGems.textContent = "0";

    const useHearts = boss || progress.difficulty === "pro";
    els.playHearts.classList.toggle("hidden", !useHearts || boss);

    if (boss) {
      els.bossBanner.classList.remove("hidden");
      els.bossAvatar.textContent = activeWorld.bossEmoji;
      els.bossName.textContent = activeWorld.bossName;
      bossTimeLeft = 90;
      els.bossTimer.textContent = String(bossTimeLeft);
      updateQuizHeartsUI();
      bossTimerInterval = setInterval(() => {
        bossTimeLeft -= 1;
        if (bossTimeLeft <= 0) {
          bossTimeLeft = 20;
          els.petBubble.textContent = "✨ Story Magic Boost! +20 more seconds — keep going!";
          VocabAudio.playGemChime();
        }
        els.bossTimer.textContent = String(bossTimeLeft);
      }, 1000);
    } else {
      els.bossBanner.classList.add("hidden");
      updateQuizHeartsUI();
    }

    switchView("play");
    renderCurrentQuestion();
  }

  function updateQuizHeartsUI() {
    const str = "❤️".repeat(Math.max(0, hearts)) + "🤍".repeat(Math.max(0, 3 - hearts));
    els.bossHearts.textContent = str;
    els.playHearts.textContent = str;
  }

  function pickDistractors(targetItem, count) {
    const sameWorld = VocabData.shuffle(activeWorld.words.filter((w) => w.word !== targetItem.word));
    const result = sameWorld.slice(0, count);
    if (result.length < count) {
      const others = VocabData.shuffle(
        VocabData.getAllWords().filter((w) => w.word !== targetItem.word && !result.some((r) => r.word === w.word))
      );
      result.push(...others.slice(0, count - result.length));
    }
    return VocabData.shuffle([targetItem, ...result]);
  }

  function renderCurrentQuestion() {
    const q = questions[qIndex];
    if (!q) return;
    qAnswered = false;
    els.feedbackBar.classList.add("hidden");
    els.feedbackBar.classList.remove("gentle-miss");

    const pct = Math.round((qIndex / questions.length) * 100);
    els.playProgressFill.style.width = `${pct}%`;
    els.playProgressText.textContent = `${qIndex} / ${questions.length}`;

    const item = q.item;
    const isPro = progress.difficulty === "pro";

    if (q.type === "listen") {
      els.questionTypeTag.textContent = "🎧 Listen & Pick";
      els.qVisual.textContent = isPro ? "🎧" : item.emoji;
      els.qText.textContent = isPro
        ? "Listen to the word and choose the exact English match!"
        : `Listen and pick the word: "${item.hint}"`;
      els.petBubble.textContent = "Tap 🔊 Hear Word or 🐢 Slow Voice anytime!";
      renderMultipleChoices(item, !isPro);
      VocabAudio.speak(item.word);
    } else if (q.type === "story") {
      els.questionTypeTag.textContent = "📖 Fill the Story Blank";
      els.qVisual.textContent = isPro ? "📖" : item.emoji;
      els.qText.innerHTML = item.sentence.replace("___", '<span class="q-blank">_____</span>');
      els.petBubble.textContent = "Which vocabulary word completes this sentence?";
      renderMultipleChoices(item, !isPro);
      VocabAudio.speak(item.sentence.replace("___", "blank"));
    } else if (q.type === "riddle") {
      els.questionTypeTag.textContent = "💡 Word Riddle";
      els.qVisual.textContent = isPro ? "❓" : item.emoji;
      els.qText.textContent = `"${item.hint}"`;
      els.petBubble.textContent = "Read the riddle clue and pick the matching word!";
      renderMultipleChoices(item, !isPro);
      VocabAudio.speak(item.hint);
    } else {
      els.questionTypeTag.textContent = "🔤 Spell the Word!";
      els.qVisual.textContent = item.emoji;
      els.qText.textContent = `"${item.hint}"`;
      els.petBubble.textContent = "Tap the letter tiles OR type on your keyboard to spell it!";
      renderSpellScramble(item);
      VocabAudio.speak(item.word);
    }
  }

  function renderMultipleChoices(targetItem, showEmojis) {
    els.spellArea.classList.add("hidden");
    els.choicesGrid.classList.remove("hidden");
    els.choicesGrid.innerHTML = "";

    const numChoices = getDiff().choices;
    const options = pickDistractors(targetItem, numChoices - 1);

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.dataset.word = opt.word;
      btn.innerHTML = `${showEmojis ? `<span class="choice-emoji">${opt.emoji}</span>` : ""}<span class="choice-word">${opt.word}</span>`;
      btn.addEventListener("click", () => handleChoiceClick(btn, opt.word === targetItem.word, targetItem));
      els.choicesGrid.appendChild(btn);
    });
  }

  function handleChoiceClick(btn, isCorrect, targetItem) {
    if (qAnswered) return;
    qAnswered = true;

    els.choicesGrid.querySelectorAll(".choice-btn").forEach((b) => {
      b.disabled = true;
      if (b.dataset.word === targetItem.word) b.classList.add("correct");
    });

    if (!isCorrect) btn.classList.add("wrong");
    finishQuestion(isCorrect, targetItem, false);
  }

  // ---------- SPELL SCRAMBLE (CLICK TILES OR TYPE ON KEYBOARD!) ----------
  function renderSpellScramble(item) {
    els.choicesGrid.classList.add("hidden");
    els.spellArea.classList.remove("hidden");

    const letters = item.word.toUpperCase().split("");
    // Shuffle letters, avoiding exact starting order for words >= 4 letters
    let scrambled = VocabData.shuffle(letters);
    if (letters.length >= 4 && scrambled.join("") === letters.join("")) {
      scrambled = scrambled.reverse();
    }

    spellTiles = scrambled.map((ch, idx) => ({ id: idx, ch }));
    spellSelected = [];

    // In Explorer mode, pre-fill the very first letter as a helpful nudge!
    if (progress.difficulty === "explorer" && letters.length >= 5) {
      const firstTileIdx = spellTiles.findIndex((t) => t.ch === letters[0]);
      if (firstTileIdx !== -1) spellSelected.push(firstTileIdx);
    }

    drawSpellBoard();
  }

  function drawSpellBoard() {
    const item = questions[qIndex].item;
    const len = item.word.length;

    els.spellSlots.innerHTML = "";
    for (let i = 0; i < len; i++) {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "spell-slot";
      if (i < spellSelected.length) {
        const tile = spellTiles[spellSelected[i]];
        slot.textContent = tile.ch;
        slot.classList.add("filled");
        slot.addEventListener("click", () => {
          if (qAnswered) return;
          spellSelected.splice(i, 1);
          VocabAudio.playTap();
          drawSpellBoard();
        });
      }
      els.spellSlots.appendChild(slot);
    }

    els.spellTiles.innerHTML = "";
    spellTiles.forEach((tile, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spell-tile";
      btn.textContent = tile.ch;
      btn.disabled = spellSelected.includes(idx) || qAnswered;
      btn.addEventListener("click", () => pickSpellTile(idx));
      els.spellTiles.appendChild(btn);
    });
  }

  function pickSpellTile(tileIdx) {
    if (qAnswered) return;
    const item = questions[qIndex].item;
    if (spellSelected.includes(tileIdx) || spellSelected.length >= item.word.length) return;

    spellSelected.push(tileIdx);
    VocabAudio.playTap();
    drawSpellBoard();

    if (spellSelected.length === item.word.length) {
      const attempt = spellSelected.map((i) => spellTiles[i].ch).join("").toLowerCase();
      if (attempt === item.word.toLowerCase()) {
        qAnswered = true;
        els.spellSlots.querySelectorAll(".spell-slot").forEach((s) => s.classList.add("correct"));
        finishQuestion(true, item, true);
      } else {
        VocabAudio.playWrong();
        els.petBubble.textContent = `Almost! "${attempt}" isn't quite right — tap a letter to fix or use 💡 Hint!`;
        els.spellSlots.style.animation = "wiggle 0.3s ease";
        setTimeout(() => {
          els.spellSlots.style.animation = "";
        }, 320);
      }
    }
  }

  function giveSpellHint() {
    if (qAnswered) return;
    const item = questions[qIndex].item;
    const target = item.word.toUpperCase();
    // Find first mismatched or unfilled slot
    let pos = 0;
    while (pos < spellSelected.length && spellTiles[spellSelected[pos]].ch === target[pos]) {
      pos += 1;
    }
    spellSelected = spellSelected.slice(0, pos);
    const neededChar = target[pos];
    if (!neededChar) return;
    const matchIdx = spellTiles.findIndex((t, idx) => t.ch === neededChar && !spellSelected.includes(idx));
    if (matchIdx !== -1) pickSpellTile(matchIdx);
  }

  function finishQuestion(isCorrect, item, wasSpelled) {
    const diff = getDiff();
    markWordMastery(item.word, isCorrect);

    if (isCorrect) {
      correctCount += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      const gain = (wasSpelled ? 4 : 3) * diff.mult;
      sessionGems += gain;
      addGems(gain);
      addXp(8 * diff.mult);

      recordQuest("correctAnswers", 1);
      recordQuest("bestStreak", streak, true);
      if (wasSpelled) recordQuest("wordsSpelled", 1);

      VocabAudio.playCorrect(streak);
      VocabAudio.speak(item.word);
      els.petBubble.textContent = `Awesome!! +${gain} 💎 Gems!`;
      els.feedbackBar.classList.remove("gentle-miss");
      els.feedbackContent.innerHTML = `✨ <strong>${item.emoji} ${item.word}</strong> (${item.syl}) — <em>${item.hint}</em>`;
    } else {
      streak = 0;
      VocabAudio.playWrong();
      VocabAudio.speak(item.word);
      els.petBubble.textContent = `Good try! Now you'll remember "${item.word}"!`;
      els.feedbackBar.classList.add("gentle-miss");
      els.feedbackContent.innerHTML = `💡 The word is <strong>${item.emoji} ${item.word}</strong> (${item.syl}) — <em>${item.hint}</em>`;

      if (isBossMode || progress.difficulty === "pro") {
        hearts -= 1;
        updateQuizHeartsUI();
        if (hearts <= 0) {
          saveProgress();
          syncUI();
          setTimeout(showOutOfHeartsModal, 500);
          return;
        }
      }
    }

    els.streakCount.textContent = String(streak);
    els.sessionGems.textContent = String(sessionGems);
    els.playProgressFill.style.width = `${Math.round(((qIndex + 1) / questions.length) * 100)}%`;
    els.playProgressText.textContent = `${qIndex + 1} / ${questions.length}`;
    els.btnNextQuestion.textContent = qIndex + 1 >= questions.length ? "Finish! 🎉" : "Next ➡";
    els.feedbackBar.classList.remove("hidden");

    saveProgress();
    syncUI();
  }

  function advanceQuestion() {
    if (!qAnswered) return;
    qIndex += 1;
    if (qIndex >= questions.length) completeWorldSession();
    else renderCurrentQuestion();
  }

  function showOutOfHeartsModal() {
    stopBossTimer();
    modalMode = "retry";
    els.celTitle.textContent = "❤️ Out of Hearts! Good Try!";
    els.celStars.textContent = "🤍🤍🤍";
    els.celMessage.textContent = "You still kept every gem you earned — want to try again?";
    els.celGemReward.textContent = `+${sessionGems} 💎 Gems Kept!`;
    els.celBonusBanner.classList.add("hidden");
    els.celStat1Label.textContent = "Answered";
    els.celStat1Val.textContent = `${correctCount} / ${questions.length}`;
    els.celStat2Label.textContent = "Best Streak";
    els.celStat2Val.textContent = String(bestStreak);
    els.btnCelReplay.textContent = "🔁 Try Again";
    els.btnCelNext.textContent = "🗺️ Back to Worlds";
    els.celModal.classList.remove("hidden");
  }

  function completeWorldSession() {
    stopBossTimer();
    modalMode = "world";
    const diff = getDiff();
    const ratio = correctCount / Math.max(1, questions.length);
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : 1;

    let bonus = (isBossMode ? 35 : 15) * diff.mult;
    if (progress.difficulty === "pro") recordQuest("proRounds", 1);
    if (isBossMode) {
      progress.bossCleared[activeWorld.id] = true;
      progress.chests = (progress.chests || 0) + 1;
      recordQuest("bossWins", 1);
    }

    addGems(bonus);
    addXp((isBossMode ? 55 : 25) * diff.mult);
    saveProgress();
    syncUI();

    VocabAudio.playWinFanfare();
    VocabAudio.speak(isBossMode ? `Woohoo! You beat ${activeWorld.bossName}!` : `Hooray! You finished ${activeWorld.name}!`);
    launchConfetti(isBossMode ? 130 : 90);

    els.celTitle.textContent = isBossMode
      ? `👑 Boss Crown! ${activeWorld.bossName}!`
      : `Hooray! ${activeWorld.name} Complete!`;
    els.celStars.textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
    els.celMessage.textContent = isBossMode
      ? `${progress.petName} is cheering! You unlocked a FREE 🎁 Mystery Chest!`
      : `You've now learned ${getMasteredCount()} out of 150 English words!`;
    els.celGemReward.textContent = `+${sessionGems + bonus} 💎 Magic Gems!`;

    if (isBossMode) {
      els.celBonusIcon.textContent = "🎁";
      els.celBonusName.textContent = "Free Mystery Chest Ready!";
      els.celBonusBanner.classList.remove("hidden");
    } else {
      els.celBonusBanner.classList.add("hidden");
    }

    els.celStat1Label.textContent = "Score";
    els.celStat1Val.textContent = `${correctCount} / ${questions.length}`;
    els.celStat2Label.textContent = "Best Streak";
    els.celStat2Val.textContent = String(bestStreak);
    els.btnCelReplay.textContent = "🔁 Play Again (New Mix!)";
    els.btnCelNext.textContent = isBossMode ? "🗺️ Next World ➡" : `${activeWorld.bossEmoji} Try Boss Quiz!`;
    els.celModal.classList.remove("hidden");
  }

  // ---------- MEMORY FLIP MATCH ----------
  function populateWorldSelectors() {
    const optsHtml =
      `<option value="all">🌈 All Worlds Mix</option>` +
      VocabData.WORLDS.map((w) => `<option value="${w.id}">${w.icon} ${w.num}. ${w.name} (${w.grade})</option>`).join("");
    els.memWorldSelect.innerHTML = optsHtml;
    els.albumWorldFilter.innerHTML = optsHtml;
  }

  function startMemoryGame() {
    const selectedWorld = els.memWorldSelect.value || "all";
    const pool =
      selectedWorld === "all"
        ? VocabData.getAllWords()
        : VocabData.findWorld(selectedWorld).words;

    const chosen = VocabData.shuffle(pool).slice(0, memSize);
    memCards = [];
    chosen.forEach((item) => {
      memCards.push({ pairId: item.word, kind: "pic", item, flipped: false, matched: false });
      memCards.push({ pairId: item.word, kind: "word", item, flipped: false, matched: false });
    });
    memCards = VocabData.shuffle(memCards);
    memFlipped = [];
    memMatchedPairs = 0;
    memMoves = 0;
    memLocked = false;

    els.memMatches.textContent = "0";
    els.memTotal.textContent = String(chosen.length);
    els.memMoves.textContent = "0";
    els.memoryGrid.classList.toggle("cols-5", memSize >= 10);
    renderMemoryGrid();
  }

  function renderMemoryGrid() {
    els.memoryGrid.innerHTML = "";
    memCards.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mem-card${card.flipped ? " flipped" : ""}${card.matched ? " matched" : ""}`;
      if (card.flipped || card.matched) {
        if (card.kind === "pic") {
          btn.innerHTML = `<span class="mem-pic">${card.item.emoji}</span><span class="mem-sub">${card.item.part}</span>`;
        } else {
          btn.innerHTML = `<span class="mem-word">${card.item.word}</span><span class="mem-sub">${card.item.syl}</span>`;
        }
      } else {
        btn.innerHTML = `<span class="mem-back">✨</span>`;
      }
      btn.addEventListener("click", () => flipMemoryCard(idx));
      els.memoryGrid.appendChild(btn);
    });
  }

  function flipMemoryCard(idx) {
    if (memLocked) return;
    const card = memCards[idx];
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    memFlipped.push(idx);
    VocabAudio.playFlip();
    if (card.kind === "word") VocabAudio.speak(card.item.word);
    renderMemoryGrid();

    if (memFlipped.length === 2) {
      memMoves += 1;
      els.memMoves.textContent = String(memMoves);
      const [aIdx, bIdx] = memFlipped;
      const a = memCards[aIdx];
      const b = memCards[bIdx];

      if (a.pairId === b.pairId) {
        a.matched = true;
        b.matched = true;
        memFlipped = [];
        memMatchedPairs += 1;
        els.memMatches.textContent = String(memMatchedPairs);
        markWordMastery(a.item.word, true);
        addGems(3);
        addXp(5);
        VocabAudio.playCorrect(memMatchedPairs);
        VocabAudio.speak(a.item.word);
        renderMemoryGrid();

        if (memMatchedPairs >= memCards.length / 2) {
          finishMemoryGame();
        }
      } else {
        memLocked = true;
        setTimeout(() => {
          a.flipped = false;
          b.flipped = false;
          memFlipped = [];
          memLocked = false;
          renderMemoryGrid();
        }, 780);
      }
    }
  }

  function finishMemoryGame() {
    modalMode = "memory";
    const bonus = memSize === 10 ? 35 : memSize === 8 ? 25 : 18;
    addGems(bonus);
    addXp(30);
    recordQuest("memoryWins", 1);
    saveProgress();
    syncUI();

    VocabAudio.playWinFanfare();
    launchConfetti(100);

    els.celTitle.textContent = "🃏 Memory Master!";
    els.celStars.textContent = "⭐⭐⭐";
    els.celMessage.textContent = `You matched all ${memMatchedPairs} English vocabulary pairs!`;
    els.celGemReward.textContent = `+${bonus + memMatchedPairs * 3} 💎 Magic Gems!`;
    els.celBonusBanner.classList.add("hidden");
    els.celStat1Label.textContent = "Pairs";
    els.celStat1Val.textContent = String(memMatchedPairs);
    els.celStat2Label.textContent = "Moves";
    els.celStat2Val.textContent = String(memMoves);
    els.btnCelReplay.textContent = "🔀 Play Again";
    els.btnCelNext.textContent = "👑 Open Boutique";
    els.celModal.classList.remove("hidden");
  }

  // ---------- WORD BLITZ (ESCALATING WAVE SPEED CHALLENGE) ----------
  function getBlitzPoolForWave(wave) {
    const all = VocabData.getAllWords();
    if (wave === 1) return all.filter((w) => w.gradeCode === "K");
    if (wave === 2) return all.filter((w) => w.gradeCode === "K" || w.gradeCode === "G1");
    if (wave === 3) return all.filter((w) => w.gradeCode === "G1" || w.gradeCode === "G2");
    return all.filter((w) => w.gradeCode === "G2" || w.gradeCode === "G2+");
  }

  function startBlitz() {
    stopBlitz();
    blitzRunning = true;
    blitzWave = 1;
    blitzScore = 0;
    blitzHearts = 3;
    blitzLocked = false;

    els.celModal.classList.add("hidden");
    els.blitzIdle.classList.add("hidden");
    els.blitzActive.classList.remove("hidden");
    els.btnBlitzStart.textContent = "⏹ Stop";
    updateBlitzStatsUI();
    nextBlitzQuestion();
  }

  function stopBlitz() {
    blitzRunning = false;
    if (blitzInterval) clearInterval(blitzInterval);
    blitzInterval = null;
    els.btnBlitzStart.textContent = "▶ Start Blitz!";
    els.blitzActive.classList.add("hidden");
    els.blitzIdle.classList.remove("hidden");
  }

  function updateBlitzStatsUI() {
    els.blitzWave.textContent = String(blitzWave);
    els.blitzScore.textContent = String(blitzScore);
    els.blitzHearts.textContent = "❤️".repeat(Math.max(0, blitzHearts)) + "🤍".repeat(Math.max(0, 3 - blitzHearts));
  }

  function nextBlitzQuestion() {
    if (!blitzRunning) return;
    if (blitzInterval) clearInterval(blitzInterval);
    blitzLocked = false;

    const pool = getBlitzPoolForWave(blitzWave);
    const target = pool[Math.floor(Math.random() * pool.length)];
    blitzCurrent = target;

    const distractors = VocabData.shuffle(pool.filter((w) => w.word !== target.word)).slice(0, 3);
    const choices = VocabData.shuffle([target, ...distractors]);

    const useSentence = blitzWave >= 2 && Math.random() < 0.55;
    els.blitzQTag.textContent = `🌊 Wave ${blitzWave} • ${target.gradeCode}`;
    els.blitzVisual.textContent = blitzWave >= 4 ? "⚡" : target.emoji;
    els.blitzPrompt.innerHTML = useSentence
      ? target.sentence.replace("___", '<span class="q-blank">_____</span>')
      : `"${target.hint}"`;

    VocabAudio.speak(useSentence ? target.sentence.replace("___", "blank") : target.word);

    els.blitzChoices.innerHTML = "";
    choices.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `${blitzWave <= 2 ? `<span class="choice-emoji">${opt.emoji}</span>` : ""}<span class="choice-word">${opt.word}</span>`;
      btn.addEventListener("click", () => handleBlitzChoice(btn, opt.word === target.word));
      els.blitzChoices.appendChild(btn);
    });

    blitzTimeMax = Math.max(6.5, 13 - (blitzWave - 1) * 1.4);
    blitzTimeLeft = blitzTimeMax;
    els.blitzTimer.textContent = String(Math.ceil(blitzTimeLeft));
    els.blitzTimerBar.style.width = "100%";

    blitzInterval = setInterval(() => {
      blitzTimeLeft -= 0.1;
      els.blitzTimer.textContent = String(Math.max(0, Math.ceil(blitzTimeLeft)));
      els.blitzTimerBar.style.width = `${Math.max(0, (blitzTimeLeft / blitzTimeMax) * 100)}%`;
      if (blitzTimeLeft <= 0) {
        clearInterval(blitzInterval);
        handleBlitzMiss();
      }
    }, 100);
  }

  function handleBlitzChoice(btn, isCorrect) {
    if (!blitzRunning || blitzLocked) return;
    blitzLocked = true;
    clearInterval(blitzInterval);

    if (isCorrect) {
      btn.classList.add("correct");
      blitzScore += 1;
      markWordMastery(blitzCurrent.word, true);
      recordQuest("correctAnswers", 1);
      recordQuest("bestBlitzScore", blitzScore, true);

      const newWave = 1 + Math.floor(blitzScore / 5);
      if (newWave > blitzWave) {
        blitzWave = newWave;
        launchConfetti(40);
        VocabAudio.playWinFanfare();
      } else {
        VocabAudio.playCorrect(blitzScore);
      }

      addGems(2 + blitzWave);
      addXp(6);
      if (blitzScore > (progress.bestBlitz || 0)) progress.bestBlitz = blitzScore;
      updateBlitzStatsUI();
      saveProgress();
      syncUI();
      setTimeout(nextBlitzQuestion, 420);
    } else {
      btn.classList.add("wrong");
      handleBlitzMiss();
    }
  }

  function handleBlitzMiss() {
    blitzLocked = true;
    VocabAudio.playWrong();
    blitzHearts -= 1;
    updateBlitzStatsUI();

    if (blitzHearts <= 0) {
      finishBlitz();
    } else {
      setTimeout(nextBlitzQuestion, 550);
    }
  }

  function finishBlitz() {
    stopBlitz();
    modalMode = "blitz";
    const bonus = blitzScore * 2;
    addGems(bonus);
    saveProgress();
    syncUI();

    VocabAudio.playWinFanfare();
    if (blitzScore >= 5) launchConfetti(90);

    els.celTitle.textContent = `⚡ Word Blitz Finished!`;
    els.celStars.textContent = blitzWave >= 3 ? "⭐⭐⭐" : blitzScore >= 4 ? "⭐⭐☆" : "⭐☆☆";
    els.celMessage.textContent = `You zoomed all the way to Wave ${blitzWave} with ${blitzScore} right answers!`;
    els.celGemReward.textContent = `+${bonus} 💎 Bonus Gems!`;
    els.celBonusBanner.classList.add("hidden");
    els.celStat1Label.textContent = "Blitz Score";
    els.celStat1Val.textContent = String(blitzScore);
    els.celStat2Label.textContent = "Wave Reached";
    els.celStat2Val.textContent = `Wave ${blitzWave}`;
    els.btnCelReplay.textContent = "⚡ Play Blitz Again";
    els.btnCelNext.textContent = "👑 Open Boutique";
    els.celModal.classList.remove("hidden");
  }

  // ---------- PICTURE DICTIONARY ----------
  function renderAlbum() {
    const worldId = els.albumWorldFilter.value || "all";
    let list = worldId === "all" ? VocabData.getAllWords() : VocabData.findWorld(worldId).words;
    if (albumFilter === "learned") list = list.filter((w) => (progress.mastery[w.word] || 0) >= 1);
    else if (albumFilter === "new") list = list.filter((w) => (progress.mastery[w.word] || 0) === 0);

    els.albumGrid.innerHTML = "";
    list.forEach((item) => {
      const m = progress.mastery[item.word] || 0;
      const starsHtml = [1, 2, 3].map((n) => (n <= m ? "⭐" : '<span class="dim">⭐</span>')).join("");
      const card = document.createElement("button");
      card.type = "button";
      card.className = `album-card${m >= 1 ? " mastered" : ""}`;
      card.innerHTML = `
        <div class="album-top">
          <span class="album-emoji">${item.emoji}</span>
          <span class="album-stars">${starsHtml}</span>
        </div>
        <div class="album-word">${item.word}</div>
        <div class="album-syl">${item.syl}</div>
        <div class="album-hint">${item.hint}</div>
        <div class="album-footer">
          <span class="album-part">${item.part}</span>
          <span class="album-part">🔊 Tap to hear</span>
        </div>
      `;
      card.addEventListener("click", () => {
        VocabAudio.playTap();
        const fullSentence = item.sentence.replace("___", item.word);
        VocabAudio.speak(`${item.word}. ${fullSentence}`, { force: true });
      });
      els.albumGrid.appendChild(card);
    });
  }

  // ---------- BOUTIQUE & CHESTS ----------
  function renderBoutique() {
    document.querySelectorAll(".subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.rtab === activeShopTab);
    });

    els.shopGrid.innerHTML = "";
    const items = VocabData.SHOP_ITEMS.filter((i) => i.slot === activeShopTab);
    items.forEach((item) => {
      const owned = item.free || progress.ownedItems.includes(item.id);
      const isEquipped =
        item.slot === "pet"
          ? progress.pet === item.icon
          : progress.equipped[item.slot] === item.id;

      const card = document.createElement("div");
      card.className = `shop-card${isEquipped ? " equipped" : owned ? " owned" : ""}`;
      let btnHtml = "";
      if (isEquipped) btnHtml = `<button type="button" class="shop-action-btn wearing">Wearing ✨</button>`;
      else if (owned) btnHtml = `<button type="button" class="shop-action-btn equip">${item.slot === "pet" ? "Pick Buddy" : "Wear It!"}</button>`;
      else {
        const afford = (progress.gems || 0) >= item.price;
        btnHtml = `<button type="button" class="shop-action-btn buy" ${afford ? "" : "disabled"}>Buy • ${item.price} 💎</button>`;
      }

      card.innerHTML = `
        <div class="shop-icon">${item.icon}</div>
        <div class="shop-name">${item.name}</div>
        ${btnHtml}
      `;
      card.querySelector(".shop-action-btn").addEventListener("click", () => handleShopAction(item));
      els.shopGrid.appendChild(card);
    });
  }

  function handleShopAction(item) {
    const owned = item.free || progress.ownedItems.includes(item.id);
    if (!owned) {
      if ((progress.gems || 0) < item.price) return;
      progress.gems -= item.price;
      progress.ownedItems.push(item.id);
      VocabAudio.playChestOpen();
      launchConfetti(55);
      VocabAudio.speak(`Yay! You unlocked ${item.name}!`);
    } else {
      VocabAudio.playGemChime();
    }

    if (item.slot === "pet") {
      progress.pet = item.icon;
      progress.petName = item.name;
    } else {
      progress.equipped[item.slot] = item.id;
    }
    saveProgress();
    syncUI();
    renderBoutique();
  }

  function openChestModal(useFree) {
    if (useFree) {
      if ((progress.chests || 0) <= 0) return;
      progress.chests -= 1;
    } else {
      if ((progress.gems || 0) < 35) {
        VocabAudio.playWrong();
        VocabAudio.speak("You need 35 gems for a mystery chest!");
        return;
      }
      progress.gems -= 35;
    }
    saveProgress();
    syncUI();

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
    VocabAudio.playCorrect(chestTaps * 2);

    if (chestTaps < 3) {
      const left = 3 - chestTaps;
      els.chestTapsDots.textContent = "💥 ".repeat(chestTaps) + "✨ ".repeat(left);
      els.chestPrompt.textContent = left === 1 ? "One more tap!! 🎉" : "Keep tapping! Almost open! ✨";
      return;
    }

    chestOpened = true;
    els.chestTapBtn.classList.add("hidden");
    els.chestTapsDots.classList.add("hidden");
    els.chestPrompt.textContent = "WOOHOO! Look what was inside!";

    const locked = VocabData.SHOP_ITEMS.filter((i) => !i.free && !progress.ownedItems.includes(i.id));
    if (locked.length > 0 && Math.random() < 0.78) {
      const prize = locked[Math.floor(Math.random() * locked.length)];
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
      VocabAudio.speak(`Wow! You unlocked ${prize.name}!`);
    } else {
      const jackpot = 45 + Math.floor(Math.random() * 20);
      addGems(jackpot);
      els.chestPrizeIcon.textContent = "💎";
      els.chestPrizeName.textContent = `+${jackpot} Magic Gems Jackpot!`;
      els.chestPrizeDesc.textContent = "Spend your shiny gems in the Boutique!";
      VocabAudio.speak(`Jackpot! ${jackpot} magic gems!`);
    }

    VocabAudio.playChestOpen();
    launchConfetti(120);
    saveProgress();
    syncUI();
    if (currentView === "boutique") renderBoutique();
    els.chestPrizeBox.classList.remove("hidden");
  }

  // ---------- CONFETTI ----------
  function launchConfetti(count = 90) {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#24c39b", "#7d66ff", "#ff6fb5", "#ffb830", "#48b8ff", "#ff7b7b"];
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
      if (alive && frames < 150) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(draw);
  }

  // ---------- KEYBOARD SUPPORT (SPELLING & ENTER TO CONTINUE) ----------
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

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
      } else if (e.key === "Escape") {
        els.celModal.classList.add("hidden");
        switchView("map");
      }
      return;
    }

    if (currentView !== "play") return;

    if (qAnswered && e.key === "Enter") {
      e.preventDefault();
      advanceQuestion();
      return;
    }

    const q = questions[qIndex];
    if (q && q.type === "spell" && !qAnswered) {
      if (e.key === "Backspace") {
        e.preventDefault();
        if (spellSelected.length > 0) {
          spellSelected.pop();
          VocabAudio.playTap();
          drawSpellBoard();
        }
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        const matchIdx = spellTiles.findIndex((t, idx) => t.ch === upper && !spellSelected.includes(idx));
        if (matchIdx !== -1) pickSpellTile(matchIdx);
      }
    }
  });

  // ---------- EVENT WIRING ----------
  function bindEvents() {
    els.btnHome.addEventListener("click", () => switchView("map"));
    els.btnBackMap.addEventListener("click", () => switchView("map"));
    els.heroPetBtn.addEventListener("click", () => switchView("boutique"));

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.btnPlayNext.addEventListener("click", () => startWorldSession(getRecommendedWorld().id, false));
    els.btnOpenBlitz.addEventListener("click", () => switchView("blitz"));
    els.btnOpenMemory.addEventListener("click", () => switchView("memory"));

    els.btnDiff.addEventListener("click", () => {
      const order = ["explorer", "scholar", "pro"];
      progress.difficulty = order[(order.indexOf(progress.difficulty) + 1) % order.length];
      saveProgress();
      syncUI();
      VocabAudio.playCorrect(order.indexOf(progress.difficulty) * 2 + 1);
      VocabAudio.speak(`${getDiff().label} mode!`);
    });

    els.btnVoice.addEventListener("click", () => {
      progress.voice = !progress.voice;
      saveProgress();
      syncUI();
    });

    els.btnSound.addEventListener("click", () => {
      progress.sound = !progress.sound;
      saveProgress();
      syncUI();
    });

    // Quiz speech & controls
    els.btnSpeakNormal.addEventListener("click", () => {
      const q = questions[qIndex];
      if (!q) return;
      VocabAudio.speak(q.type === "story" ? q.item.sentence.replace("___", "blank") : q.item.word, { force: true });
    });

    els.btnSpeakSlow.addEventListener("click", () => {
      const q = questions[qIndex];
      if (!q) return;
      VocabAudio.speak(q.item.word, { slow: true, force: true });
    });

    els.btnSpellHint.addEventListener("click", giveSpellHint);
    els.btnSpellClear.addEventListener("click", () => {
      if (qAnswered) return;
      spellSelected = [];
      VocabAudio.playTap();
      drawSpellBoard();
    });
    els.btnNextQuestion.addEventListener("click", advanceQuestion);

    // Memory controls
    els.memWorldSelect.addEventListener("change", startMemoryGame);
    document.querySelectorAll("[data-msize]").forEach((btn) => {
      btn.addEventListener("click", () => {
        memSize = Number(btn.dataset.msize) || 6;
        document.querySelectorAll("[data-msize]").forEach((b) => b.classList.toggle("active", b === btn));
        startMemoryGame();
      });
    });
    els.btnMemRestart.addEventListener("click", startMemoryGame);

    // Blitz controls
    els.btnBlitzStart.addEventListener("click", () => (blitzRunning ? stopBlitz() : startBlitz()));
    els.btnBlitzStartBig.addEventListener("click", startBlitz);
    els.btnBlitzSpeak.addEventListener("click", () => {
      if (blitzCurrent) VocabAudio.speak(blitzCurrent.word, { force: true });
    });

    // Album controls
    els.albumWorldFilter.addEventListener("change", renderAlbum);
    document.querySelectorAll("[data-afilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        albumFilter = btn.dataset.afilter;
        document.querySelectorAll("[data-afilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAlbum();
      });
    });

    // Boutique & Chest controls
    document.querySelectorAll(".subtab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeShopTab = b.dataset.rtab;
        renderBoutique();
      });
    });

    els.btnOpenChest.addEventListener("click", () => openChestModal(true));
    els.btnFreeChest.addEventListener("click", () => openChestModal(true));
    els.btnBuyChest.addEventListener("click", () => openChestModal(false));
    els.chestTapBtn.addEventListener("click", tapTreasureChest);
    els.btnChestClose.addEventListener("click", () => els.chestModal.classList.add("hidden"));

    // Modal actions
    els.celModal.addEventListener("click", (e) => {
      if (e.target === els.celModal) {
        els.celModal.classList.add("hidden");
        switchView("map");
      }
    });

    els.btnCelReplay.addEventListener("click", () => {
      els.celModal.classList.add("hidden");
      if (modalMode === "memory") startMemoryGame();
      else if (modalMode === "blitz") startBlitz();
      else if (activeWorld) startWorldSession(activeWorld.id, isBossMode);
    });

    els.btnCelNext.addEventListener("click", () => {
      els.celModal.classList.add("hidden");
      if (modalMode === "retry") {
        switchView("map");
      } else if (modalMode === "world") {
        if (!isBossMode && activeWorld) {
          startWorldSession(activeWorld.id, true);
        } else {
          const nextIdx = VocabData.WORLDS.findIndex((w) => w.id === activeWorld.id) + 1;
          if (nextIdx < VocabData.WORLDS.length) startWorldSession(VocabData.WORLDS[nextIdx].id, false);
          else switchView("map");
        }
      } else {
        switchView("boutique");
      }
    });
  }

  function init() {
    populateWorldSelectors();
    bindEvents();
    syncUI();
    renderQuests();
    renderWorldsGrid();
    renderAlbum();
    renderBoutique();
  }

  init();
})();
