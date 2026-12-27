import type { Paint } from '@/lib/raster';

type Ctx = CanvasRenderingContext2D;

// Drawn on a 44 × 34 field and scaled to the grid. One unit is about one dot, so keep details 3 units or wider.
const on = (draw: (c: Ctx) => void): Paint => (c, cols, rows) => {
  const k = Math.min(cols / 44, rows / 34);
  c.translate((cols - 44 * k) / 2, (rows - 34 * k) / 2); c.scale(k, k);
  draw(c);
};
const disc = (c: Ctx, x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const shape = (c: Ctx, ...pts: [number, number][]) => { c.beginPath(); pts.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); };
/** Everything drawn after this makes a hole */
const cut = (c: Ctx) => { c.globalCompositeOperation = 'destination-out'; };

export const ICONS: Record<string, Paint> = {
  // A cloud with an arrow going up into it
  cloud: on((c) => {
    disc(c, 11, 21, 7); disc(c, 21.5, 13.5, 10.5); disc(c, 34, 20, 8);
    c.fillRect(11, 18, 23, 10);
    cut(c);
    shape(c, [22, 9.5], [29, 17], [15, 17]); c.fillRect(20, 16, 4, 8.5);
  }),
  chat: on((c) => {
    c.beginPath(); c.roundRect(5, 3, 34, 21, 6); c.fill();
    shape(c, [11, 22], [11, 32], [21, 23]);
    cut(c);
    for (const x of [13, 22, 31]) disc(c, x, 13.5, 2.4);
  }),
  // Two circles joined by straight lines. The gap shows which line passes on top
  loop: on((c) => {
    const r = 7.8, d = 11, a = Math.acos(r / d), dx = d - r * Math.cos(a), dy = r * Math.sin(a);
    c.lineWidth = 4.6; c.lineCap = 'butt';
    c.beginPath(); c.arc(22 + d, 17, r, Math.PI + a, Math.PI - a); c.arc(22 - d, 17, r, -a, a, true); c.closePath(); c.stroke();
    const line = (w: number) => { c.lineWidth = w; c.beginPath(); c.moveTo(22 - dx, 17 + dy); c.lineTo(22 + dx, 17 - dy); c.stroke(); };
    cut(c); line(7.4);
    c.globalCompositeOperation = 'source-over'; line(4.6);
  }),
  // Stairs with a flag on the last one
  steps: on((c) => {
    shape(c, [3, 32], [3, 27], [12, 27], [12, 22], [21, 22], [21, 17], [30, 17], [30, 12], [41, 12], [41, 32]);
    c.fillRect(33, 0, 2, 13); shape(c, [35, 0], [43, 3.5], [35, 7]);
  }),
  // Used for the open place in the speaker list, which is upright
  mic: (c, cols, rows) => {
    const k = Math.min(cols / 30, rows / 37);
    c.translate((cols - 30 * k) / 2, (rows - 37 * k) / 2); c.scale(k, k);
    c.beginPath(); c.roundRect(10, 3, 10, 18, 5); c.fill();
    c.lineWidth = 2.2; c.beginPath(); c.moveTo(6, 15); c.arc(15, 16, 9, Math.PI, 0, true); c.lineTo(24, 15); c.stroke();
    c.fillRect(13.9, 25, 2.2, 7); c.fillRect(9, 31.5, 12, 2.4);
    cut(c); for (const y of [9, 13]) c.fillRect(10, y, 5, 1.1);
  },
};
