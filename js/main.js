import {
  loadProgress,
  saveProgress,
  completeLevel,
  markIntroSeen,
  resetProgress,
  isLevelUnlocked,
  isLevelCompleted,
} from './storage.js';
import { initMuteButton, unlockAudio, setScene, setLevelVolume } from './audio.js';
import { DialogueBox, typewriter } from './dialogue.js';
import { BattleSystem, RewardScreen } from './battle.js';
import {
  LEVELS,
  getLevel,
  INTRO_LYRICS,
  FINALE_LYRICS,
  FINALE_LETTER,
} from './levels.js';
import { applyPortrait, assetUrl } from './sprites.js';
import { spawnConfettiIn } from './effects.js';
import { CONFIG } from './config.js';

const screens = {
  title: document.getElementById('screen-title'),
  intro: document.getElementById('screen-intro'),
  map: document.getElementById('screen-map'),
  level: document.getElementById('screen-level'),
  finale: document.getElementById('screen-finale'),
};

let progress = loadProgress();
let currentLevelId = 1;
let heartTaps = 0;

const dialogue = new DialogueBox(document.getElementById('dialogue-box'));
const battle = new BattleSystem(document.getElementById('battle-panel'));
const reward = new RewardScreen(document.getElementById('reward-panel'));

let activeScreen = 'title';

function showScreen(name, { force = false } = {}) {
  if (!force && activeScreen === name) return;
  Object.values(screens).forEach((s) => {
    if (!s) return;
    s.classList.remove('active', 'screen-fade-in', 'screen-fade-out');
  });
  screens[name]?.classList.add('active');
  activeScreen = name;
}

function updateHud() {
  const cap = document.getElementById('hud-cap');
  if (cap) cap.classList.toggle('hidden', !progress.hasCap);
}

function renderMap() {
  const list = document.getElementById('map-hearts');
  list.innerHTML = '';
  LEVELS.forEach((lvl) => {
    const btn = document.createElement('button');
    const unlocked = isLevelUnlocked(lvl.id, progress);
    const done = isLevelCompleted(lvl.id, progress);
    btn.className = 'map-heart';
    if (!unlocked) btn.classList.add('locked');
    if (done) btn.classList.add('done');
    btn.innerHTML = `<span class="heart-icon">${done ? '💖' : unlocked ? '❤️' : '🔒'}</span><span class="heart-label">Mes ${lvl.id}: ${lvl.title}</span>`;
    if (unlocked) {
      btn.onclick = () => startLevel(lvl.id);
    }
    list.appendChild(btn);
  });
}

function finishIntro() {
  markIntroSeen();
  progress = loadProgress();
  showScreen('map');
  renderMap();
}

async function runIntro() {
  showScreen('intro');
  setScene('intro');
  const el = document.getElementById('intro-text');
  const screen = screens.intro;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    screen.removeEventListener('click', finish);
    finishIntro();
  };

  screen.addEventListener('click', finish);
  await typewriter(el, INTRO_LYRICS, 32);
  setTimeout(finish, 2000);
}

function onBattleWin(level) {
  if (level.grantCap) {
    progress.hasCap = true;
    saveProgress(progress);
    updateHud();
  }

  if (level.isFinale) {
    runFinaleSequence(level);
    return;
  }

  reward.show(level, () => {
    progress = completeLevel(level.id);
    updateHud();
    showScreen('map');
    renderMap();
  });
}

function startLevel(id) {
  currentLevelId = id;
  const level = getLevel(id);
  if (!level) return;

  showScreen('level');
  setLevelVolume(level);
  updateHud();
  battle.hide();
  reward.container.classList.add('hidden');

  document.getElementById('level-title').textContent = `Mes ${level.id}: ${level.title}`;

  dialogue.start(level.lines, () => {
    dialogue.hide();
    battle.start(
      level,
      () => onBattleWin(level),
      () => startLevel(currentLevelId),
    );
  });
}

async function runFinaleSequence(level) {
  showScreen('finale');
  setScene('finale');

  const lyricsEl = document.getElementById('finale-lyrics');
  const playerPortrait = document.getElementById('finale-player-portrait');
  const gfPortrait = document.getElementById('finale-gf-portrait');

  applyPortrait(playerPortrait, 'player', 'love');
  applyPortrait(gfPortrait, 'girlfriend', 'blush');
  spawnHearts(document.getElementById('finale-hearts'));

  await typewriter(lyricsEl, FINALE_LYRICS, 36);

  document.getElementById('finale-letter').textContent = FINALE_LETTER;
  document.getElementById('finale-photo').src = assetUrl(level.photo);

  const btn1 = document.getElementById('finale-btn1');
  const btn2 = document.getElementById('finale-btn2');
  btn1.classList.remove('hidden');
  btn2.classList.add('hidden');

  btn1.onclick = () => {
    btn1.classList.add('hidden');
    btn2.classList.remove('hidden');
    spawnConfetti();
  };

  btn2.onclick = () => {
    progress = completeLevel(10);
    updateHud();
    showScreen('map');
    renderMap();
  };

  setupHeartEasterEgg();
}

function spawnHearts(container) {
  container.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('span');
    h.className = 'heart-particle';
    h.textContent = '♥';
    h.style.left = `${Math.random() * 100}%`;
    h.style.animationDelay = `${Math.random() * 2}s`;
    h.style.animationDuration = `${2 + Math.random() * 2}s`;
    container.appendChild(h);
  }
}

function spawnConfetti() {
  spawnConfettiIn(document.getElementById('finale-confetti'), 40);
}

function setupHeartEasterEgg() {
  const egg = document.getElementById('finale-easter-egg');
  const heart = document.getElementById('finale-secret-heart');
  heartTaps = 0;
  egg.classList.add('hidden');
  heart.onclick = () => {
    heartTaps += 1;
    if (heartTaps >= 10) {
      egg.classList.remove('hidden');
      egg.textContent = 'La tapa de Justy sigue equipada. +∞ DEF';
    }
  };
}

function initTitle() {
  document.getElementById('btn-start').onclick = () => {
    unlockAudio();
    if (!progress.introSeen) {
      void runIntro();
      return;
    }
    setScene('normal');
    showScreen('map');
    renderMap();
  };

  document.getElementById('btn-reset').onclick = () => {
    if (confirm('¿Reiniciar toda la historia?')) {
      progress = resetProgress();
      updateHud();
      showScreen('title');
    }
  };

  document.getElementById('btn-map-back')?.addEventListener('click', () => {
    showScreen('title');
  });
}

function applyPageMeta() {
  const name = CONFIG.herName;
  if (name && name !== 'Ella') {
    document.title = `10 meses — para ${name}`;
  }
}

function init() {
  applyPageMeta();
  initMuteButton(document.getElementById('btn-mute'));
  initTitle();
  updateHud();
  showScreen('title');
}

init();
