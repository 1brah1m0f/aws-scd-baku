'use client';
import { useEffect, useRef } from 'react';
import type { Lang } from '@/lib/event';
import { CITIES, HOME, drawGlobe } from '@/lib/globe';
import { T } from '@/lib/text';

export default function Globe({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ref = useRef<HTMLCanvasElement>(null), tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!, tag = tip.current!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let S = 0, raf = 0, last = 0, seen = true, lon = HOME.lon, lat = HOME.lat, vx = 0, idle = 0, drag: { x: number; y: number } | null = null, active = -2;
    const ptr = { x: 0, y: 0, f: 0, on: false };

    const draw = (now: number) => {
      c.clearRect(0, 0, S, S);
      const spots = drawGlobe(c, { cx: S / 2, cy: S / 2, R: S * 0.39, lon, lat, t: now / 1000, ink: '#ffffff', hot: '#fb8a1c', core: '#ffffff', ball: ['#34373d', '#191b1e'], ptr, active }) as [number, number, number][];
      let best = -2, dist = 26;
      if (ptr.on && !drag) for (const [i, x, y] of spots) { const d = Math.hypot(x - ptr.x, y - ptr.y) - (i < 0 ? 6 : 0); if (d < dist) { dist = d; best = i; } }
      active = best;
      const hit = spots.find((s) => s[0] === best);
      tag.style.opacity = hit ? '1' : '0';
      if (hit) { tag.textContent = best < 0 ? t.hero.here : `${t.cities[CITIES[best][1]] || CITIES[best][0]}, ${CITIES[best][1]}`; tag.style.transform = `translate(${cv.offsetLeft + hit[1]}px, ${cv.offsetTop + hit[2]}px) translate(-50%, -165%)`; }
    };
    const loop = (now: number) => {
      raf = seen ? requestAnimationFrame(loop) : 0;
      if (now - last < 24) return;
      last = now; ptr.f += ((ptr.on && !drag ? 1 : 0) - ptr.f) * 0.14;
      if (!drag) {
        lon += vx; vx *= 0.95;
        if (now - idle > 5000) { // toxunulmayanda Bakıya qayıdır
          const goal = HOME.lon + Math.sin(now / 5500) * 9; let d = ((goal - lon + 540) % 360) - 180; if (d < -180) d += 360;
          lon += d * 0.02; lat += (HOME.lat - lat) * 0.02;
        }
      }
      draw(now);
    };
    const size = () => { const q = Math.min(devicePixelRatio || 1, 2); S = cv.getBoundingClientRect().width; cv.width = cv.height = S * q; c.setTransform(q, 0, 0, q, 0, 0); draw(performance.now()); };
    const go = () => { if (!calm && seen && !raf) raf = requestAnimationFrame(loop); };
    const pos = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; ptr.on = true; };
    const down = (e: PointerEvent) => { pos(e); drag = { x: e.clientX, y: e.clientY }; vx = 0; idle = performance.now(); cv.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      pos(e);
      if (drag) { const k = 150 / S, dx = e.clientX - drag.x; lon -= dx * k; vx = -dx * k * 0.6; lat = Math.max(-50, Math.min(60, lat + (e.clientY - drag.y) * k)); drag = { x: e.clientX, y: e.clientY }; }
      idle = performance.now(); if (calm) draw(0);
    };
    const up = () => { drag = null; idle = performance.now(); };
    const out = () => { ptr.on = false; drag = null; if (calm) draw(0); };
    size(); go();
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }); io.observe(cv);
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointerleave', out); cv.addEventListener('pointercancel', out);
    return () => {
      seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointerleave', out); cv.removeEventListener('pointercancel', out);
    };
  }, []);
  return (
    <div className="globe">
      <canvas ref={ref} role="img" aria-label={t.hero.globe} />
      <div ref={tip} className="tip" aria-hidden />
    </div>
  );
}
