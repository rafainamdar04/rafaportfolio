// Builds the link-preview card (app/opengraph-image.png and app/twitter-image.png)
// from content/home.md. Rerun after changing the name or tagline:
//   node scripts/make-og.mjs
import fs from 'node:fs';
import matter from 'gray-matter';
import sharp from 'sharp';

const { data } = matter(fs.readFileSync('content/home.md', 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Same 21x21 pixel star as lib/pixel-star.ts
const src = fs.readFileSync('lib/pixel-star.ts', 'utf8');
const cells = [...src.matchAll(/\[(\d+),(\d+)\]/g)].map((m) => [+m[1], +m[2]]);
const starPath = cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('');
const star = (x, y, cell, o) =>
  `<path transform="translate(${x} ${y}) scale(${cell})" fill="#fff" fill-opacity="${o}" d="${starPath}"/>`;
const stars = [
  [900, 70, 4, 0.5], [1060, 250, 2, 0.35], [820, 330, 3, 0.4], [1010, 450, 5, 0.55],
  [720, 520, 2, 0.3], [1120, 90, 1, 0.3], [640, 90, 2, 0.25],
].map((s) => star(...s)).join('');

const font = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" shape-rendering="crispEdges">
  <rect width="1200" height="630" fill="#050507"/>
  ${stars}
  <text x="96" y="200" font-family="Consolas, 'Courier New', monospace" font-weight="700" font-size="30" letter-spacing="6" fill="#eeece7">RI</text>
  <text x="96" y="330" font-family="${font}" font-weight="800" font-size="104" letter-spacing="-3" fill="#ffffff" text-rendering="geometricPrecision">${esc(data.name)}</text>
  <text x="96" y="405" font-family="${font}" font-size="40" fill="#a6a6b0" text-rendering="geometricPrecision">${esc(data.tagline)}</text>
  <text x="96" y="500" font-family="${font}" font-size="28" fill="#8a8a93" text-rendering="geometricPrecision">rafainamdar.com</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
fs.writeFileSync('app/opengraph-image.png', png);
fs.writeFileSync('app/twitter-image.png', png);
fs.writeFileSync('app/opengraph-image.alt.txt', 'Rafa Inamdar, computer engineer');
fs.writeFileSync('app/twitter-image.alt.txt', 'Rafa Inamdar, computer engineer');
console.log(`wrote preview card, ${png.length} bytes`);
