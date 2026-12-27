import { RefObject, useEffect } from 'react';

const minutes = (time: string) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
const label = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/**
 * Runs the day while the timetable scrolls past the middle of the screen. The orange line passes behind
 * the sessions; a session fills up while its time runs and goes back to normal when it is over.
 */
export function useClock(grid: RefObject<HTMLOListElement | null>, clock: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = grid.current!, line = clock.current!, chip = line.firstElementChild!;
    let raf = 0, seen = false;
    let marks: { li: HTMLElement; y: number; min: number }[] = [];
    let cells: { li: HTMLElement; fill: HTMLElement; y: number; h: number; dots: boolean }[] = [];

    // Positions are read only when the layout changes, a scroll reads one rectangle
    const measure = () => {
      marks = [...el.querySelectorAll<HTMLElement>('[data-time]')].filter((li) => li.offsetHeight).map((li) => ({ li, y: li.offsetTop, min: minutes(li.dataset.time!) }));
      cells = [...el.querySelectorAll<HTMLElement>('[data-h]')].filter((li) => li.offsetHeight)
        .map((li) => ({ li, fill: li.querySelector('i')!, y: li.offsetTop, h: li.offsetHeight, dots: 'all' in li.dataset }));
      queue();
    };
    const move = () => {
      raf = 0;
      if (!marks.length) return;
      const last = marks[marks.length - 1], y = Math.max(marks[0].y, innerHeight * 0.55 - el.getBoundingClientRect().top), k = Math.max(0, marks.findLastIndex((m) => m.y <= y));
      const a = marks[k], b = marks[k + 1] ?? a, part = b === a ? 0 : (y - a.y) / (b.y - a.y);
      line.style.transform = `translateY(${Math.min(y, last.y)}px)`;
      chip.textContent = label(Math.round((a.min + part * (b.min - a.min)) / 5) * 5);
      marks.forEach((m, i) => {
        m.li.toggleAttribute('data-now', i === k && y > marks[0].y);
        // the printed time steps aside while the clock is on top of it
        m.li.toggleAttribute('data-near', Math.abs(y - m.y) < 32);
      });
      for (const c of cells) {
        const f = Math.max(0, Math.min(1, (y - c.y) / c.h)), state = f === 0 ? '' : f === 1 ? 'past' : 'now';
        if (state === c.li.dataset.state && state !== 'now') continue;
        c.li.dataset.state = state;
        // dots must not stretch, so they are uncovered instead
        if (c.dots) c.fill.style.clipPath = `inset(0 0 ${(1 - f) * 100}% 0)`; else c.fill.style.transform = `scaleY(${f})`;
      }
    };
    const queue = () => { if (seen && !raf) raf = requestAnimationFrame(move); };
    // a busy page may report several changes at once, the last one counts
    const io = new IntersectionObserver((all) => { seen = all[all.length - 1].isIntersecting; queue(); });
    const ro = new ResizeObserver(measure);
    io.observe(el); ro.observe(el); addEventListener('scroll', queue, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('scroll', queue); };
  }, [grid, clock]);
}
