import { useSyncExternalStore } from 'react';

/**
 * Interface sounds, synthesised with the Web Audio API (no audio files to load):
 *  - a click on every press, anywhere on the page;
 *  - a soft tick when the mouse moves onto something you can click or type in,
 *    or onto an element marked with data-hover-sound.
 *
 * Browsers keep a page silent until the visitor presses something, so the
 * audio engine starts on the first press and hover ticks begin after that.
 * Visitors can turn the sounds off (SoundToggle); the choice is saved.
 */

type Voice = (ac: BaseAudioContext, out: AudioNode, at: number) => void;

/** Fast attack, then an exponential fade to silence. */
function envelope(param: AudioParam, at: number, peak: number, length: number) {
  param.setValueAtTime(0.0001, at);
  param.exponentialRampToValueAtTime(peak, at + 0.003);
  param.exponentialRampToValueAtTime(0.0001, at + length);
}

/** A short "tock": a quick downward pitch sweep, with a few ms of filtered noise for the edge. */
const click: Voice = (ac, out, at) => {
  const body = ac.createOscillator();
  body.type = 'sine';
  body.frequency.setValueAtTime(760, at);
  body.frequency.exponentialRampToValueAtTime(240, at + 0.05);
  const bodyGain = ac.createGain();
  envelope(bodyGain.gain, at, 0.22, 0.07);
  body.connect(bodyGain).connect(out);
  body.start(at);
  body.stop(at + 0.08);

  const length = Math.ceil(ac.sampleRate * 0.012);
  const noise = ac.createBuffer(1, length, ac.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1;
  const edge = ac.createBufferSource();
  edge.buffer = noise;
  const band = ac.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 3500;
  const edgeGain = ac.createGain();
  envelope(edgeGain.gain, at, 0.16, 0.012);
  edge.connect(band).connect(edgeGain).connect(out);
  edge.start(at);
};

/** A quiet, high, very short tick. */
const hover: Voice = (ac, out, at) => {
  const tone = ac.createOscillator();
  tone.type = 'triangle';
  tone.frequency.setValueAtTime(1500, at);
  tone.frequency.exponentialRampToValueAtTime(1100, at + 0.03);
  const gain = ac.createGain();
  envelope(gain.gain, at, 0.05, 0.035);
  tone.connect(gain).connect(out);
  tone.start(at);
  tone.stop(at + 0.045);
};

export const voices = { click, hover } satisfies Record<string, Voice>;
type Sound = keyof typeof voices;

// ---------- On / off (saved) ----------

const STORAGE_KEY = 'sound';
const listeners = new Set<() => void>();

function saved(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true; // storage blocked (e.g. some private modes)
  }
}

let on = saved();

function update(value: boolean) {
  if (value === on) return;
  on = value;
  listeners.forEach((notify) => notify());
}

// Choice made in another tab.
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) update(saved());
});

export function setSoundOn(value: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off');
  } catch {
    /* still applies for this visit */
  }
  update(value);
  if (value && wake()) play('click'); // so you hear that it's back on
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useSoundOn(): boolean {
  return useSyncExternalStore(subscribe, () => on, () => true);
}

// ---------- Engine ----------

let ac: AudioContext | null = null;

/** Starts (or wakes) the audio engine. Only call while handling a press or key, or the browser refuses. */
function wake(): AudioContext | null {
  if (!on) return null;
  try {
    ac ??= new AudioContext();
  } catch {
    return null; // no Web Audio
  }
  if (ac.state === 'suspended') void ac.resume();
  return ac;
}

function play(sound: Sound) {
  if (!on || !ac || ac.state === 'closed') return;
  voices[sound](ac, ac.destination, ac.currentTime);
}

// ---------- Page listeners ----------

/** What ticks on hover: anything clickable, plus elements that opt in (e.g. the skill tiles, which react to hover). */
const HOVER_TARGETS = 'a[href], button, input, select, textarea, summary, [role="button"], [data-hover-sound]';
let installed = false;

export function installUiSounds() {
  if (installed) return;
  installed = true;
  const opts = { capture: true, passive: true } as const;

  let hovered: Element | null = null;
  let lastTick = 0;
  let lastScroll = 0;

  // Mouse and pen: click on press. (Right-click opens a menu instead, so it stays silent.)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch' && e.button === 0 && wake()) play('click');
    },
    opts,
  );
  // Touch: click on release. A finger that starts scrolling gets pointercancel instead, so scrolling stays silent.
  document.addEventListener(
    'pointerup',
    (e) => {
      if (e.pointerType === 'touch' && wake()) play('click');
    },
    opts,
  );
  // Enter / Space on a link or button: a click with no pointer behind it.
  document.addEventListener(
    'click',
    (e) => {
      if (e.detail === 0 && wake()) play('click');
    },
    opts,
  );

  // Hover: tick once when the mouse moves onto a target, not again while it moves around inside it.
  document.addEventListener(
    'pointerover',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target instanceof Element ? e.target.closest(HOVER_TARGETS) : null;
      if (target === hovered) return;
      hovered = target;
      const now = performance.now();
      // Skip links that slide under a still cursor while the page scrolls, and rapid sweeps across a row.
      if (!target || target.matches(':disabled') || now - lastScroll < 200 || now - lastTick < 50) return;
      lastTick = now;
      if (ac?.state === 'running') play('hover');
    },
    opts,
  );
  document.addEventListener(
    'pointerout',
    (e) => {
      if (!e.relatedTarget) hovered = null; // left the window
    },
    opts,
  );
  window.addEventListener(
    'scroll',
    () => {
      lastScroll = performance.now();
    },
    opts,
  );
}
