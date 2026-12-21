'use client';
// The one quirk: a pixel-art arrow cursor that drops a short trail of tiny
// pixel stars. Fine pointers only, off under reduced motion. Delete this file
// and its <PixelCursor /> line in layout.tsx to remove it entirely.
import { useEffect } from 'react';

// 11x19 arrow: b = outline, w = fill
const ARROW = ['b','bb','bwb','bwwb','bwwwb','bwwwwb','bwwwwwb','bwwwwwwb','bwwwwwwwb','bwwwwwwwwb','bwwwwwbbbbb','bwwbwwb','bwb.bwwb','bb..bwwb','b....bwwb','.....bwwb','......bwwb','......bwwb','.......bb'];
// Star: 5x5 sparkle, offsets from centre
const STAR = [[0,-2],[0,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[0,1],[0,2]];

function cursorCss() {
  let b = '', w = '';
  ARROW.forEach((row, y) => [...row].forEach((c, x) => {
    const r = `M${x} ${y}h1v1h-1z`;
    if (c === 'b') b += r; else if (c === 'w') w += r;
  }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="33" viewBox="0 0 11 19" shape-rendering="crispEdges"><path d="${b}"/><path fill="#fff" d="${w}"/></svg>`;
  return `*{cursor:url("data:image/svg+xml,${encodeURIComponent(svg)}") 0 0,auto!important}`;
}

export default function PixelCursor() {
  useEffect(() => {
    const fine = matchMedia('(pointer: fine)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let stop = () => {};

    const start = () => {
      stop();
      if (!fine.matches || calm.matches) return;
      const style = document.createElement('style');
      style.textContent = cursorCss();
      const cv = document.createElement('canvas');
      cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999';
      document.head.append(style);
      document.body.append(cv);
      const ctx = cv.getContext('2d')!;
      const ink = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#fff';
      let stars: { x: number; y: number; t: number }[] = [];
      let last = 0, raf = 0;

      const size = () => {
        const d = devicePixelRatio || 1;
        cv.width = innerWidth * d; cv.height = innerHeight * d;
        cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
        ctx.setTransform(d, 0, 0, d, 0, 0);
      };
      const draw = () => {
        const now = performance.now();
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        stars = stars.filter((s) => now - s.t < 600);
        ctx.fillStyle = ink;
        for (const s of stars) {
          ctx.globalAlpha = 1 - (now - s.t) / 600;
          for (const [dx, dy] of STAR) ctx.fillRect(Math.round(s.x) + dx * 2, Math.round(s.y) + dy * 2, 2, 2);
        }
        raf = stars.length ? requestAnimationFrame(draw) : 0;
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'touch' || e.timeStamp - last < 40) return;
        last = e.timeStamp;
        stars.push({ x: e.clientX + 12 + Math.random() * 8, y: e.clientY + 18 + Math.random() * 8, t: performance.now() });
        if (stars.length > 12) stars.shift();
        if (!raf) raf = requestAnimationFrame(draw);
      };

      size();
      addEventListener('resize', size);
      addEventListener('pointermove', move, { passive: true });
      stop = () => {
        removeEventListener('resize', size);
        removeEventListener('pointermove', move);
        cancelAnimationFrame(raf);
        style.remove(); cv.remove();
        stop = () => {};
      };
    };

    start();
    fine.addEventListener('change', start);
    calm.addEventListener('change', start);
    return () => {
      fine.removeEventListener('change', start);
      calm.removeEventListener('change', start);
      stop();
    };
  }, []);

  return null;
}
