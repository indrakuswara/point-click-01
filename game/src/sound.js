// The Keeper's Lamp — soft WebAudio blips, generated in code, no audio
// files, no network. Every call is guarded: if the browser has no audio,
// or audio is blocked before a gesture, the game simply stays silent and
// nothing throws.

let ctx = null;

function getContext() {
  if (ctx) return ctx;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    ctx = new AudioContext();
  } catch {
    return null;
  }
  return ctx;
}

// One short sine blip at `freq` Hz, `seconds` long, quiet.
export function blip(freq, seconds = 0.07) {
  try {
    const audio = getContext();
    if (!audio) return;
    if (audio.state === 'suspended') {
      audio.resume().catch(() => {});
    }
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + seconds);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + seconds);
  } catch {
    // Silence is always an acceptable fallback.
  }
}
