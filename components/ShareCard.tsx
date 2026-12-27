'use client';
import { useEffect, useRef, useState } from 'react';
import { CARDS, MOVES, SIZES, TONE, paint, setFont } from '@/lib/cards';
import { FONT } from '@/lib/dots';
import type { Lang } from '@/lib/event';
import { loadArt } from '@/lib/poster';
import { T } from '@/lib/text';
import s from './ShareCard.module.css';

type Size = 'post' | 'story';

export default function ShareCard({ lang }: { lang: Lang }) {
  const t = T[lang].card;
  const big = useRef<HTMLCanvasElement>(null), strip = useRef<HTMLDivElement>(null);
  const ptr = useRef({ x: 0, y: 0, f: 0, on: false });
  const [card, setCard] = useState('qlobus'), [name, setName] = useState(''), [friend, setFriend] = useState('');
  const [verb, setVerb] = useState(t.verbs[0]), [tone, setTone] = useState<Record<string, string>>(TONE), [size, setSize] = useState<Size>('post');
  const [photo, setPhoto] = useState<{ img: ImageBitmap } | null>(null), [ready, setReady] = useState(0), [logos, setLogos] = useState<HTMLImageElement[] | null>(null), [err, setErr] = useState('');
  const opt = (id: string) => ({ lang, name, friend, verb, size, photo, logos, theme: tone[id] });

  useEffect(() => { Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${FONT}`, 'Aaəğış'))).then(() => { setFont(FONT); setReady(1); }); loadArt().then((a) => setLogos(a.slice(1))).catch(() => {}); }, []);

  // kiçik nümunələr
  useEffect(() => {
    strip.current?.querySelectorAll('canvas').forEach((cv) => {
      const [w, h] = SIZES[size]; cv.width = w / 3; cv.height = h / 3;
      const c = cv.getContext('2d')!; c.scale(1 / 3, 1 / 3); paint(c, cv.dataset.c!, { ...opt(cv.dataset.c!), t: 0.6 });
    });
  }, [name, friend, verb, size, photo, tone, ready, logos]);

  // böyük kart: yalnız ekranda görünəndə hərəkət edir
  useEffect(() => {
    const cv = big.current!, c = cv.getContext('2d')!, p = ptr.current; let raf = 0, last = 0;
    const draw = (t: number) => paint(c, card, { ...opt(card), t, ptr: p });
    draw(0.6);
    if (!MOVES.includes(card) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const loop = (n: number) => { raf = requestAnimationFrame(loop); p.f += ((p.on ? 1 : 0) - p.f) * 0.14; if (n - last > 30) { last = n; draw(n / 1000); } };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }); io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [card, name, friend, verb, size, photo, tone, ready, logos]);

  const pick = async (f?: File) => {
    if (!f) return;
    try { setPhoto({ img: await createImageBitmap(f) }); setCard('foto'); setErr(''); } catch { setErr(t.bad); }
  };
  const save = () => {
    const cv = document.createElement('canvas'); [cv.width, cv.height] = SIZES[size];
    paint(cv.getContext('2d')!, card, { ...opt(card), t: 0.6 });
    cv.toBlob(async (b) => {
      if (!b) return;
      const f = new File([b], 'aws-scd-odlar-yurdu.png', { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) {
        try { await navigator.share({ files: [f] }); return; } catch (e) { if ((e as Error).name === 'AbortError') return; }
      }
      const u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    });
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), [w, h] = SIZES[size];
    Object.assign(ptr.current, { x: ((e.clientX - b.left) / b.width) * w, y: ((e.clientY - b.top) / b.height) * h, on: true });
  };
  const out = () => { ptr.current.on = false; };
  const seg = (list: [string, string][], v: string, set: (v: string) => void) => <div className="seg">{list.map(([k, l]) => <button type="button" key={k} aria-pressed={k === v} onClick={() => set(k)}>{l}</button>)}</div>;

  return (
    <div className={s.box}>
      <div className={s.text}>
        <h2>{t.title}</h2>
        <p className="lead">{t.lead}</p>
      </div>
      <form className={s.form} onSubmit={(e) => { e.preventDefault(); save(); }}>
        <label htmlFor="nm">{t.name}</label>
        <input id="nm" value={name} maxLength={32} autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder={t.nameEx} />
        {card === 'cagiris' && <><label htmlFor="fr">{t.friend}</label><input id="fr" value={friend} maxLength={20} onChange={(e) => setFriend(e.target.value)} placeholder={t.friendEx} /></>}
        <div className={s.add}><label className={`btn line ${s.file}`}>{photo ? t.photo2 : t.photo}<input type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} /></label>{err && <p role="alert">{err}</p>}</div>
        <span className={s.lb}>{t.verb}</span>{seg(t.verbs.map((v) => [v, v]), verb, setVerb)}
        <span className={s.lb}>{t.color}</span>{seg(Object.entries(t.themes), tone[card], (k) => setTone({ ...tone, [card]: k }))}
        <span className={s.lb}>{t.size}</span>{seg([['post', 'Post'], ['story', 'Story']], size, (v) => setSize(v as Size))}
        <button className={`btn ${s.go}`} type="submit">{t.go}</button>
        <p className="note">{t.note}</p>
      </form>
      <div className={s.view}>
        <canvas ref={big} width={SIZES[size][0]} height={SIZES[size][1]} role="img" aria-label={`${t.alt}: ${name || t.you}, ${verb}`}
          onPointerMove={move} onPointerDown={move} onPointerLeave={out} onPointerCancel={out} />
        <div className={s.strip} ref={strip} role="group" aria-label={t.pick}>
          {CARDS.map((c) => <button type="button" key={c} aria-pressed={c === card} onClick={() => setCard(c)}><canvas data-c={c} aria-hidden />{t.names[c as keyof typeof t.names]}</button>)}
        </div>
      </div>
    </div>
  );
}
