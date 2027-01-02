// Web Audio sound effects + clear English pronunciation helper (Normal + Slow mode for young learners)
window.VocabAudio = (() => {
  let ctx = null;
  let soundEnabled = true;
  let voiceEnabled = true;

  const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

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
    playTone(note * 1.5, 0.14, "sine", 0.1, 0.06);
  }

  function playWrong() {
    playTone(230, 0.14, "sine", 0.14);
    playTone(190, 0.15, "sine", 0.1, 0.07);
  }

  function playTap() {
    playTone(620, 0.08, "triangle", 0.14);
  }

  function playFlip() {
    playTone(480, 0.09, "sine", 0.12);
    playTone(680, 0.09, "sine", 0.1, 0.04);
  }

  function playGemChime() {
    playTone(880, 0.12, "sine", 0.18, 0);
    playTone(1174.66, 0.14, "sine", 0.18, 0.07);
    playTone(1567.98, 0.22, "triangle", 0.16, 0.14);
  }

  function playChestOpen() {
    [440, 523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((n, idx) => {
      playTone(n, 0.22, "triangle", 0.2, idx * 0.08);
    });
  }

  function playWinFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.48, 0.6];
    const durs = [0.16, 0.16, 0.18, 0.24, 0.14, 0.42];
    notes.forEach((n, i) => {
      playTone(n, durs[i], "triangle", 0.2, times[i]);
      playTone(n * 1.5, durs[i] * 0.8, "sine", 0.06, times[i] + 0.02);
    });
  }

  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => /en[-_]US/i.test(v.lang) && /Samantha|Karen|Google US English|Ava|Zira/i.test(v.name)) ||
      voices.find((v) => /en[-_]US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null
    );
  }

  function speak(text, { slow = false, force = false } = {}) {
    if ((!voiceEnabled && !force) || !("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = "en-US";
      utter.rate = slow ? 0.62 : 0.9;
      utter.pitch = 1.08;
      utter.volume = 0.92;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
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
    playTap,
    playFlip,
    playGemChime,
    playChestOpen,
    playWinFanfare,
    speak,
    setSound,
    setVoice,
  };
})();
