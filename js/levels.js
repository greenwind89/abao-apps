// Rich, non-repetitive curriculum + Boss Battles + Mystery Picture levels + Quests + Dress-Up Boutique
window.MagicLevels = (() => {
  // Helper to shuffle a copy and take N items so replaying levels always feels fresh!
  function sampleItems(pool, count) {
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  // Each level can define `intro` (2-3 quick warmups) + `pool` (larger bank sampled & shuffled each play!)
  // Modes: "standard" | "mystery" (guess picture word!) | "boss" (timed/meter fun boss challenge!)
  const WORLDS = [
    {
      id: "home-row",
      name: "World 1: Home Row Meadow",
      icon: "🌸",
      desc: "Feel the tiny bumps on F & J, then unlock real words and wake the Sleepy Dragon!",
      keysTag: "A S D F G H J K L",
      levels: [
        {
          id: "w1-1",
          num: 1,
          title: "F & J Magic Twins",
          emoji: "🦋",
          keysLabel: "F  J  D  K",
          mode: "standard",
          tip: "Feel the bumps on F & J with your pointer fingers, then tap D & K!",
          count: 8,
          intro: [
            { text: "FJ", emoji: "🦋", speak: "F J" },
            { text: "DK", emoji: "🌼", speak: "D K" },
          ],
          pool: [
            { text: "JF", emoji: "✨", speak: "J F" },
            { text: "FD", emoji: "🌸", speak: "F D" },
            { text: "JK", emoji: "⭐", speak: "J K" },
            { text: "DFJ", emoji: "🎀", speak: "D F J" },
            { text: "KDJ", emoji: "🌷", speak: "K D J" },
            { text: "FJK", emoji: "🌟", speak: "F J K" },
            { text: "DFK", emoji: "🦄", speak: "D F K" },
            { text: "JFD", emoji: "💖", speak: "J F D" },
          ],
        },
        {
          id: "w1-2",
          num: 2,
          title: "Sunny Home Words",
          emoji: "🌼",
          keysLabel: "A  S  D  F  G  H  J  K  L",
          mode: "standard",
          tip: "Now type real words using the whole middle row!",
          count: 8,
          pool: [
            { text: "DAD", emoji: "👨", speak: "dad" },
            { text: "ALL", emoji: "🌈", speak: "all" },
            { text: "HAS", emoji: "🎁", speak: "has" },
            { text: "ASK", emoji: "🙋", speak: "ask" },
            { text: "ADD", emoji: "➕", speak: "add" },
            { text: "FALL", emoji: "🍂", speak: "fall" },
            { text: "GLAD", emoji: "😊", speak: "glad" },
            { text: "FLAG", emoji: "🚩", speak: "flag" },
            { text: "HALF", emoji: "🍊", speak: "half" },
            { text: "HALL", emoji: "🏰", speak: "hall" },
            { text: "DASH", emoji: "💨", speak: "dash" },
            { text: "SALAD", emoji: "🥗", speak: "salad" },
            { text: "FLASH", emoji: "⚡", speak: "flash" },
            { text: "GLASS", emoji: "🥛", speak: "glass" },
          ],
        },
        {
          id: "w1-3",
          num: 3,
          title: "Mystery Meadow",
          emoji: "🔍",
          keysLabel: "Picture Puzzle!",
          mode: "mystery",
          tip: "Look at the picture and type its word! Bonus gems if you spot the keys!",
          count: 7,
          pool: [
            { text: "DAD", emoji: "👨", speak: "dad" },
            { text: "FLAG", emoji: "🚩", speak: "flag" },
            { text: "SALAD", emoji: "🥗", speak: "salad" },
            { text: "FALL", emoji: "🍂", speak: "fall" },
            { text: "GLAD", emoji: "😊", speak: "glad" },
            { text: "FLASH", emoji: "⚡", speak: "flash" },
            { text: "GLASS", emoji: "🥛", speak: "glass" },
            { text: "HALL", emoji: "🏰", speak: "hall" },
            { text: "DASH", emoji: "💨", speak: "dash" },
          ],
        },
        {
          id: "w1-boss",
          num: 4,
          title: "BOSS: Wake the Dragon!",
          emoji: "🐉",
          keysLabel: "Home Row Boss • +35 💎",
          mode: "boss",
          bossEmoji: "🐉",
          bossName: "Sleepy Dragon",
          bossAction: "Wake up the Sleepy Dragon with your magic words!",
          bossTimerSec: 55,
          tip: "Type each word to send sparkles and wake up the friendly Sleepy Dragon!",
          count: 8,
          pool: [
            { text: "DAD", emoji: "✨", speak: "dad" },
            { text: "GLAD", emoji: "😊", speak: "glad" },
            { text: "FLAG", emoji: "🚩", speak: "flag" },
            { text: "FLASH", emoji: "⚡", speak: "flash" },
            { text: "DASH", emoji: "💨", speak: "dash" },
            { text: "SALAD", emoji: "🥗", speak: "salad" },
            { text: "FALL", emoji: "🍂", speak: "fall" },
            { text: "GLASS", emoji: "🥛", speak: "glass" },
            { text: "ALL", emoji: "🌟", speak: "all" },
            { text: "ASK", emoji: "🙋", speak: "ask" },
          ],
        },
      ],
    },
    {
      id: "top-row",
      name: "World 2: Starlight Top Row",
      icon: "⭐",
      desc: "Reach up toward the stars for adorable animals, sweet treats, and fairy magic!",
      keysTag: "Q W E R T Y U I O P",
      levels: [
        {
          id: "w2-1",
          num: 5,
          title: "Fairy Star Words",
          emoji: "🧚",
          keysLabel: "E  I  R  U  T  Y",
          mode: "standard",
          tip: "Reach up to the top row to type magical words!",
          count: 8,
          pool: [
            { text: "HI", emoji: "👋", speak: "hi" },
            { text: "RED", emoji: "🍎", speak: "red" },
            { text: "HAT", emoji: "👒", speak: "hat" },
            { text: "YES", emoji: "👍", speak: "yes" },
            { text: "STAR", emoji: "⭐", speak: "star" },
            { text: "TREE", emoji: "🌳", speak: "tree" },
            { text: "LIKE", emoji: "💖", speak: "like" },
            { text: "FAIRY", emoji: "🧚", speak: "fairy" },
            { text: "GIFT", emoji: "🎁", speak: "gift" },
            { text: "LEAF", emoji: "🍃", speak: "leaf" },
            { text: "RIDE", emoji: "🎠", speak: "ride" },
            { text: "FIRE", emoji: "🔥", speak: "fire" },
          ],
        },
        {
          id: "w2-2",
          num: 6,
          title: "Cute Animal Parade",
          emoji: "🐾",
          keysLabel: "W  O  Q  P + Top Row",
          mode: "standard",
          tip: "Meet all the cute animal friends on the top row!",
          count: 9,
          pool: [
            { text: "DOG", emoji: "🐶", speak: "dog" },
            { text: "PIG", emoji: "🐷", speak: "pig" },
            { text: "OWL", emoji: "🦉", speak: "owl" },
            { text: "FISH", emoji: "🐠", speak: "fish" },
            { text: "FROG", emoji: "🐸", speak: "frog" },
            { text: "DEER", emoji: "🦌", speak: "deer" },
            { text: "WOLF", emoji: "🐺", speak: "wolf" },
            { text: "PUPPY", emoji: "🐶", speak: "puppy" },
            { text: "KITTY", emoji: "🐱", speak: "kitty" },
            { text: "HORSE", emoji: "🐴", speak: "horse" },
            { text: "TIGER", emoji: "🐯", speak: "tiger" },
            { text: "HIPPO", emoji: "🦛", speak: "hippo" },
            { text: "KOALA", emoji: "🐨", speak: "koala" },
          ],
        },
        {
          id: "w2-3",
          num: 7,
          title: "Yummy Treat Shop",
          emoji: "🍓",
          keysLabel: "Mystery Picture Food!",
          mode: "mystery",
          tip: "Look at the yummy treat and spell its name!",
          count: 8,
          pool: [
            { text: "PIE", emoji: "🥧", speak: "pie" },
            { text: "PEAR", emoji: "🍐", speak: "pear" },
            { text: "APPLE", emoji: "🍎", speak: "apple" },
            { text: "GRAPE", emoji: "🍇", speak: "grape" },
            { text: "TOAST", emoji: "🍞", speak: "toast" },
            { text: "MILK", emoji: "🥛", speak: "milk" },
            { text: "SOUP", emoji: "🍲", speak: "soup" },
            { text: "POP", emoji: "🍿", speak: "pop" },
            { text: "SUGAR", emoji: "🍬", speak: "sugar" },
            { text: "KIWI", emoji: "🥝", speak: "kiwi" },
          ],
        },
        {
          id: "w2-boss",
          num: 8,
          title: "BOSS: Catch the Comet!",
          emoji: "☄️",
          keysLabel: "Top Row Boss • +40 💎",
          mode: "boss",
          bossEmoji: "🌠",
          bossName: "Wish Comet",
          bossAction: "Fill the Wish Comet with starlight before it zooms away!",
          bossTimerSec: 60,
          tip: "Fast magic fingers! Type each word to power up the Wish Comet!",
          count: 8,
          pool: [
            { text: "STAR", emoji: "⭐", speak: "star" },
            { text: "QUEEN", emoji: "👑", speak: "queen" },
            { text: "FAIRY", emoji: "🧚", speak: "fairy" },
            { text: "PUPPY", emoji: "🐶", speak: "puppy" },
            { text: "KITTY", emoji: "🐱", speak: "kitty" },
            { text: "TIGER", emoji: "🐯", speak: "tiger" },
            { text: "APPLE", emoji: "🍎", speak: "apple" },
            { text: "FLOWER", emoji: "🌸", speak: "flower" },
            { text: "SPARK", emoji: "✨", speak: "spark" },
            { text: "WORLD", emoji: "🌍", speak: "world" },
          ],
        },
      ],
    },
    {
      id: "bottom-row",
      name: "World 3: Rainbow Garden",
      icon: "🌈",
      desc: "Unlock Z, X, C, V, B, N & M to type unicorns, cupcakes, rainbows, and castles!",
      keysTag: "Z X C V B N M",
      levels: [
        {
          id: "w3-1",
          num: 9,
          title: "Cozy Garden Friends",
          emoji: "🐝",
          keysLabel: "C  V  B  N  M",
          mode: "standard",
          tip: "Tuck your fingers down to discover C, V, B, N, and M!",
          count: 9,
          pool: [
            { text: "CAT", emoji: "🐱", speak: "cat" },
            { text: "MOM", emoji: "👩", speak: "mom" },
            { text: "BEE", emoji: "🐝", speak: "bee" },
            { text: "SUN", emoji: "☀️", speak: "sun" },
            { text: "MOON", emoji: "🌙", speak: "moon" },
            { text: "CAKE", emoji: "🧁", speak: "cake" },
            { text: "BEAR", emoji: "🧸", speak: "bear" },
            { text: "BIRD", emoji: "🐦", speak: "bird" },
            { text: "BUNNY", emoji: "🐰", speak: "bunny" },
            { text: "CANDY", emoji: "🍬", speak: "candy" },
            { text: "CLOUD", emoji: "☁️", speak: "cloud" },
            { text: "BERRY", emoji: "🍓", speak: "berry" },
          ],
        },
        {
          id: "w3-2",
          num: 10,
          title: "Zebra & Magic Zoo",
          emoji: "🦓",
          keysLabel: "Z  X + Full A–Z!",
          mode: "standard",
          tip: "Z and X complete the whole alphabet — let's visit the Magic Zoo!",
          count: 9,
          pool: [
            { text: "ZOO", emoji: "🦁", speak: "zoo" },
            { text: "FOX", emoji: "🦊", speak: "fox" },
            { text: "BOX", emoji: "🎁", speak: "box" },
            { text: "BUZZ", emoji: "🐝", speak: "buzz" },
            { text: "PIZZA", emoji: "🍕", speak: "pizza" },
            { text: "ZEBRA", emoji: "🦓", speak: "zebra" },
            { text: "MAGIC", emoji: "🪄", speak: "magic" },
            { text: "MIX", emoji: "🥣", speak: "mix" },
            { text: "SIX", emoji: "6️⃣", speak: "six" },
            { text: "JAZZ", emoji: "🎷", speak: "jazz" },
            { text: "COZY", emoji: "🛋️", speak: "cozy" },
            { text: "FUZZY", emoji: "🐥", speak: "fuzzy" },
          ],
        },
        {
          id: "w3-3",
          num: 11,
          title: "Princess Castle",
          emoji: "🏰",
          keysLabel: "Magic & Nature Words",
          mode: "mystery",
          tip: "Spell these magical castle treasures from their pictures!",
          count: 9,
          pool: [
            { text: "PINK", emoji: "🎀", speak: "pink" },
            { text: "ROSE", emoji: "🌹", speak: "rose" },
            { text: "PONY", emoji: "🐴", speak: "pony" },
            { text: "LOVE", emoji: "💖", speak: "love" },
            { text: "CROWN", emoji: "👑", speak: "crown" },
            { text: "MAGIC", emoji: "🪄", speak: "magic" },
            { text: "CASTLE", emoji: "🏰", speak: "castle" },
            { text: "RAINBOW", emoji: "🌈", speak: "rainbow" },
            { text: "UNICORN", emoji: "🦄", speak: "unicorn" },
            { text: "CUPCAKE", emoji: "🧁", speak: "cupcake" },
            { text: "MERMAID", emoji: "🧜‍♀️", speak: "mermaid" },
            { text: "DIAMOND", emoji: "💎", speak: "diamond" },
          ],
        },
        {
          id: "w3-boss",
          num: 12,
          title: "BOSS: Rainbow Bridge!",
          emoji: "🌈",
          keysLabel: "Full A–Z Boss • +45 💎",
          mode: "boss",
          bossEmoji: "🌈",
          bossName: "Rainbow Builder",
          bossAction: "Paint all 8 colors of the Magic Rainbow Bridge!",
          bossTimerSec: 65,
          tip: "Type each magic word to paint the giant Rainbow Bridge!",
          count: 8,
          pool: [
            { text: "UNICORN", emoji: "🦄", speak: "unicorn" },
            { text: "RAINBOW", emoji: "🌈", speak: "rainbow" },
            { text: "CUPCAKE", emoji: "🧁", speak: "cupcake" },
            { text: "CASTLE", emoji: "🏰", speak: "castle" },
            { text: "BUNNY", emoji: "🐰", speak: "bunny" },
            { text: "PIZZA", emoji: "🍕", speak: "pizza" },
            { text: "ZEBRA", emoji: "🦓", speak: "zebra" },
            { text: "CROWN", emoji: "👑", speak: "crown" },
            { text: "DIAMOND", emoji: "💎", speak: "diamond" },
            { text: "MAGIC", emoji: "🪄", speak: "magic" },
          ],
        },
      ],
    },
    {
      id: "superstar",
      name: "World 4: Keyboard Superstar",
      icon: "👑",
      desc: "Master the A–Z song, birthday numbers, funny sentences, and the Grand Crown Boss!",
      keysTag: "A–Z  0–9  SPACE",
      levels: [
        {
          id: "w4-1",
          num: 13,
          title: "A to Z Song!",
          emoji: "🎵",
          keysLabel: "Full Alphabet A–Z",
          mode: "standard",
          tip: "Sing the ABC song while typing each musical piece!",
          fixed: true,
          pool: [
            { text: "ABCD", emoji: "🎵", speak: "A B C D" },
            { text: "EFGH", emoji: "🎶", speak: "E F G H" },
            { text: "IJKL", emoji: "🎵", speak: "I J K L" },
            { text: "MNOP", emoji: "🎶", speak: "M N O P" },
            { text: "QRST", emoji: "🎵", speak: "Q R S T" },
            { text: "UVW", emoji: "🎶", speak: "U V W" },
            { text: "XYZ", emoji: "🎉", speak: "X Y Z" },
          ],
        },
        {
          id: "w4-2",
          num: 14,
          title: "Birthday Numbers",
          emoji: "🎂",
          keysLabel: "1 2 3 4 5 6 7 8 9 0",
          mode: "standard",
          tip: "Reach up to the number row for candles, balloons, and lucky numbers!",
          count: 8,
          pool: [
            { text: "123", emoji: "1️⃣", speak: "1 2 3" },
            { text: "456", emoji: "4️⃣", speak: "4 5 6" },
            { text: "789", emoji: "7️⃣", speak: "7 8 9" },
            { text: "6 CAKES", emoji: "🎂", speak: "6 cakes" },
            { text: "3 CATS", emoji: "🐱", speak: "3 cats" },
            { text: "5 STARS", emoji: "⭐", speak: "5 stars" },
            { text: "10 DOGS", emoji: "🐶", speak: "10 dogs" },
            { text: "2 PONIES", emoji: "🐴", speak: "2 ponies" },
            { text: "8 ROSES", emoji: "🌹", speak: "8 roses" },
            { text: "7 BEARS", emoji: "🧸", speak: "7 bears" },
          ],
        },
        {
          id: "w4-3",
          num: 15,
          title: "Silly Story Time",
          emoji: "📖",
          keysLabel: "Fun Sentences + SPACE",
          mode: "standard",
          tip: "Tap the big yellow SPACE bar between each word!",
          count: 7,
          pool: [
            { text: "HI MOM AND DAD", emoji: "💖", speak: "Hi Mom and Dad" },
            { text: "MY CAT LOVES CAKE", emoji: "🐱🧁", speak: "My cat loves cake" },
            { text: "A PINK UNICORN", emoji: "🦄", speak: "A pink unicorn" },
            { text: "THE FROG CAN HOP", emoji: "🐸", speak: "The frog can hop" },
            { text: "GO BUNNY GO", emoji: "🐰💨", speak: "Go bunny go" },
            { text: "A BIG SUNNY DAY", emoji: "☀️", speak: "A big sunny day" },
            { text: "MY DOG LIKES PIZZA", emoji: "🐶🍕", speak: "My dog likes pizza" },
            { text: "I SEE A RAINBOW", emoji: "🌈", speak: "I see a rainbow" },
            { text: "THE OWL CAN FLY", emoji: "🦉", speak: "The owl can fly" },
            { text: "SWEET MAGIC STAR", emoji: "⭐🪄", speak: "Sweet magic star" },
          ],
        },
        {
          id: "w4-boss",
          num: 16,
          title: "FINAL BOSS: Crown Party!",
          emoji: "👑",
          keysLabel: "Grand Finale • +60 💎",
          mode: "boss",
          bossEmoji: "👑",
          bossName: "Royal Crown Party",
          bossAction: "Type the party invitations to unlock the Grand Unicorn Crown!",
          bossTimerSec: 80,
          tip: "You are a Keyboard Superstar! Type these fun phrases for the Grand Finale!",
          count: 7,
          pool: [
            { text: "I AM A STAR", emoji: "⭐", speak: "I am a star" },
            { text: "MAGIC UNICORN", emoji: "🦄", speak: "Magic unicorn" },
            { text: "PINK CUPCAKE", emoji: "🧁", speak: "Pink cupcake" },
            { text: "HAPPY BUNNY", emoji: "🐰", speak: "Happy bunny" },
            { text: "RAINBOW CROWN", emoji: "👑", speak: "Rainbow crown" },
            { text: "SUPER TYPING", emoji: "⌨️", speak: "Super typing" },
            { text: "FUNNY PUPPY", emoji: "🐶", speak: "Funny puppy" },
            { text: "FAIRY CASTLE", emoji: "🏰", speak: "Fairy castle" },
          ],
        },
      ],
    },
  ];

  // Word decks for Unicorn Dash Racing & Balloon Word Mode (fresh & varied!)
  const RACE_DECKS = {
    animals: [
      { text: "CAT", emoji: "🐱" }, { text: "DOG", emoji: "🐶" }, { text: "PIG", emoji: "🐷" },
      { text: "OWL", emoji: "🦉" }, { text: "FOX", emoji: "🦊" }, { text: "BEE", emoji: "🐝" },
      { text: "DUCK", emoji: "🦆" }, { text: "FROG", emoji: "🐸" }, { text: "FISH", emoji: "🐠" },
      { text: "BEAR", emoji: "🧸" }, { text: "PONY", emoji: "🐴" }, { text: "BIRD", emoji: "🐦" },
      { text: "BUNNY", emoji: "🐰" }, { text: "PUPPY", emoji: "🐶" }, { text: "ZEBRA", emoji: "🦓" },
      { text: "KOALA", emoji: "🐨" }, { text: "TIGER", emoji: "🐯" }, { text: "PANDA", emoji: "🐼" },
    ],
    magic: [
      { text: "SUN", emoji: "☀️" }, { text: "STAR", emoji: "⭐" }, { text: "MOON", emoji: "🌙" },
      { text: "PINK", emoji: "🎀" }, { text: "ROSE", emoji: "🌹" }, { text: "CAKE", emoji: "🧁" },
      { text: "LOVE", emoji: "💖" }, { text: "WISH", emoji: "🌠" }, { text: "WAND", emoji: "🪄" },
      { text: "CROWN", emoji: "👑" }, { text: "FAIRY", emoji: "🧚" }, { text: "MAGIC", emoji: "✨" },
      { text: "CLOUD", emoji: "☁️" }, { text: "CASTLE", emoji: "🏰" }, { text: "UNICORN", emoji: "🦄" },
      { text: "RAINBOW", emoji: "🌈" }, { text: "MERMAID", emoji: "🧜‍♀️" }, { text: "DIAMOND", emoji: "💎" },
    ],
    treats: [
      { text: "PIE", emoji: "🥧" }, { text: "JAM", emoji: "🍓" }, { text: "MILK", emoji: "🥛" },
      { text: "PEAR", emoji: "🍐" }, { text: "CAKE", emoji: "🎂" }, { text: "PLUM", emoji: "🫐" },
      { text: "KIWI", emoji: "🥝" }, { text: "APPLE", emoji: "🍎" }, { text: "PIZZA", emoji: "🍕" },
      { text: "CANDY", emoji: "🍬" }, { text: "DONUT", emoji: "🍩" }, { text: "BERRY", emoji: "🍓" },
      { text: "MANGO", emoji: "🥭" }, { text: "PEACH", emoji: "🍑" }, { text: "COOKIE", emoji: "🍪" },
    ],
  };

  // Buddy Dress-Up Boutique Catalog (buy with earned Magic Gems!)
  const SHOP_ITEMS = [
    // Hats & Crowns
    { id: "hat-none", slot: "hat", icon: "🚫", name: "No Hat", price: 0, free: true },
    { id: "hat-bow", slot: "hat", icon: "🎀", name: "Pink Bow", price: 20 },
    { id: "hat-flower", slot: "hat", icon: "🌸", name: "Flower Crown", price: 30 },
    { id: "hat-crown", slot: "hat", icon: "👑", name: "Princess Crown", price: 45 },
    { id: "hat-party", slot: "hat", icon: "🎉", name: "Party Hat", price: 35 },
    { id: "hat-butterfly", slot: "hat", icon: "🦋", name: "Butterfly Clip", price: 40 },
    { id: "hat-wizard", slot: "hat", icon: "🎩", name: "Magic Top Hat", price: 55 },

    // Magic Gear / Sidekick Item
    { id: "gear-none", slot: "gear", icon: "🚫", name: "No Gear", price: 0, free: true },
    { id: "gear-wand", slot: "gear", icon: "🪄", name: "Fairy Wand", price: 25 },
    { id: "gear-heart", slot: "gear", icon: "💖", name: "Heart Charm", price: 25 },
    { id: "gear-cupcake", slot: "gear", icon: "🧁", name: "Cupcake Pal", price: 35 },
    { id: "gear-shades", slot: "gear", icon: "🕶️", name: "Star Shades", price: 40 },
    { id: "gear-rainbow", slot: "gear", icon: "🌈", name: "Mini Rainbow", price: 50 },
    { id: "gear-diamond", slot: "gear", icon: "💎", name: "Crystal Gem", price: 65 },

    // Sparkle Aura
    { id: "aura-none", slot: "aura", icon: "🚫", name: "Soft Glow", price: 0, free: true },
    { id: "aura-pink", slot: "aura", icon: "💗", name: "Cotton Candy", price: 25 },
    { id: "aura-gold", slot: "aura", icon: "✨", name: "Starlight Gold", price: 40 },
    { id: "aura-rainbow", slot: "aura", icon: "🌈", name: "Rainbow Halo", price: 60 },
    { id: "aura-galaxy", slot: "aura", icon: "🌌", name: "Galaxy Sparkle", price: 75 },

    // Extra Unlockable Buddies!
    { id: "pet-dragon", slot: "pet", icon: "🐲", name: "Ember Dragon", price: 50 },
    { id: "pet-fox", slot: "pet", icon: "🦊", name: "Ruby Fox", price: 45 },
    { id: "pet-dolphin", slot: "pet", icon: "🐬", name: "Splash Dolphin", price: 55 },
    { id: "pet-owl", slot: "pet", icon: "🦉", name: "Starry Owl", price: 60 },
  ];

  // Rotating Mini-Quests for fresh goals every session!
  const QUEST_POOL = [
    { id: "q-words-10", icon: "📝", title: "Type 10 words", target: 10, metric: "wordsTyped", reward: 25 },
    { id: "q-streak-12", icon: "🔥", title: "Reach a 12-letter streak", target: 12, metric: "bestStreakSession", reward: 25 },
    { id: "q-balloons-8", icon: "🎈", title: "Pop 8 balloons", target: 8, metric: "balloonsPopped", reward: 25 },
    { id: "q-race-1", icon: "🏁", title: "Win 1 Unicorn Dash race", target: 1, metric: "racesWon", reward: 35 },
    { id: "q-challenge-1", icon: "🧠", title: "Finish 1 level in Challenge Mode", target: 1, metric: "challengeLevels", reward: 40 },
    { id: "q-boss-1", icon: "🐉", title: "Beat 1 Boss Level", target: 1, metric: "bossesBeaten", reward: 40 },
    { id: "q-gold-2", icon: "⭐", title: "Pop 2 Golden Balloons", target: 2, metric: "goldBalloons", reward: 30 },
    { id: "q-words-20", icon: "🌈", title: "Type 20 words", target: 20, metric: "wordsTyped", reward: 35 },
    { id: "q-streak-20", icon: "⚡", title: "Reach a 20-letter streak", target: 20, metric: "bestStreakSession", reward: 35 },
    { id: "q-race-2", icon: "🏆", title: "Win 2 Unicorn Dash races", target: 2, metric: "racesWon", reward: 45 },
  ];

  // Buddy Rank Titles based on Total XP / Stars + Activity
  const RANKS = [
    { minXp: 0, title: "Tiny Sparkle", icon: "🌱" },
    { minXp: 60, title: "Letter Fairy", icon: "🧚" },
    { minXp: 160, title: "Rainbow Typer", icon: "🌈" },
    { minXp: 300, title: "Starlight Racer", icon: "🌠" },
    { minXp: 500, title: "Keyboard Princess", icon: "👑" },
    { minXp: 800, title: "Grand Unicorn Queen", icon: "🦄" },
  ];

  // Collectible stickers (16 achievements + chest surprises!)
  const STICKERS = [
    { id: "s1", icon: "🦋", name: "Flutter Friend", reqText: "Finish Level 1", check: (p) => (p.stars["w1-1"] || 0) > 0 },
    { id: "s2", icon: "🌼", name: "Sunny Daisy", reqText: "Finish Level 2", check: (p) => (p.stars["w1-2"] || 0) > 0 },
    { id: "s3", icon: "🔍", name: "Mystery Solver", reqText: "Finish Mystery Meadow", check: (p) => (p.stars["w1-3"] || 0) > 0 },
    { id: "s4", icon: "🐉", name: "Dragon Waker", reqText: "Beat World 1 Boss", check: (p) => (p.stars["w1-boss"] || 0) > 0 },
    { id: "s5", icon: "🧚", name: "Fairy Wings", reqText: "Finish Level 5", check: (p) => (p.stars["w2-1"] || 0) > 0 },
    { id: "s6", icon: "🐾", name: "Animal Pal", reqText: "Finish Animal Parade", check: (p) => (p.stars["w2-2"] || 0) > 0 },
    { id: "s7", icon: "🍓", name: "Sweet Chef", reqText: "Finish Treat Shop", check: (p) => (p.stars["w2-3"] || 0) > 0 },
    { id: "s8", icon: "☄️", name: "Comet Catcher", reqText: "Beat World 2 Boss", check: (p) => (p.stars["w2-boss"] || 0) > 0 },
    { id: "s9", icon: "🐝", name: "Garden Bee", reqText: "Finish Cozy Garden", check: (p) => (p.stars["w3-1"] || 0) > 0 },
    { id: "s10", icon: "🦓", name: "Zebra Stripes", reqText: "Finish Magic Zoo", check: (p) => (p.stars["w3-2"] || 0) > 0 },
    { id: "s11", icon: "🏰", name: "Castle Key", reqText: "Finish Princess Castle", check: (p) => (p.stars["w3-3"] || 0) > 0 },
    { id: "s12", icon: "🌈", name: "Rainbow Painter", reqText: "Beat World 3 Boss", check: (p) => (p.stars["w3-boss"] || 0) > 0 },
    { id: "s13", icon: "🎈", name: "Balloon Popper", reqText: "Pop 10 Balloons", check: (p) => (p.bestBalloons || 0) >= 10 },
    { id: "s14", icon: "🏁", name: "Rainbow Racer", reqText: "Win a Unicorn Dash", check: (p) => (p.totalRaceWins || 0) >= 1 },
    { id: "s15", icon: "🧠", name: "Memory Genius", reqText: "Beat a Challenge Mode level", check: (p) => (p.totalChallengeWins || 0) >= 1 },
    { id: "s16", icon: "👑", name: "Unicorn Queen", reqText: "Beat Final Boss", check: (p) => (p.stars["w4-boss"] || 0) > 0 },
  ];

  // Build fresh non-repetitive items every time a level starts
  function buildLevelItems(level) {
    if (level.fixed) return level.pool.slice();
    const intro = Array.isArray(level.intro) ? level.intro.slice() : [];
    const remaining = Math.max(1, (level.count || 8) - intro.length);
    return intro.concat(sampleItems(level.pool, remaining));
  }

  function getAllLevels() {
    const list = [];
    WORLDS.forEach((world) => {
      world.levels.forEach((lvl) => {
        list.push({ ...lvl, worldName: world.name, worldId: world.id });
      });
    });
    return list;
  }

  function findLevel(id) {
    return getAllLevels().find((l) => l.id === id) || getAllLevels()[0];
  }

  function getNextLevel(currentId) {
    const all = getAllLevels();
    const idx = all.findIndex((l) => l.id === currentId);
    if (idx === -1 || idx + 1 >= all.length) return null;
    return all[idx + 1];
  }

  function getRank(xp) {
    let cur = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { cur, next };
  }

  return {
    WORLDS,
    RACE_DECKS,
    SHOP_ITEMS,
    QUEST_POOL,
    RANKS,
    STICKERS,
    sampleItems,
    buildLevelItems,
    getAllLevels,
    findLevel,
    getNextLevel,
    getRank,
  };
})();
