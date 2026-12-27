'use client';
import { useEffect, useRef } from 'react';
import { Lang, PROGRAM } from '@/lib/event';
import { SPEAKERS } from '@/lib/speakers';
import { T } from '@/lib/text';
import { FONT, raster } from '@/lib/dots';
import s from './Speakers.module.css';

const N = 34, M = 40, G = 12; // sütun, sətir, nöqtə arası

function Initials({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d')!, card = cv.closest('li')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const text = name.split(' ').map((w) => w[0]).join('');
    let v = new Float32Array(N * M), f = 0, on = false, x = 0, y = 0, raf = 0;
    const load = () => {
      v = raster(N, M, (g) => {
        g.font = `800 100px ${FONT}`;
        const size = Math.min(30, (N * 0.86 * 100) / g.measureText(text).width);
        g.font = `800 ${size}px ${FONT}`; g.fillText(text, N / 2, M / 2 + size * 0.36);
      });
      draw();
    };
    const draw = () => {
      c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = '#131416'; c.beginPath();
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
        let px = (i + 0.5) * G, py = (j + 0.5) * G;
        const dx = px - x, dy = py - y, d = Math.hypot(dx, dy) || 1, k = Math.max(0, 1 - d / 150) ** 2 * f;
        px += (dx / d) * k * 22; py += (dy / d) * k * 22;
        const r = G * Math.min(0.55, 0.09 + v[j * N + i] * 0.4 + k * 0.16);
        c.moveTo(px + r, py); c.arc(px, py, r, 0, 6.2832);
      }
      c.fill();
    };
    const loop = () => { f += ((on ? 1 : 0) - f) * 0.14; draw(); raf = on || f > 0.01 ? requestAnimationFrame(loop) : 0; };
    const move = (e: PointerEvent) => {
      if (calm) return;
      const b = cv.getBoundingClientRect(); x = ((e.clientX - b.left) / b.width) * cv.width; y = ((e.clientY - b.top) / b.height) * cv.height;
      on = true; if (!raf) raf = requestAnimationFrame(loop);
    };
    const out = () => { on = false; };
    load(); document.fonts.load(`800 40px ${FONT}`, text).then(load);
    card.addEventListener('pointermove', move); card.addEventListener('pointerdown', move);
    card.addEventListener('pointerleave', out); card.addEventListener('pointercancel', out);
    return () => {
      cancelAnimationFrame(raf);
      card.removeEventListener('pointermove', move); card.removeEventListener('pointerdown', move);
      card.removeEventListener('pointerleave', out); card.removeEventListener('pointercancel', out);
    };
  }, [name]);
  return <canvas ref={ref} width={N * G} height={M * G} aria-hidden />;
}

export default function Speakers({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <ul className={s.grid}>
        {SPEAKERS.map((p) => {
          const ses = PROGRAM.find((x) => x.id === p.session), name = ses && t.sessions[ses.id][0], times = PROGRAM.filter((x) => t.sessions[x.id][0] === name).map((x) => x.from).join(t.spk.and);
          return (
            <li key={p.name} className={s.card}>
              <div className={s.pic}>
                {p.photo ? <img src={p.photo} alt={p.name} /> : <Initials name={p.name} />}
                {p.sample && <span className={s.tag}>{t.spk.sample}</span>}
              </div>
              <h3>{p.name}</h3>
              <p>{p.role[lang]}</p>
              <p className={s.topic}>{p.topic?.[lang] || (ses && t.sessions[ses.id][1])}</p>
              <div className={s.links}>
                {ses && <a href="#proqram"><b>{t.halls[ses.hall][0]}</b>, {times}</a>}
                {p.link && <a href={p.link} target="_blank" rel="noopener"><b>LinkedIn</b></a>}
              </div>
            </li>
          );
        })}
      </ul>
      {SPEAKERS.some((p) => p.sample) && <p className="note">{t.spk.note}</p>}
    </>
  );
}
