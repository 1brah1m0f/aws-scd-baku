'use client';
import { useEffect, useRef, useState } from 'react';
import { HALLS, Session } from '@/lib/event';
import { ALL, MINE, SIZES, Size, drawProgram, loadArt } from '@/lib/poster';
import s from './ProgramShare.module.css';

// mode boşdursa bağlıdır, doludursa həmin hissənin şəkli açılır
export default function ProgramShare({ mode, setMode, plan }: { mode: string; setMode: (m: string) => void; plan: Session[] }) {
  const box = useRef<HTMLDialogElement>(null), old = useRef('');
  const [size, setSize] = useState<Size>('post'), [pic, setPic] = useState<{ file: File; url: string } | null>(null), [touch, setTouch] = useState(false), [err, setErr] = useState(false);
  const key = plan.map((p) => p.id).join();

  useEffect(() => { const d = box.current!; if (mode && !d.open) d.showModal(); if (!mode && d.open) d.close(); }, [mode]);
  useEffect(() => {
    if (!mode) return;
    let dead = false; setErr(false);
    loadArt().then((art) => {
      if (dead) return;
      const cv = document.createElement('canvas'); [cv.width, cv.height] = SIZES[size];
      drawProgram(cv.getContext('2d')!, size, mode, plan, art);
      cv.toBlob((b) => {
        if (dead || !b) return;
        const file = new File([b], `aws-scd-proqram-${size}.png`, { type: 'image/png' }), url = URL.createObjectURL(b), was = old.current;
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
    <dialog ref={box} className={s.box} aria-labelledby="ps-h" onClose={() => setMode('')} onClick={(e) => { if (e.target === box.current) setMode(''); }}>
      <div className={s.in}>
        <div className={s.pic} data-s={size}>{pic && mode && <img src={pic.url} alt={`Proqram şəkli: ${mode}`} />}</div>
        <div className={s.ctl}>
          <div className={s.head}><h3 id="ps-h">Instagram üçün şəkil</h3><button type="button" onClick={() => setMode('')}>Bağla</button></div>
          <span>Nə görünsün?</span>
          {seg([ALL, ...HALLS.map((h) => h.name), ...(plan.length ? [MINE] : [])].map((h) => [h, h === ALL ? 'Bütün proqram' : h]), mode, setMode, 'Nə görünsün?')}
          <span>Ölçü</span>
          {seg([['post', 'Post'], ['story', 'Story']], size, (v) => setSize(v as Size), 'Ölçü')}
          <button type="button" className={`btn hot ${s.go}`} disabled={!pic} onClick={share}>{touch ? 'Paylaş' : 'Şəkli yüklə'}</button>
          {err ? <p role="alert">Şəkil hazırlanmadı. İnterneti yoxla, pəncərəni bağlayıb yenidən aç.</p>
            : <p>{touch ? 'Açılan siyahıdan Instagram-ı seç.' : 'Yüklənən şəkli Instagram-da paylaş. Telefondan açsan, birbaşa göndərə bilərsən.'}</p>}
        </div>
      </div>
    </dialog>
  );
}
