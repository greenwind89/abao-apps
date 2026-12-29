// Web Audio musical synthesizer + gentle SpeechSynthesis helper (zero external files)
window.MagicSound = (() => {
  let ctx = null;
  let soundEnabled = true;
  let voiceEnabled = true;

  // Pleasant C-major pentatonic scale frequencies
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.16, type = "sine", gainVal = 0.18, delay = 0) {
    if (!soundEnabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrect(streak = 0) {
    const note = SCALE[streak % SCALE.length];
    playTone(note, 0.18, "triangle", 0.22);
    playTone(note * 2, 0.12, "sine", 0.07, 0.02);
  }

  function playWrong() {
    playTone(230, 0.14, "sine", 0.14);
    playTone(195, 0.14, "sine", 0.1, 0.06);
  }

  function playPop(isGold = false) {
    if (!soundEnabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(isGold ? 520 : 340, now);
    osc.frequency.exponentialRampToValueAtTime(isGold ? 1320 : 880, now + 0.1);

    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.16);

    if (isGold) {
      playTone(1046.5, 0.16, "triangle", 0.18, 0.08);
      playTone(1318.5, 0.22, "triangle", 0.2, 0.15);
    }
  }

  function playWordDone() {
    playTone(523.25, 0.14, "triangle", 0.16, 0);
    playTone(659.25, 0.14, "triangle", 0.16, 0.07);
    playTone(783.99, 0.22, "triangle", 0.18, 0.14);
  }

  function playTurboBoost() {
    playTone(587.33, 0.1, "triangle", 0.18, 0);
    playTone(783.99, 0.12, "triangle", 0.18, 0.06);
    playTone(1046.5, 0.16, "sine", 0.2, 0.12);
    playTone(1318.5, 0.2, "sine", 0.14, 0.18);
  }

  function playGemChime() {
    playTone(880, 0.12, "sine", 0.18, 0);
    playTone(1174.66, 0.14, "sine", 0.18, 0.07);
    playTone(1567.98, 0.24, "triangle", 0.16, 0.14);
  }

  function playChestOpen() {
    const notes = [440, 523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, "triangle", 0.2, idx * 0.08);
      playTone(n * 1.5, 0.16, "sine", 0.08, idx * 0.08 + 0.03);
    });
  }

  function playWinFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.5, 0.62];
    const durs = [0.16, 0.16, 0.18, 0.26, 0.14, 0.45];
    notes.forEach((n, i) => {
      playTone(n, durs[i], "triangle", 0.2, times[i]);
      playTone(n * 1.5, durs[i] * 0.8, "sine", 0.06, times[i] + 0.02);
    });
  }

  function speak(text) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.94;
      utter.pitch = 1.15;
      utter.volume = 0.85;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech synthesis errors on restricted browsers
    }
  }

  function setSound(enabled) {
    soundEnabled = Boolean(enabled);
  }

  function setVoice(enabled) {
    voiceEnabled = Boolean(enabled);
    if (!voiceEnabled && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  return {
    playCorrect,
    playWrong,
    playPop,
    playWordDone,
    playTurboBoost,
    playGemChime,
    playChestOpen,
    playWinFanfare,
    speak,
    setSound,
    setVoice,
  };
})();
