import { applyPortrait } from './sprites.js';
import { CONFIG } from './config.js';

let typewriterTimer = null;

export function typewriter(el, text, speed = 28) {
  return new Promise((resolve) => {
    if (typewriterTimer) clearInterval(typewriterTimer);
    el.textContent = '';
    let i = 0;
    typewriterTimer = setInterval(() => {
      el.textContent += text[i] ?? '';
      i += 1;
      if (i >= text.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        resolve();
      }
    }, speed);
  });
}

export function skipTypewriter(el, fullText) {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  el.textContent = fullText;
}

export class DialogueBox {
  constructor(root) {
    this.root = root;
    this.portrait = root.querySelector('.dialogue-portrait');
    this.nameEl = root.querySelector('.dialogue-name');
    this.textEl = root.querySelector('.dialogue-text');
    this.btn = root.querySelector('.dialogue-continue');
    this.lines = [];
    this.index = 0;
    this.currentFull = '';
    this.typing = false;
    this.onComplete = null;

    this.btn.addEventListener('click', () => this.advance());
    this.root.addEventListener('click', (e) => {
      if (e.target === this.btn) return;
      if (this.typing) skipTypewriter(this.textEl, this.currentFull);
    });
  }

  async start(lines, onComplete) {
    this.lines = lines;
    this.index = 0;
    this.onComplete = onComplete;
    this.root.classList.remove('hidden');
    await this.showLine();
  }

  async showLine() {
    const line = this.lines[this.index];
    if (!line) {
      this.root.classList.add('hidden');
      if (this.onComplete) this.onComplete();
      return;
    }

    const speaker = line.speaker;
    if (speaker === 'narrator') {
      this.nameEl.textContent = '···';
      this.portrait.style.visibility = 'hidden';
    } else if (speaker === 'player') {
      this.nameEl.textContent = CONFIG.playerLabel;
      this.portrait.style.visibility = 'visible';
      applyPortrait(this.portrait, 'player', line.expr ?? 'serious');
    } else if (speaker === 'girlfriend') {
      this.nameEl.textContent = CONFIG.herName;
      this.portrait.style.visibility = 'visible';
      applyPortrait(this.portrait, 'girlfriend', line.expr ?? 'happy');
    }

    this.currentFull = line.text;
    this.typing = true;
    await typewriter(this.textEl, line.text);
    this.typing = false;
  }

  async advance() {
    if (this.typing) {
      skipTypewriter(this.textEl, this.currentFull);
      this.typing = false;
      return;
    }
    this.index += 1;
    await this.showLine();
  }

  hide() {
    this.root.classList.add('hidden');
  }
}
