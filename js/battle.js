import { applyEnemySprite, getEnemyName, assetUrl } from './sprites.js';
import { typewriter } from './dialogue.js';
import { playSfx } from './audio.js';
import { spawnConfettiIn } from './effects.js';

function shuffleOptions(options, correctIndex) {
  const items = options.map((text, originalIndex) => ({ text, originalIndex }));
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const shuffled = items.map((item) => item.text);
  const newCorrectIndex = items.findIndex((item) => item.originalIndex === correctIndex);
  return { shuffled, newCorrectIndex };
}

export class BattleSystem {
  constructor(container) {
    this.container = container;
    this.spriteEl = container.querySelector('.battle-sprite');
    this.nameEl = container.querySelector('.battle-enemy-name');
    this.barEl = container.querySelector('.battle-bar-fill');
    this.barWrap = container.querySelector('.battle-bar');
    this.labelEl = container.querySelector('.battle-label');
    this.msgEl = container.querySelector('.battle-message');
    this.livesEl = container.querySelector('.battle-lives');
    this.questionEl = container.querySelector('.battle-question');
    this.optionsEl = container.querySelector('.battle-options');
    this.gameOverEl = container.querySelector('.battle-gameover');
    this.gameOverText = this.gameOverEl?.querySelector('p');

    this.onWin = null;
    this.onRetry = null;
    this.level = null;
    this.lives = 3;
    this.hits = 0;
    this.questionIndex = 0;
    this.currentCorrectIndex = 0;
    this.friendly = false;
  }

  start(level, onWin, onRetry) {
    this.level = level;
    this.onWin = onWin;
    this.onRetry = onRetry;

    const battle = level.battle ?? {};
    this.lives = battle.lives ?? 3;
    this.hits = 0;
    this.questionIndex = 0;
    this.hitsToWin = battle.hitsToWin ?? 3;
    this.softFail = battle.softFail ?? false;
    this.friendly = level.enemyFriendly ?? false;

    this.container.classList.remove('hidden');
    this.container.setAttribute('aria-hidden', 'false');
    this.container.classList.toggle('battle-friendly', this.friendly);
    this.gameOverEl?.classList.add('hidden');
    this.msgEl.textContent = '';

    if (this.labelEl) {
      this.labelEl.textContent = this.friendly
        ? 'Ayuda — responde para seguir'
        : 'Amor — responde para atacar';
    }
    if (this.barWrap) {
      this.barWrap.classList.toggle('battle-bar-friendly', this.friendly);
    }

    applyEnemySprite(this.spriteEl, level.enemy, 0);
    this.nameEl.textContent = getEnemyName(level.enemy);
    this.updateBar();
    this.updateLives();
    this.showQuestion();
  }

  updateBar() {
    const pct = Math.max(0, 100 - (this.hits / this.hitsToWin) * 100);
    this.barEl.style.width = `${pct}%`;
  }

  updateLives() {
    if (!this.livesEl) return;
    this.livesEl.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const span = document.createElement('span');
      span.className = 'life-heart';
      span.textContent = i < this.lives ? '❤️' : '🖤';
      this.livesEl.appendChild(span);
    }
  }

  showQuestion() {
    const questions = this.level.battle?.questions ?? [];
    const q = questions[this.questionIndex];
    if (!q) return;

    this.questionEl.textContent = q.text;
    this.optionsEl.innerHTML = '';
    this.msgEl.textContent = '';
    this.msgEl.className = 'battle-message';

    const { shuffled, newCorrectIndex } = shuffleOptions(q.options, q.answer);
    this.currentCorrectIndex = newCorrectIndex;
    this.currentAllCorrect = q.allCorrect ?? false;

    shuffled.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-option';
      btn.textContent = opt;
      btn.onclick = () => this.answer(i, q);
      this.optionsEl.appendChild(btn);
    });
  }

  answer(selected) {
    const correct = this.currentAllCorrect || selected === this.currentCorrectIndex;

    if (correct) {
      this.hits += 1;
      this.updateBar();
      this.spriteEl.classList.remove('shake');
      void this.spriteEl.offsetWidth;
      this.spriteEl.classList.add('shake');
      applyEnemySprite(this.spriteEl, this.level.enemy, Math.min(3, this.hits));
      playSfx('correct');

      this.msgEl.textContent = this.level.battle?.questions?.[this.questionIndex]?.correctMsg ?? '¡Correcto!';
      this.msgEl.className = 'battle-message ok';

      if (this.hits >= this.hitsToWin) {
        this.optionsEl.innerHTML = '';
        setTimeout(() => this.win(), 800);
        return;
      }

      this.questionIndex += 1;
      setTimeout(() => this.showQuestion(), 700);
    } else {
      if (!this.softFail) {
        this.lives -= 1;
        this.updateLives();
      }
      playSfx('wrong');

      this.msgEl.textContent = this.level.battle?.questions?.[this.questionIndex]?.wrongMsg ?? '¡Intenta otra vez!';
      this.msgEl.className = 'battle-message err';

      if (this.lives <= 0 && !this.softFail) {
        setTimeout(() => this.gameOver(), 600);
      }
    }
  }

  gameOver() {
    this.optionsEl.innerHTML = '';
    this.questionEl.textContent = '';
    if (this.gameOverText) {
      this.gameOverText.textContent = this.friendly
        ? 'Casi… intenta de nuevo ♥'
        : 'Se acabaron las vidas…';
    }
    this.gameOverEl?.classList.remove('hidden');
    const retryBtn = this.gameOverEl?.querySelector('.battle-retry');
    if (retryBtn) {
      retryBtn.onclick = () => {
        this.container.classList.add('hidden');
        if (this.onRetry) this.onRetry();
      };
    }
  }

  async win() {
    playSfx('win');
    const text = this.level.battle?.winText ?? '¡Victoria!';
    await typewriter(this.msgEl, text, 24);
    setTimeout(() => {
      this.container.classList.add('hidden');
      if (this.onWin) this.onWin();
    }, 800);
  }

  hide() {
    this.container.classList.add('hidden');
  }
}

export class RewardScreen {
  constructor(container) {
    this.container = container;
    this.img = container.querySelector('.reward-photo');
    this.caption = container.querySelector('.reward-caption');
    this.btn = container.querySelector('.reward-continue');
    this.confettiEl = container.querySelector('.reward-confetti');
    this.onDone = null;
    this.btn.onclick = () => {
      this.container.classList.add('hidden');
      if (this.onDone) this.onDone();
    };
  }

  show(level, onDone) {
    this.onDone = onDone;
    this.img.src = assetUrl(level.photo);
    this.caption.textContent = level.caption;
    this.container.classList.remove('hidden');
    spawnConfettiIn(this.confettiEl, 24);
  }
}
