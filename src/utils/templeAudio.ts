/**
 * Synthesizes peaceful Tibetan singing bowl and South Indian brass temple bell sound
 * using the standard browser Web Audio API. Completely self-contained and zero-dependency.
 */

let audioCtx: AudioContext | null = null;
let intervalId: any = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Rings an authentic meditative bronze temple bell tone with rich harmonics
 */
export function playTempleBellTone(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Frequencies of a South Indian brass temple bell
    const fundamental = 432; // Meditative healing 432Hz
    const harmonics = [1, 2.76, 4.07, 5.43, 6.78];
    const gains = [0.4, 0.22, 0.15, 0.08, 0.04];

    harmonics.forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * ratio, now);

      const amp = gains[idx] || 0.05;
      gainNode.gain.setValueAtTime(amp, now);
      // Gentle strike followed by warm resonant decay
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 4.5);
    });
  } catch (e) {
    // Graceful fallback if WebAudio restricted
  }
}

/**
 * Start loop of periodic gentle temple chime bell
 */
export function startTempleAmbientLoop(): void {
  stopTempleAmbientLoop();
  playTempleBellTone();
  intervalId = setInterval(() => {
    playTempleBellTone();
  }, 9000);
}

export function stopTempleAmbientLoop(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
