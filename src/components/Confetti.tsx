/** Tiny chip-shaped confetti burst ("tape-out!") drawn on a throwaway canvas. No dependency, ~1 s. */
export function tapeOut(x: number, y: number, label = 'tape-out!') {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = innerWidth * dpr;
  cv.height = innerHeight * dpr;
  Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: '80' });
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d')!;
  ctx.scale(dpr, dpr);
  const css = getComputedStyle(document.documentElement);
  const cols = ['--signal', '--volt', '--spark', '--lime', '--amber'].map((v) => `rgb(${css.getPropertyValue(v).trim().replace(/ /g, ',')})`);
  const parts = Array.from({ length: 70 }, () => {
    const a = Math.random() * Math.PI * 2;
    const s = 3 + Math.random() * 7;
    return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4, w: 5 + Math.random() * 5, c: cols[(Math.random() * cols.length) | 0] };
  });
  const t0 = performance.now();
  const step = (t: number) => {
    const k = (t - t0) / 1200;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - k);
    for (const p of parts) {
      p.vy += 0.25;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.w / 2, p.w, p.w); // die
      ctx.fillRect(-p.w / 2 - 2, -1, 2, 2); // pins
      ctx.fillRect(p.w / 2, -1, 2, 2);
      ctx.restore();
    }
    ctx.font = '600 13px "JetBrains Mono Variable", monospace';
    ctx.fillStyle = cols[3];
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - 24 - k * 30);
    if (k < 1) requestAnimationFrame(step);
    else cv.remove();
  };
  requestAnimationFrame(step);
}
