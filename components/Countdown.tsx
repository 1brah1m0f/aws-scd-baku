'use client';
import { useEffect, useRef, useState } from 'react';
import { EVENT } from '@/lib/event';
import { FONT, raster } from '@/lib/dots';

const UNITS = ['gün', 'saat', 'dəqiqə', 'saniyə'];
const two = (n: number) => String(n).padStart(2, '0');
export const left = () => {
  const s = Math.max(0, Math.ceil((Date.parse(EVENT.start) - Date.now()) / 1000));
  return [String(Math.floor(s / 86400)), two(Math.floor(s / 3600) % 24), two(Math.floor(s / 60) % 60), two(s % 60)];
};

export default function Countdown() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [said, setSaid] = useState('');

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, gap = 10, cols = 0, rows = 0, secX = 0, secY = 0;
    let cur = new Float32Array(0), tgt = new Float32Array(0), shown = '', raf = 0, seen = true;
    const ptr = { x: -999, y: -999, f: 0, on: false };
    let waves: { x: number; y: number; t: number }[] = [];

    const aim = () => {
      const v = left(), small = W < 640;
      shown = v.join();
      tgt = raster(cols, rows, (g) => {
        const wide = [1.45, 1, 1, 1], sum = 4.45;
        const cells = v.map((_, i) => small
          ? { x: i % 2 ? cols * 0.58 : 0, w: cols * (i % 2 ? 0.42 : 0.58), y: i > 1 ? rows / 2 : 0, h: rows / 2 }
          : { x: (wide.slice(0, i).reduce((a, b) => a + b, 0) / sum) * cols, w: (wide[i] / sum) * cols, y: 0, h: rows });
        g.font = `800 100px ${FONT}`;
        const size = Math.min(...v.map((s, i) => Math.min((cells[i].w * 0.93 * 100) / g.measureText(s.replace(/\d/g, '0')).width, (cells[i].h * 0.66) / 0.72)));
        g.font = `800 ${size}px ${FONT}`;
        v.forEach((s, i) => g.fillText(s, cells[i].x + cells[i].w / 2, cells[i].y + cells[i].h * 0.44 + size * 0.35));
        secX = cells[3].x; secY = cells[3].y;
      });
    };

    const draw = (now: number) => {
      c.clearRect(0, 0, W, H);
      ptr.f += ((ptr.on ? 1 : 0) - ptr.f) * 0.12;
      waves = waves.filter((w) => now - w.t < 1500);
      const ink = new Path2D(), hot = new Path2D(), dim = new Path2D(), R = Math.min(170, W * 0.24);
      const ox = (W - (cols - 1) * gap) / 2, oy = (H - (rows - 1) * gap) / 2;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        cur[i] += (tgt[i] - cur[i]) * (calm ? 1 : 0.16);
        let px = ox + x * gap, py = oy + y * gap, heat = 0;
        const wind = calm ? 0.4 : Math.sin(x * 0.13 - now * 0.0011 + Math.sin(y * 0.24 + now * 0.0005) * 1.7) * 0.5 + 0.5;
        let r = 0.075 + wind * 0.075;
        r += (0.47 - r) * cur[i];
        const dx = px - ptr.x, dy = py - ptr.y, d = Math.hypot(dx, dy) || 1;
        if (d < R && ptr.f > 0.01) {
          const f = (1 - d / R) ** 2 * ptr.f;
          px += (dx / d) * f * gap * 2.2; py += (dy / d) * f * gap * 2.2; r += f * 0.2; heat = f;
        }
        for (const w of waves) {
          const wx = px - w.x, wy = py - w.y, wd = Math.hypot(wx, wy) || 1, age = (now - w.t) / 1500;
          const f = Math.exp(-(((wd - age * W * 0.75) / 46) ** 2)) * (1 - age);
          if (f > 0.02) { px += (wx / wd) * f * gap * 1.6; py += (wy / wd) * f * gap * 1.6; r += f * 0.22; heat = Math.max(heat, f); }
        }
        const p = heat > 0.22 || (cur[i] > 0.12 && x >= secX && y >= secY) ? hot : cur[i] > 0.12 ? ink : dim;
        const rad = Math.min(r, 0.56) * gap;
        p.moveTo(px + rad, py); p.arc(px, py, rad, 0, 6.2832);
      }
      c.fillStyle = '#a9aaa6'; c.fill(dim);
      c.fillStyle = '#131416'; c.fill(ink);
      c.fillStyle = '#f04e00'; c.fill(hot);
    };

    const size = () => {
      const b = cv.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 2);
      W = b.width; H = b.height; cv.width = W * q; cv.height = H * q; c.setTransform(q, 0, 0, q, 0, 0);
      gap = W < 640 ? W / 62 : Math.max(8.5, W / 142);
      cols = Math.floor(W / gap) + 1; rows = Math.floor(H / gap);
      aim(); cur = calm ? tgt.slice() : new Float32Array(cols * rows); draw(performance.now());
    };
    const loop = (t: number) => { draw(t); raf = seen ? requestAnimationFrame(loop) : 0; };
    const go = () => { if (!calm && !raf && seen) raf = requestAnimationFrame(loop); };

    const say = () => { const v = left(); setSaid(`Tədbirə ${v[0]} gün ${v[1]} saat ${v[2]} dəqiqə qalıb`); };
    const tick = () => { if (left().join() !== shown) { aim(); if (calm) draw(0); } };
    const pos = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; };
    const move = (e: PointerEvent) => { pos(e); ptr.on = true; };
    const out = () => { ptr.on = false; };
    const down = (e: PointerEvent) => { pos(e); waves.push({ x: ptr.x, y: ptr.y, t: performance.now() }); };

    size(); say(); go();
    document.fonts.load(`800 40px ${FONT}`, '0123').then(() => { aim(); if (calm) draw(0); });
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }); io.observe(cv);
    const t1 = setInterval(tick, 200), t2 = setInterval(say, 60000);
    cv.addEventListener('pointermove', move); cv.addEventListener('pointerleave', out); cv.addEventListener('pointercancel', out);
    cv.addEventListener('pointerdown', down);
    return () => {
      cancelAnimationFrame(raf); raf = 0; seen = false; ro.disconnect(); io.disconnect(); clearInterval(t1); clearInterval(t2);
      cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerleave', out); cv.removeEventListener('pointercancel', out);
      cv.removeEventListener('pointerdown', down);
    };
  }, []);

  return (
    <div className="count" role="img" aria-label={said || 'Geri sayım'}>
      <canvas ref={ref} aria-hidden />
      <div className="units" aria-hidden>{UNITS.map((u) => <span key={u}>{u}</span>)}</div>
    </div>
  );
}
