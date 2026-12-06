// sound.js — tiny synthesized sounds, no audio files, nothing over the wire.
// One job: a soft tick, a drawer sigh, and the bell itself.

let audioCtx = null;

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, gainPeak, type) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  const t0 = ac.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playClick() {
  tone(880, 0, 0.08, 0.05, "triangle");
}

export function playDrawer() {
  tone(180, 0, 0.25, 0.08, "sawtooth");
  tone(320, 0.12, 0.2, 0.05, "triangle");
}

export function playKey() {
  tone(1320, 0, 0.15, 0.07, "triangle");
  tone(1760, 0.09, 0.2, 0.06, "triangle");
}

export function playWind() {
  for (let i = 0; i < 5; i++) tone(520 + i * 90, i * 0.14, 0.12, 0.06, "square");
}

export function playBell() {
  // A bell is a stack of inharmonic partials with a long tail.
  tone(196, 0, 3.2, 0.22, "sine");
  tone(392, 0, 2.4, 0.12, "sine");
  tone(587, 0, 1.6, 0.07, "sine");
  tone(784, 0.02, 1.1, 0.05, "sine");
  tone(196, 0.9, 3.0, 0.18, "sine");
  tone(392, 0.9, 2.2, 0.1, "sine");
}
