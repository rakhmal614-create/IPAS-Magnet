// Lightweight Web Audio API sound effects (zero external audio dependencies)
window.IPASSound = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.12, delay = 0) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => {
      enabled = !enabled;
      if (enabled) playTone(520, 0.08, 'triangle', 0.1);
      return enabled;
    },
    click: () => playTone(440, 0.06, 'triangle', 0.08),
    good: () => {
      playTone(523.25, 0.11, 'sine', 0.12, 0);
      playTone(659.25, 0.14, 'sine', 0.12, 0.08);
      playTone(783.99, 0.18, 'triangle', 0.12, 0.16);
    },
    bad: () => {
      playTone(260, 0.15, 'sawtooth', 0.08, 0);
      playTone(195, 0.22, 'sawtooth', 0.08, 0.11);
    },
    levelUp: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(f, 0.2, 'triangle', 0.13, idx * 0.09);
      });
    },
    spark: () => {
      playTone(920, 0.05, 'square', 0.05, 0);
      playTone(1180, 0.06, 'square', 0.04, 0.04);
    }
  };
})();
