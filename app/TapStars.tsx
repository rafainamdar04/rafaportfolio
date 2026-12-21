'use client';

import { useEffect, useRef } from 'react';
import { STAR_CELLS, STAR_G } from '@/lib/pixel-star';

// Tap (or click) on a blank area: a small burst of coloured pixel stars pops out,
// falls and fades within 2 to 3 seconds. Off under prefers-reduced-motion.
// The canvas ignores pointer events, so taps still reach links underneath.

const COLORS = ['#ff7ac6', '#b48cff', '#6aa8ff']; // pink, purple, blue
const MAX = 80;
const GRAVITY = 130; // px/s², a gentle drop so the 2-3s fade is visible

const INTERACTIVE = 'a, button, input, textarea, select, label, summary, img, video, [role="button"], [contenteditable]';

// True when the point is on a link/control, or directly on a line of text.
// Blank space inside a block (beside a short line, between paragraphs) still counts as blank.
function onContent(x: number, y: number): boolean {
  const el = document.elementFromPoint(x, y);
  if (!el) return false;
  if (el.closest(INTERACTIVE)) return true;
  const range = document.createRange();
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    for (const r of Array.from(range.getClientRects())) {
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true;
    }
  }
  return false;
}

type P = { x: number; y: number; vx: number; vy: number; cell: number; color: string; born: number; life: number };

export default function TapStars() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let parts: P[] = [];
    let raf = 0;
    let last = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      parts = parts.filter((p) => now - p.born < p.life);
      for (const p of parts) {
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const age = (now - p.born) / p.life;
        ctx.globalAlpha = 1 - age * age; // hold colour, then fade
        ctx.fillStyle = p.color;
        const c = p.cell;
        const x0 = Math.round(p.x - (c * STAR_G) / 2);
        const y0 = Math.round(p.y - (c * STAR_G) / 2);
        for (const [cx, cy] of STAR_CELLS) ctx.fillRect(x0 + cx * c, y0 + cy * c, c, c);
      }
      ctx.globalAlpha = 1;
      raf = parts.length ? requestAnimationFrame(frame) : 0;
    };

    const onDown = (e: PointerEvent) => {
      if (onContent(e.clientX, e.clientY)) return;
      const now = performance.now();
      const count = 5 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        parts.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 140,
          vy: -(40 + Math.random() * 100),
          cell: r < 0.5 ? 1 : r < 0.85 ? 2 : 3, // mostly small, a few big
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          born: now,
          life: 2000 + Math.random() * 1000,
        });
      }
      if (parts.length > MAX) parts = parts.slice(-MAX);
      if (!raf) { last = now; raf = requestAnimationFrame(frame); }
    };

    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={ref} className="tap-stars" aria-hidden="true" />;
}
