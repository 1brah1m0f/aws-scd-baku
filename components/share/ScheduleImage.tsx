'use client';
import { useEffect, useRef, useState } from 'react';
import { HALLS, Hall, Session } from '@/lib/event';
import { T } from '@/lib/text';
import { ALL, MINE, SIZES, Size, drawProgram, loadArt } from '@/lib/poster';
import s from './ScheduleImage.module.css';

// An empty mode means closed, otherwise it names the part of the schedule to draw
export default function ScheduleImage({ mode, setMode, plan }: { mode: string; setMode: (m: string) => void; plan: Session[] }) {
  const t = T, p = t.pic;
  const box = useRef<HTMLDialogElement>(null), old = useRef('');
  const [size, setSize] = useState<Size>('post'), [pic, setPic] = useState<{ file: File; url: string } | null>(null), [touch, setTouch] = useState(false), [err, setErr] = useState(false);
  const key = plan.map((x) => x.id).join();

  useEffect(() => { const d = box.current!; if (mode && !d.open) d.showModal(); if (!mode && d.open) d.close(); }, [mode]);
  // leaving the page must close it, otherwise it comes back open but no longer modal
  useEffect(() => { const d = box.current!; return () => d.close(); }, []);
  useEffect(() => {
    if (!mode) return;
    let dead = false; setErr(false);
    loadArt().then((art) => {
      if (dead) return;
      const cv = document.createElement('canvas'); [cv.width, cv.height] = SIZES[size];
      drawProgram(cv.getContext('2d')!, size, mode, plan, art);
      cv.toBlob((b) => {
        if (dead || !b) return;
        const file = new File([b], `aws-scd-schedule-${size}.png`, { type: 'image/png' }), url = URL.createObjectURL(b), was = old.current;
        old.current = url; setPic({ file, url }); setTouch(matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [file] }));
        if (was) setTimeout(() => URL.revokeObjectURL(was), 1000);
      }, 'image/png');
    }).catch(() => { if (!dead) setErr(true); });
    return () => { dead = true; };
  }, [mode, size, key]);

  const share = async () => {
    if (!pic) return;
    if (touch) { try { await navigator.share({ files: [pic.file] }); return; } catch (e) { if ((e as Error).name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = pic.url; a.download = pic.file.name; a.click();
  };
  const seg = (list: string[][], v: string, set: (v: string) => void, label: string) => <div className="seg" role="group" aria-label={label}>{list.map(([k, t]) => <button type="button" key={k} aria-pressed={k === v} onClick={() => set(k)}>{t}</button>)}</div>;

  return (
    <dialog ref={box} className={s.box} aria-labelledby="ps-h" onClose={() => { if (!box.current?.open) setMode(''); }} onClick={(e) => { if (e.target === box.current) setMode(''); }}>
      <div className={s.in}>
        <div className={s.pic} data-s={size}>{pic && mode && <img src={pic.url} alt={p.alt} />}</div>
        <div className={s.ctl}>
          <div className={s.head}><h3 id="ps-h">{t.prog.share}</h3><button type="button" onClick={() => setMode('')}>{p.close}</button></div>
          <span>{p.which}</span>
          {seg([[ALL, p.full], ...HALLS.map((h: Hall) => [h, t.halls[h][0]]), ...(plan.length ? [[MINE, t.prog.plan]] : [])], mode, setMode, p.which)}
          <span>{p.size}</span>
          {seg([['post', 'Post'], ['story', 'Story']], size, (v) => setSize(v as Size), p.size)}
          <button type="button" className={`btn hot ${s.go}`} disabled={!pic} onClick={share}>{touch ? p.share : p.save}</button>
          {err ? <p role="alert">{p.fail}</p>
            : <p>{touch ? p.phone : p.desk}</p>}
        </div>
      </div>
    </dialog>
  );
}
