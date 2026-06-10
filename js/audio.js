import { assetUrl } from './sprites.js';

const MUSIC_SRC = 'assets/music/Elvis Presley - Can t Help Falling In Love (Official Audio).mp3';

export const SCENES = {
  intro: { seek: 0, volume: 0.5, fadeIn: 2000 },
  normal: { volume: 0.4 },
  quiet: { volume: 0.1 },
  finale: { seek: 60, volume: 0.75, fadeIn: 1500 },
};

let audio = null;
let muted = false;
let started = false;
let fadeRaf = null;
let sfxCtx = null;

function getAudio() {
  if (!audio) {
    audio = document.getElementById('bgm');
    if (audio && !audio.src) {
      audio.src = assetUrl(MUSIC_SRC);
      audio.loop = true;
      audio.volume = 0;
    }
  }
  return audio;
}

function cancelFade() {
  if (fadeRaf) cancelAnimationFrame(fadeRaf);
  fadeRaf = null;
}

function fadeTo(target, duration = 1000) {
  const el = getAudio();
  if (!el || muted) return;
  cancelFade();
  const start = performance.now();
  const from = el.volume;
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    el.volume = from + (target - from) * t;
    if (t < 1) fadeRaf = requestAnimationFrame(step);
  };
  fadeRaf = requestAnimationFrame(step);
}

function applySceneVolume(scene) {
  const el = getAudio();
  if (!el || muted) return;
  if (scene.fadeIn) fadeTo(scene.volume, scene.fadeIn);
  else {
    cancelFade();
    el.volume = scene.volume;
  }
}

export function resumeSfxContext() {
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') void sfxCtx.resume();
}

function getSfxContext() {
  if (muted) return null;
  if (!sfxCtx) {
    try {
      sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return null;
    }
  }
  resumeSfxContext();
  return sfxCtx;
}

async function tryPlayMusic() {
  const el = getAudio();
  if (!el) return false;
  resumeSfxContext();
  try {
    await el.play();
    started = true;
    return true;
  } catch {
    started = false;
    return false;
  }
}

/** Desbloquea audio en el primer gesto del usuario sin bloquear la UI. */
export function unlockAudio() {
  void tryPlayMusic();
}

export async function startMusic() {
  const el = getAudio();
  if (!el) return;
  if (started && !el.paused) return;
  await tryPlayMusic();
}

export function setScene(sceneKey) {
  const el = getAudio();
  if (!el) return;
  const scene = SCENES[sceneKey] ?? SCENES.normal;
  if (scene.seek != null) el.currentTime = scene.seek;

  const apply = () => applySceneVolume(scene);

  if (!started || el.paused) {
    void tryPlayMusic().then((ok) => {
      if (ok) apply();
    });
    return;
  }
  apply();
}

export function setLevelVolume(level) {
  if (level.musicMode === 'quiet') setScene('quiet');
  else if (level.id === 10) setScene('finale');
  else setScene('normal');
}

export function toggleMute(btn) {
  muted = !muted;
  const el = getAudio();
  if (el) el.muted = muted;
  if (btn) btn.textContent = muted ? '🔇' : '🔊';
  return muted;
}

export function initMuteButton(btn) {
  if (!btn) return;
  btn.addEventListener('click', () => {
    unlockAudio();
    toggleMute(btn);
  });
}

function tone(freq, duration, type = 'square', volume = 0.08) {
  const ctx = getSfxContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.stop(ctx.currentTime + duration);
}

export function playSfx(kind) {
  unlockAudio();
  if (kind === 'correct') {
    tone(523, 0.1, 'square', 0.06);
    setTimeout(() => tone(659, 0.12, 'square', 0.05), 80);
  } else if (kind === 'wrong') {
    tone(200, 0.15, 'sawtooth', 0.05);
  } else if (kind === 'win') {
    tone(523, 0.1, 'square', 0.06);
    setTimeout(() => tone(659, 0.1, 'square', 0.06), 100);
    setTimeout(() => tone(784, 0.2, 'square', 0.06), 200);
  }
}
