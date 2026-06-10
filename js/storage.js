const STORAGE_KEY = 'justy10_progress';

const defaultProgress = () => ({
  introSeen: false,
  completedLevels: [],
  hasCap: false,
  currentLevel: 1,
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeLevel(id) {
  const p = loadProgress();
  if (!p.completedLevels.includes(id)) {
    p.completedLevels.push(id);
    p.completedLevels.sort((a, b) => a - b);
  }
  if (id === 1) p.hasCap = true;
  if (id < 10) p.currentLevel = Math.max(p.currentLevel, id + 1);
  saveProgress(p);
  return p;
}

export function markIntroSeen() {
  const p = loadProgress();
  p.introSeen = true;
  saveProgress(p);
  return p;
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return defaultProgress();
}

export function isLevelUnlocked(id, progress) {
  if (id === 1) return true;
  return progress.completedLevels.includes(id - 1) || progress.currentLevel >= id;
}

export function isLevelCompleted(id, progress) {
  return progress.completedLevels.includes(id);
}
