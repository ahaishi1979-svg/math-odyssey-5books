/* =========================================================
   零依赖 Web Audio API 科幻音效合成引擎
   ========================================================= */
const SoundFX = (() => {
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

  function playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      playTone(620, 0.05, 'triangle', 0.07);
    },
    success(combo = 1) {
      const boost = Math.min(combo, 6) * 35;
      playTone(523.25 + boost, 0.11, 'triangle', 0.12, 0);
      playTone(659.25 + boost, 0.13, 'triangle', 0.12, 0.07);
      playTone(783.99 + boost, 0.18, 'sine', 0.14, 0.14);
    },
    error() {
      playTone(220, 0.14, 'sawtooth', 0.09, 0);
      playTone(165, 0.22, 'sawtooth', 0.09, 0.11);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.13, i * 0.09));
    },
    scan() {
      playTone(440, 0.06, 'sine', 0.06, 0);
      playTone(880, 0.09, 'sine', 0.06, 0.05);
    }
  };
})();
