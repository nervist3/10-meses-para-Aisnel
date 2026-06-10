const CONFETTI_COLORS = ['#f8b4d4', '#c9b8e8', '#5bbfb5', '#ffe066', '#ff9ecd'];

export function spawnConfettiIn(container, count = 40) {
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const c = document.createElement('span');
    c.className = 'confetti-piece';
    c.style.left = `${Math.random() * 100}%`;
    c.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    c.style.animationDelay = `${Math.random() * 0.8}s`;
    container.appendChild(c);
  }
}
