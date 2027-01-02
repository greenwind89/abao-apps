// Color-coded QWERTY keyboard + illustrated finger guide + Shift & Punctuation support
window.MagicKeyboard = (() => {
  const FINGERS = {
    lp: { name: "Left Pinky Finger", color: "#ffb3d9", hand: "left" },
    lr: { name: "Left Ring Finger", color: "#ffd099", hand: "left" },
    lm: { name: "Left Middle Finger", color: "#a7efc8", hand: "left" },
    li: { name: "Left Pointer Finger", color: "#9ee0ff", hand: "left" },
    ri: { name: "Right Pointer Finger", color: "#cbb8ff", hand: "right" },
    rm: { name: "Right Middle Finger", color: "#a7efc8", hand: "right" },
    rr: { name: "Right Ring Finger", color: "#ffd099", hand: "right" },
    rp: { name: "Right Pinky Finger", color: "#ffb3d9", hand: "right" },
    th: { name: "Either Thumb", color: "#fff099", hand: "both" },
  };

  // Standard US QWERTY layout with Shift keys + punctuation for higher worlds
  const ROWS = [
    [
      { key: "1", shiftChar: "!", zone: "lp" },
      { key: "2", zone: "lr" },
      { key: "3", zone: "lm" },
      { key: "4", zone: "li" },
      { key: "5", zone: "li" },
      { key: "6", zone: "ri" },
      { key: "7", zone: "ri" },
      { key: "8", zone: "rm" },
      { key: "9", zone: "rr" },
      { key: "0", zone: "rp" },
      { key: "Backspace", label: "⌫", zone: "meta", wide: true },
    ],
    [
      { key: "Q", zone: "lp" },
      { key: "W", zone: "lr" },
      { key: "E", zone: "lm" },
      { key: "R", zone: "li" },
      { key: "T", zone: "li" },
      { key: "Y", zone: "ri" },
      { key: "U", zone: "ri" },
      { key: "I", zone: "rm" },
      { key: "O", zone: "rr" },
      { key: "P", zone: "rp" },
    ],
    [
      { key: "A", zone: "lp" },
      { key: "S", zone: "lr" },
      { key: "D", zone: "lm" },
      { key: "F", zone: "li", bump: true },
      { key: "G", zone: "li" },
      { key: "H", zone: "ri" },
      { key: "J", zone: "ri", bump: true },
      { key: "K", zone: "rm" },
      { key: "L", zone: "rr" },
      { key: ";", zone: "rp" },
      { key: "'", zone: "rp" },
    ],
    [
      { key: "ShiftLeft", label: "⇧ Shift", zone: "lp", shift: true },
      { key: "Z", zone: "lp" },
      { key: "X", zone: "lr" },
      { key: "C", zone: "lm" },
      { key: "V", zone: "li" },
      { key: "B", zone: "li" },
      { key: "N", zone: "ri" },
      { key: "M", zone: "ri" },
      { key: ",", zone: "rm" },
      { key: ".", zone: "rr" },
      { key: "/", shiftChar: "?", zone: "rp" },
      { key: "ShiftRight", label: "Shift ⇧", zone: "rp", shift: true },
    ],
    [
      { key: " ", label: "SPACE", zone: "th", space: true },
    ],
  ];

  // Lookup maps
  const KEY_TO_ZONE = {};
  const SHIFTED_TO_BASE = {};
  ROWS.forEach((row) => {
    row.forEach((k) => {
      KEY_TO_ZONE[k.key.toUpperCase()] = k.zone;
      if (k.shiftChar) {
        SHIFTED_TO_BASE[k.shiftChar] = k.key.toUpperCase();
        KEY_TO_ZONE[k.shiftChar] = k.zone;
      }
    });
  });

  function getBaseKeyForChar(ch) {
    if (!ch) return null;
    if (ch === " ") return " ";
    if (SHIFTED_TO_BASE[ch]) return SHIFTED_TO_BASE[ch];
    return ch.toUpperCase();
  }

  function needsShift(ch, caseSensitive = false) {
    if (!ch) return false;
    if (SHIFTED_TO_BASE[ch]) return true;
    if (caseSensitive && /^[A-Z]$/.test(ch)) return true;
    return false;
  }

  // Opposite-hand Shift key (proper touch typing!)
  function getRecommendedShiftKey(ch) {
    const zone = getZoneForKey(ch);
    const info = zone ? FINGERS[zone] : null;
    if (info && info.hand === "left") return "SHIFTRIGHT";
    return "SHIFTLEFT";
  }

  function getZoneForKey(ch) {
    if (!ch) return null;
    if (ch === " ") return "th";
    if (KEY_TO_ZONE[ch]) return KEY_TO_ZONE[ch];
    return KEY_TO_ZONE[ch.toUpperCase()] || null;
  }

  function getFingerInfo(ch) {
    const z = getZoneForKey(ch);
    if (!z || !FINGERS[z]) return null;
    return { zone: z, ...FINGERS[z] };
  }

  function renderKeyCapContent(btn, k, lowercase) {
    if (k.label) {
      btn.textContent = k.label;
      return;
    }
    if (k.shiftChar) {
      btn.innerHTML = `<span class="key-sub">${k.shiftChar}</span><span class="key-main">${k.key}</span>`;
      return;
    }
    if (lowercase && /^[A-Z]$/.test(k.key)) {
      btn.textContent = k.key.toLowerCase();
    } else {
      btn.textContent = k.key;
    }
  }

  function renderKeyboard(container, { lowercase = false, onKeyClick = null } = {}) {
    container.innerHTML = "";
    ROWS.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";
      row.forEach((k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `key-cap zone-${k.zone}`;
        if (k.bump) btn.classList.add("home-bump");
        if (k.wide) btn.classList.add("key-wide");
        if (k.shift) btn.classList.add("key-shift");
        if (k.space) btn.classList.add("key-space");
        if (k.shiftChar) btn.classList.add("key-dual");
        btn.dataset.key = k.key.toUpperCase();
        if (k.shiftChar) btn.dataset.shiftChar = k.shiftChar;
        renderKeyCapContent(btn, k, lowercase);
        btn.setAttribute("tabindex", "-1");
        if (onKeyClick && !k.shift) {
          btn.addEventListener("click", () => {
            onKeyClick(k.key);
          });
        }
        rowEl.appendChild(btn);
      });
      container.appendChild(rowEl);
    });
  }

  function updateCase(container, lowercase) {
    container.querySelectorAll(".key-cap").forEach((btn) => {
      const key = btn.dataset.key;
      if (key && key.length === 1 && /^[A-Z]$/.test(key)) {
        btn.textContent = lowercase ? key.toLowerCase() : key;
      }
    });
  }

  function highlightTarget(container, ch, caseSensitive = false) {
    container.querySelectorAll(".key-cap.target-key, .key-cap.shift-target").forEach((el) => {
      el.classList.remove("target-key", "shift-target");
    });
    if (!ch) return;

    const baseKey = getBaseKeyForChar(ch);
    const buttons = Array.from(container.querySelectorAll(".key-cap"));
    const mainBtn = buttons.find((b) => b.dataset.key === baseKey);
    if (mainBtn) mainBtn.classList.add("target-key");

    if (needsShift(ch, caseSensitive)) {
      const shiftId = getRecommendedShiftKey(ch);
      const shiftBtn = buttons.find((b) => b.dataset.key === shiftId);
      if (shiftBtn) shiftBtn.classList.add("shift-target");
    }
  }

  function flashKey(container, ch, status) {
    const baseKey = getBaseKeyForChar(ch);
    const el = Array.from(container.querySelectorAll(".key-cap")).find(
      (b) => b.dataset.key === baseKey
    );
    if (!el) return;
    el.classList.add("pressed");
    if (status === "correct") el.classList.add("correct-flash");
    if (status === "wrong") el.classList.add("wrong-flash");
    setTimeout(() => {
      el.classList.remove("pressed", "correct-flash", "wrong-flash");
    }, 220);
  }

  function renderHands(container) {
    container.innerHTML = `
      <div class="hand-wrap">
        <svg class="hand-svg" viewBox="0 0 180 115" aria-label="Left hand finger guide">
          <rect x="34" y="56" width="96" height="54" rx="28" fill="#ffe4d6" stroke="#d9b4a3" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="lp" x="28" y="26" width="21" height="50" rx="10.5" fill="#ffb3d9" stroke="#d48db3" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="lr" x="53" y="13" width="22" height="58" rx="11" fill="#ffd099" stroke="#d9a66c" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="lm" x="79" y="6" width="23" height="64" rx="11.5" fill="#a7efc8" stroke="#6ec798" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="li" x="106" y="16" width="23" height="56" rx="11.5" fill="#9ee0ff" stroke="#68b6db" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="th" x="118" y="68" width="38" height="22" rx="11" fill="#fff099" stroke="#d6c25e" stroke-width="2.5"/>
        </svg>
        <span class="hand-label">Left Hand</span>
      </div>
      <div class="hand-wrap">
        <svg class="hand-svg" viewBox="0 0 180 115" aria-label="Right hand finger guide">
          <rect x="50" y="56" width="96" height="54" rx="28" fill="#ffe4d6" stroke="#d9b4a3" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="th" x="24" y="68" width="38" height="22" rx="11" fill="#fff099" stroke="#d6c25e" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="ri" x="51" y="16" width="23" height="56" rx="11.5" fill="#cbb8ff" stroke="#9982db" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="rm" x="78" y="6" width="23" height="64" rx="11.5" fill="#a7efc8" stroke="#6ec798" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="rr" x="105" y="13" width="22" height="58" rx="11" fill="#ffd099" stroke="#d9a66c" stroke-width="2.5"/>
          <rect class="finger-shape" data-zone="rp" x="131" y="26" width="21" height="50" rx="10.5" fill="#ffb3d9" stroke="#d48db3" stroke-width="2.5"/>
        </svg>
        <span class="hand-label">Right Hand</span>
      </div>
    `;
  }

  function highlightFinger(handsContainer, ch, caseSensitive = false) {
    handsContainer.querySelectorAll(".finger-shape.active-finger").forEach((el) => {
      el.classList.remove("active-finger");
    });
    const zone = getZoneForKey(ch);
    if (!zone) return;
    handsContainer.querySelectorAll(`.finger-shape[data-zone="${zone}"]`).forEach((el) => {
      el.classList.add("active-finger");
    });
    if (needsShift(ch, caseSensitive)) {
      const shiftZone = getRecommendedShiftKey(ch) === "SHIFTRIGHT" ? "rp" : "lp";
      handsContainer.querySelectorAll(`.finger-shape[data-zone="${shiftZone}"]`).forEach((el) => {
        el.classList.add("active-finger");
      });
    }
  }

  return {
    getZoneForKey,
    getFingerInfo,
    needsShift,
    getRecommendedShiftKey,
    renderKeyboard,
    updateCase,
    highlightTarget,
    flashKey,
    renderHands,
    highlightFinger,
  };
})();
