'use client';
import { useEffect, useRef } from 'react';
import { BOX } from '@/lib/skyline';
import { T } from '@/lib/text';
import { clamp, flames, type Look, type View } from './flames';
import s from './Hero.module.css';

// Easter egg. The real Flame Towers play fire and the national flag on their facades at night.
// Click them, or type "baku" anywhere, and these ones do too.
// "city" sits on the skyline of the hero, "close" is the big drawing at the end of the page.
const VIEWS: Record<'city' | 'close', View> = { city: { x: 400, y: 306, w: 280, h: 380 }, close: { x: 440, y: 376, w: 200, h: 183 } };
const TOUCH: View = { x: 440, y: 396, w: 200, h: 166 };
// The closing show starts by itself, so it stays under 5 seconds and runs once
const TIMES = { city: { flag: 4000, back: 8600, end: 10800 }, close: { flag: 100, back: 3400, end: 4700 } };
const SWEEP = 1100, STILL: Look = { t: 1700, level: 1, flagIn: 0, flagOut: 0, fade: 1, sparks: false };

const pct = (v: number, all: number) => `${(v / all) * 100}%`;
const place = (v: View) => ({ left: pct(v.x - BOX.x, BOX.w), top: pct(v.y - BOX.y, BOX.h), width: pct(v.w, BOX.w), height: pct(v.h, BOX.h) });
const onScreen = (el: Element) => { const b = el.getBoundingClientRect(); return b.bottom > innerHeight * 0.3 && b.top < innerHeight * 0.7; };

type Props = {
  scene: 'city' | 'close';
  /** Window lines of the towers. They light up on hover, the only hint that there is something to click */
  windows?: string[];
};

export default function FlameShow({ scene, windows }: Props) {
  const ref = useRef<HTMLCanvasElement>(null), play = useRef(() => {});
  const city = scene === 'city';

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!, view = VIEWS[scene], time = TIMES[scene];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paint: ReturnType<typeof flames> | null = null;
    let raf = 0, begin = 0, timer = 0, typed = '', playing = false, near = false, done = false, clock = 0;

    // Between shows the hero drawing is empty, and the closing one burns as high as the page is scrolled
    const progress = () => { const b = cv.getBoundingClientRect(); return clamp((innerHeight - b.top) / b.height); };
    const rest = () => {
      if (!paint) return;
      if (city) paint(view, { ...STILL, fade: 0 });
      else if (calm) paint(view, STILL);
      else { const p = progress(); paint(view, { ...STILL, t: clock + p * 2600, level: clamp(p * 1.15 - 0.1) }); }
    };
    const frame = (now: number) => {
      const t = now - begin;
      if (t > time.end) { playing = false; raf = 0; clock += time.end; rest(); return; }
      const show = { flagIn: clamp((t - time.flag) / SWEEP), flagOut: clamp((t - time.back) / SWEEP), sparks: true };
      paint!(view, city
        ? { ...show, t, level: clamp(t / 1500) * clamp((time.end - t) / 900), fade: clamp(t / 350) * clamp((time.end - t) / 700) }
        : { ...show, t: clock + progress() * 2600 + t, level: 1, fade: 1 });
      raf = requestAnimationFrame(frame);
    };
    const size = () => {
      const w = cv.offsetWidth, q = Math.min(devicePixelRatio || 1, 2);
      if (!w || cv.width === Math.round(w * q)) return;
      cv.width = Math.round(w * q); cv.height = Math.round((w * q * view.h) / view.w);
      if (!playing) rest();
    };
    const start = () => { paint ??= flames(c, city); size(); };
    play.current = () => {
      start(); done = true;
      if (calm) {
        paint!(view, { ...STILL, flagIn: 1 });
        clearTimeout(timer); timer = window.setTimeout(rest, 6000);
        return;
      }
      cancelAnimationFrame(raf); playing = true; begin = performance.now(); raf = requestAnimationFrame(frame);
    };

    const scroll = () => {
      if (!near || playing || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; rest();
        if (!done && progress() >= 1) play.current();
      });
    };
    const io = new IntersectionObserver((list) => { const e = list.at(-1)!;
      near = e.isIntersecting;
      if (near) { start(); if (calm) rest(); else scroll(); }
    }, { rootMargin: '200px 0px' });
    const ro = new ResizeObserver(size);
    if (!city) { io.observe(cv); ro.observe(cv); if (!calm) addEventListener('scroll', scroll, { passive: true }); }

    const key = (e: KeyboardEvent) => {
      if (e.key.length !== 1 || (e.target as HTMLElement).closest?.('input, textarea')) return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed !== 'baku') return;
      typed = '';
      // the towers in view answer; if there are none, go up to the hero
      if (onScreen(cv)) play.current();
      else if (city && ![...document.querySelectorAll('[data-flames]')].some(onScreen)) { cv.scrollIntoView({ block: 'center' }); play.current(); }
    };
    addEventListener('keydown', key);
    if (city) console.log('%cHello from Baku.', 'color:#fb8a1c;font:700 20px sans-serif', '\nThe Flame Towers are asleep. Type "baku" on the page to wake them up.');
    return () => {
      cancelAnimationFrame(raf); clearTimeout(timer); io.disconnect(); ro.disconnect();
      removeEventListener('scroll', scroll); removeEventListener('keydown', key);
    };
  }, [scene, city]);

  return (
    <>
      <button type="button" className={city ? s.towers : s.close} style={city ? place(TOUCH) : undefined} onClick={() => play.current()} aria-label={T.hero.flames}>
        {windows && (
          <svg viewBox={`${TOUCH.x} ${TOUCH.y} ${TOUCH.w} ${TOUCH.h}`} aria-hidden>
            {windows.map((d) => <path key={d} d={d} style={{ transitionDelay: `${Math.round(540 - Number(d.split(' ')[1].split('Q')[0])) * 3}ms` }} />)}
          </svg>
        )}
      </button>
      <canvas ref={ref} data-flames className={city ? s.flames : s.closeFlames} style={city ? place(VIEWS.city) : undefined} aria-hidden />
    </>
  );
}
