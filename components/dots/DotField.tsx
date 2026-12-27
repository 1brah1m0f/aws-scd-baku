'use client';
import { useEffect, useRef } from 'react';
import { FONT, Paint, raster } from '@/lib/raster';

type Props = {
  /** Changes when `paint` draws something else: the dots then morph into it */
  id: string;
  paint: Paint;
  /** Distance between dots in px, for the given width of the field */
  gap: (width: number) => number;
  ink: string;
  dim: string;
  hot: string;
  /** The dots of the drawing fall into place as the field scrolls into view */
  assemble?: boolean;
  className?: string;
};

const WAVE = 1500;
/** A fixed random number 0..1 for dot i, so scrolling back plays the same way in reverse */
const chance = (i: number) => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); };

/**
 * A grid of dots that shows a drawing. Dots move away from the pointer, a click sends a wave.
 * Frames are drawn only while something moves, so an idle field costs nothing.
 */
export default function DotField({ id, paint, gap: gapFor, ink, dim, hot, assemble = false, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const show = useRef<(p: Paint) => void>(() => {});
  const latest = useRef(paint);
  latest.current = paint;

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let part = 1, W = 0, H = 0, gap = 10, cols = 0, rows = 0, raf = 0, seen = false;
    let now = new Float32Array(0), goal = now;
    let waves: { x: number; y: number; t: number }[] = [];
    const ptr = { x: 0, y: 0, f: 0, on: false };

    const draw = (time: number) => {
      c.clearRect(0, 0, W, H);
      ptr.f += ((ptr.on ? 1 : 0) - ptr.f) * 0.14;
      waves = waves.filter((w) => time - w.t < WAVE);
      let busy = waves.length > 0 || Math.abs((ptr.on ? 1 : 0) - ptr.f) > 0.01;
      const paths = { ink: new Path2D(), dim: new Path2D(), hot: new Path2D() };
      const ox = (W - (cols - 1) * gap) / 2, oy = (H - (rows - 1) * gap) / 2, reach = Math.min(170, W * 0.24);
      for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
        const diff = goal[i] - now[i];
        if (Math.abs(diff) > 0.01) { now[i] += diff * (calm ? 1 : 0.15); busy = true; } else now[i] = goal[i];
        let px = ox + x * gap, py = oy + y * gap, r = 0.1 + 0.36 * now[i], heat = 0;
        if (part < 1 && now[i] > 0.12) {
          const late = chance(i), away = (1 - Math.min(1, part * 1.6 - late * 0.6)) ** 2;
          if (part * 1.6 <= late * 0.6) continue;
          px += (chance(i + 7) - 0.5) * away * W * 0.35; py -= away * H * (0.3 + 0.7 * late);
        }
        if (ptr.f > 0.01) {
          const dx = px - ptr.x, dy = py - ptr.y, d = Math.hypot(dx, dy) || 1;
          if (d < reach) { heat = (1 - d / reach) ** 2 * ptr.f; px += (dx / d) * heat * gap * 2.2; py += (dy / d) * heat * gap * 2.2; r += heat * 0.2; }
        }
        for (const w of waves) {
          const dx = px - w.x, dy = py - w.y, d = Math.hypot(dx, dy) || 1, age = (time - w.t) / WAVE;
          const f = Math.exp(-(((d - age * W * 0.75) / 46) ** 2)) * (1 - age);
          if (f > 0.02) { px += (dx / d) * f * gap * 1.6; py += (dy / d) * f * gap * 1.6; r += f * 0.22; heat = Math.max(heat, f); }
        }
        const rad = Math.min(r, 0.56) * gap, p = heat > 0.22 ? paths.hot : now[i] > 0.12 ? paths.ink : paths.dim;
        p.moveTo(px + rad, py); p.arc(px, py, rad, 0, 6.2832);
      }
      c.fillStyle = dim; c.fill(paths.dim);
      c.fillStyle = ink; c.fill(paths.ink);
      c.fillStyle = hot; c.fill(paths.hot);
      return busy;
    };
    const loop = (t: number) => { raf = draw(t) && seen ? requestAnimationFrame(loop) : 0; };
    const wake = () => { if (seen && !raf) raf = requestAnimationFrame(loop); };

    // 0 while the field is below the screen, 1 when its last row is well inside
    const place = () => {
      if (!assemble || calm || !H) return;
      const next = Math.max(0, Math.min(1, (innerHeight * 0.96 - cv.getBoundingClientRect().top) / H));
      if (next !== part) { part = next; wake(); }
    };
    const size = () => {
      const b = cv.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 2);
      if (!b.width || (b.width === W && b.height === H)) return;
      W = b.width; H = b.height; cv.width = W * q; cv.height = H * q; c.setTransform(q, 0, 0, q, 0, 0);
      gap = gapFor(W); cols = Math.floor(W / gap) + 1; rows = Math.floor(H / gap) + 1;
      goal = raster(cols, rows, latest.current); now = new Float32Array(goal.length);
      place(); wake();
    };
    show.current = (p) => {
      if (!cols) return;
      goal = raster(cols, rows, p);
      if (assemble && !seen) now = goal.slice(); // off screen: nothing to morph, scrolling brings the dots in
      wake();
    };

    const pos = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; };
    const move = (e: PointerEvent) => { if (calm) return; pos(e); ptr.on = true; wake(); };
    const out = () => { ptr.on = false; wake(); };
    const down = (e: PointerEvent) => { if (calm) return; pos(e); waves.push({ x: ptr.x, y: ptr.y, t: performance.now() }); wake(); };

    size();
    let live = true;
    document.fonts.load(`800 40px ${FONT}`, `0123${id}`).then(() => { if (live) show.current(latest.current); });
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver((list) => { const e = list.at(-1)!; seen = e.isIntersecting; place(); wake(); }, { threshold: assemble ? 0 : 0.15 }); io.observe(cv);
    if (assemble && !calm) addEventListener('scroll', place, { passive: true });
    cv.addEventListener('pointermove', move); cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointerleave', out); cv.addEventListener('pointercancel', out);
    return () => {
      live = false; seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('scroll', place);
      cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointerleave', out); cv.removeEventListener('pointercancel', out);
    };
  }, [assemble]);

  useEffect(() => { show.current(latest.current); }, [id]);

  return <canvas ref={ref} className={className} style={{ touchAction: 'pan-y' }} aria-hidden />;
}
