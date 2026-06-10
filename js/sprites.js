const ENEMY_NX = 'assets/enemies/Gemini_Generated_Image_nx32janx32janx32.png';
const E = 'assets/enemies';

/** Resuelve rutas relativas al .html (file:// o servidor). */
export function assetUrl(path) {
  if (!path) return path;
  if (/^(data:|https?:|blob:)/i.test(path)) return path;
  try {
    return new URL(path, document.baseURI || window.location.href).href;
  } catch {
    return path;
  }
}

function enemyFrames(...names) {
  return names.map((n) => `${E}/${n}.png`);
}

export const PLAYER_PORTRAITS = {
  serious: 'serious',
  happy: 'happy',
  pensive: 'pensive',
  surprised: 'surprised',
  angry: 'angry',
  love: 'love',
};

export const GF_PORTRAITS = {
  happy: 'happy',
  sad: 'sad',
  peaceful: 'happy',
  silly: 'silly',
  silly2: 'silly2',
  angry: 'angry',
  surprised: 'surprised',
  neutral: 'neutral',
  thinking: 'thinking',
  blush: 'blush',
};

const GF_PORTRAIT_FILES = {
  happy: 'assets/girlfriend/feliz.png',
  sad: 'assets/girlfriend/triste.png',
  surprised: 'assets/girlfriend/sorprendida.png',
  angry: 'assets/girlfriend/enojada.png',
  neutral: 'assets/girlfriend/seria.png',
  silly: 'assets/girlfriend/divertida.png',
  silly2: 'assets/girlfriend/feliz_lengua.png',
  thinking: 'assets/girlfriend/pensativa.png',
  blush: 'assets/girlfriend/sonrojada.png',
};

const PLAYER_PORTRAIT_FILES = {
  happy: 'assets/players/Feliz.png',
  serious: 'assets/players/Serio.png',
  love: 'assets/players/amor.png',
  pensive: 'assets/players/pensativo.png',
  surprised: 'assets/players/sorprendido.png',
  angry: 'assets/players/enojado.png',
};

export const ENEMIES = {
  legendary_cap: {
    frames: enemyFrames('legendary_cap_0', 'legendary_cap_1', 'legendary_cap_2', 'legendary_cap_3'),
    displayH: 180,
    name: 'Tapa Legendaria',
  },
  emotional_distance: {
    frames: enemyFrames('emotional_distance_0', 'emotional_distance_1', 'emotional_distance_2', 'emotional_distance_3'),
    displayH: 180,
    name: 'Distancia Emocional',
  },
  grandma_house: {
    frames: enemyFrames('grandma_house_0', 'grandma_house_1', 'grandma_house_2', 'grandma_house_3'),
    displayH: 180,
    name: 'Casa de la Abuela', friendly: true,
  },
  family: {
    frames: enemyFrames('family_0', 'family_1', 'family_2', 'family_3'),
    displayH: 180,
    name: 'La Familia', friendly: true,
  },
  plush_cat: {
    frames: enemyFrames('plush_cat_0', 'plush_cat_1', 'plush_cat_2', 'plush_cat_2'),
    displayH: 180,
    name: 'Hello Kitty gigante',
  },
  fear: {
    frames: enemyFrames('fear_0', 'fear_1', 'fear_2', 'fear_3'),
    name: 'El Miedo',
  },
  argument: {
    frames: enemyFrames('argument_0', 'argument_1', 'argument_2', 'argument_3'),
    name: 'Discusión Tonta',
  },
  bus: {
    frames: enemyFrames('bus_0', 'bus_1', 'bus_2', 'bus_2'),
    name: 'Bus de 3 Horas',
  },
  cap: {
    sheet: ENEMY_NX, x: 840, y: 120, frameW: 48, frameH: 80, frames: 4,
    name: 'Tapa de Justy',
  },
  bouquet: {
    frames: enemyFrames('bouquet_0', 'bouquet_1', 'bouquet_1', 'bouquet_0'),
    name: 'Ramo Gótico',
  },
  suitcase: {
    frames: enemyFrames('suitcase_0', 'suitcase_0', 'suitcase_0', 'suitcase_0'),
    name: 'Maleta Sin Cerrar',
  },
  calendar: {
    frames: enemyFrames('calendar_0', 'calendar_0', 'calendar_0', 'calendar_0'),
    name: 'Calendario Vacío',
  },
  lilies: {
    frames: enemyFrames('lilies_0', 'lilies_0', 'lilies_3', 'lilies_3'),
    name: 'Lirios Marchitos',
  },
  moth: {
    frames: enemyFrames('moth_0', 'moth_0', 'moth_0', 'moth_0'),
    name: 'El Silencio',
  },
  km_sign: {
    frames: enemyFrames('km_sign_1', 'km_sign_1', 'km_sign_0', 'km_sign_1'),
    name: 'Los 9 km',
  },
  guitar: {
    sheet: ENEMY_NX, x: 2230, y: 420, frameW: 36, frameH: 90, frames: 4,
    name: 'Roses N Guns',
  },
  stairs: {
    sheet: ENEMY_NX, x: 1130, y: 420, frameW: 77, frameH: 90, frames: 4,
    name: 'Escaleras del Cine',
  },
  phone: {
    frames: enemyFrames('phone_0', 'phone_1', 'phone_2', 'phone_2'),
    name: 'Celular Sin Batería',
  },
  ring: {
    frames: enemyFrames('ring_0', 'ring_0', 'ring_0', 'ring_0'),
    name: 'Anillo',
  },
};

function getPortraitPath(who, exprKey) {
  const map = who === 'player' ? PLAYER_PORTRAITS : GF_PORTRAITS;
  const files = who === 'player' ? PLAYER_PORTRAIT_FILES : GF_PORTRAIT_FILES;
  const key = map[exprKey] ?? (who === 'player' ? 'serious' : 'neutral');
  return files[key] ?? files[who === 'player' ? 'serious' : 'neutral'];
}

export function applyPortrait(el, who, exprKey) {
  const path = getPortraitPath(who, exprKey);
  el.style.backgroundImage = '';
  el.innerHTML = '';

  let img = el.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.alt = '';
    img.draggable = false;
    el.appendChild(img);
  }
  img.src = assetUrl(path);
}

function applyEnemyImage(el, def, src, frame) {
  const h = def.displayH ?? 160;
  el.innerHTML = '';
  el.style.backgroundImage = '';
  el.style.width = `${h}px`;
  el.style.height = `${h}px`;

  let img = el.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.alt = '';
    img.draggable = false;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'contain';
    img.style.imageRendering = 'pixelated';
    el.appendChild(img);
  }
  img.src = assetUrl(src);
  el.dataset.frame = String(frame);
}

export function applyEnemySprite(el, key, frame = 0) {
  const def = ENEMIES[key];
  if (!def) return;

  el.dataset.enemy = key;
  el.style.imageRendering = 'pixelated';

  if (Array.isArray(def.frames) && typeof def.frames[0] === 'string') {
    const idx = Math.min(frame, def.frames.length - 1);
    applyEnemyImage(el, def, def.frames[idx], idx);
    return;
  }

  if (def.file) {
    applyEnemyImage(el, def, def.file, 0);
    return;
  }

  const scale = 3;
  const fw = def.frameW * scale;
  const fh = def.frameH * scale;

  el.innerHTML = '';
  el.style.width = `${fw}px`;
  el.style.height = `${fh}px`;
  el.style.backgroundImage = `url('${assetUrl(def.sheet)}')`;
  el.style.backgroundRepeat = 'no-repeat';
  el.style.backgroundSize = 'auto';
  el.style.backgroundPosition = `-${(def.x + frame * def.frameW) * scale}px -${def.y * scale}px`;
  el.dataset.frame = String(frame);
}

export function getEnemyName(key) {
  return ENEMIES[key]?.name ?? key;
}
