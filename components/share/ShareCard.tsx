'use client';
import { useEffect, useRef, useState } from 'react';
import { CARDS, MOVES, SIZES, TONE, paint, setFont } from '@/lib/cards';
import { Art, loadArt } from '@/lib/poster';
import { FONT } from '@/lib/raster';
import { T } from '@/lib/text';
import s from './ShareCard.module.css';

type Size = 'post' | 'story';
const AWAKE = 5000;

export default function ShareCard() {
  const t = T.card;
  const big = useRef<HTMLCanvasElement>(null), strip = useRef<HTMLDivElement>(null);
  const ptr = useRef({ x: 0, y: 0, f: 0, on: false });
  const time = useRef(0.6); // the card's own clock, stands still while it rests
  const typing = useRef(false);
  const [card, setCard] = useState('qlobus'), [name, setName] = useState(''), [friend, setFriend] = useState('');
  const [verb, setVerb] = useState(t.verbs[0]), [tone, setTone] = useState<Record<string, string>>(TONE), [size, setSize] = useState<Size>('post');
  const [photo, setPhoto] = useState<{ img: ImageBitmap } | null>(null), [ready, setReady] = useState(0), [logos, setLogos] = useState<Art['logos'] | null>(null), [err, setErr] = useState('');
  const opt = (id: string) => ({ name, friend, verb, size, photo, logos, theme: tone[id] });

  useEffect(() => { setFont(FONT); loadArt().then((a) => setLogos(a.logos)).catch(() => {}).finally(() => setReady(1)); }, []);

  // Small previews: one per frame and after typing settles, so the form stays quick
  useEffect(() => {
    if (!ready) return;
    const queue = [...strip.current!.querySelectorAll('canvas')];
    let raf = 0;
    const next = () => {
      const cv = queue.shift(); if (!cv) return;
      const [w, h] = SIZES[size]; cv.width = w / 3; cv.height = h / 3;
      const c = cv.getContext('2d')!; c.scale(1 / 3, 1 / 3); paint(c, cv.dataset.c!, { ...opt(cv.dataset.c!), t: 0.6 });
      raf = requestAnimationFrame(next);
    };
    const wait = setTimeout(next, 250);
    return () => { clearTimeout(wait); cancelAnimationFrame(raf); };
  }, [name, friend, verb, size, photo, tone, ready, logos]);

  // Large card: a new design shows at once, while typed text waits for a short pause between keys
  const redraw = useRef(() => {});
  useEffect(() => {
    redraw.current = () => paint(big.current!.getContext('2d')!, card, { ...opt(card), t: time.current, ptr: ptr.current });
    const wait = setTimeout(() => redraw.current(), typing.current ? 120 : 0);
    typing.current = false;
    return () => clearTimeout(wait);
  }, [card, name, friend, verb, size, photo, tone, ready, logos]);

  // Globe and Invite move for a few seconds when they appear or are touched, then slow down and rest
  useEffect(() => {
    if (!MOVES.includes(card) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = big.current!, p = ptr.current;
    let raf = 0, last = 0, until = 0, seen = false;
    const loop = (now: number) => {
      const pace = Math.max(0, Math.min(1, (until - now) / 1200));
      if (!seen || (!pace && p.f < 0.01)) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      if (now - last < 32) return;
      time.current += (Math.min(now - last, 50) / 1000) * pace; last = now;
      p.f += ((p.on ? pace : 0) - p.f) * 0.2; redraw.current();
    };
    const wake = () => { until = performance.now() + AWAKE; if (seen && !raf) raf = requestAnimationFrame(loop); };
    const rest = () => { until = 0; };
    const io = new IntersectionObserver((all) => { seen = all[all.length - 1].isIntersecting; if (seen) wake(); }), form = cv.closest('form')!;
    io.observe(cv); cv.addEventListener('pointermove', wake); cv.addEventListener('pointerdown', wake); form.addEventListener('input', rest);
    return () => { cancelAnimationFrame(raf); io.disconnect(); cv.removeEventListener('pointermove', wake); cv.removeEventListener('pointerdown', wake); form.removeEventListener('input', rest); };
  }, [card]);

  const pick = async (f?: File) => {
    if (!f) return;
    try {
      const full = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(full.width, full.height));
      // phone photos are huge, the card needs 1600 px at most
      const img = await createImageBitmap(full, { resizeWidth: Math.round(full.width * k), resizeHeight: Math.round(full.height * k), resizeQuality: 'high' });
      full.close(); photo?.img.close(); setPhoto({ img }); setCard('foto'); setErr('');
    } catch { setErr(t.bad); }
  };
  const save = () => {
    const cv = document.createElement('canvas'); [cv.width, cv.height] = SIZES[size];
    paint(cv.getContext('2d')!, card, { ...opt(card), t: time.current });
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
  const seg = (label: string, list: [string, string][], v: string, set: (v: string) => void) => <div className="seg" role="group" aria-label={label}>{list.map(([k, l]) => <button type="button" key={k} aria-pressed={k === v} onClick={() => set(k)}>{l}</button>)}</div>;

  return (
    <form className={s.form} onSubmit={(e) => { e.preventDefault(); save(); }}>
      <div className={s.names}>
        <label htmlFor="nm">{t.name}</label>
        <input id="nm" value={name} maxLength={32} autoComplete="name" onChange={(e) => { typing.current = true; setName(e.target.value); }} placeholder={t.nameEx} />
        {card === 'cagiris' && <><label htmlFor="fr">{t.friend}</label><input id="fr" value={friend} maxLength={20} onChange={(e) => { typing.current = true; setFriend(e.target.value); }} placeholder={t.friendEx} /></>}
      </div>
      <div className={s.view} data-size={size}>
        <div className={s.stage}>
          <canvas ref={big} width={SIZES[size][0]} height={SIZES[size][1]} role="img" aria-label={`${t.alt}: ${name || t.you}, ${verb}`}
            onPointerMove={move} onPointerDown={move} onPointerLeave={out} onPointerCancel={out} />
        </div>
        <div className={s.strip} ref={strip} role="group" aria-label={t.pick}>
          {CARDS.map((c) => <button type="button" key={c} aria-pressed={c === card} onClick={() => setCard(c)}><canvas data-c={c} aria-hidden />{t.names[c as keyof typeof t.names]}</button>)}
        </div>
      </div>
      <div className={s.rest}>
        <div className={s.opts}>
          <div><label className={`btn line ${s.file}`}>{photo ? t.photo2 : t.photo}<input type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} /></label>{err && <p role="alert">{err}</p>}</div>
          <div className={s.group}><span>{t.verb}</span>{seg(t.verb, t.verbs.map((v) => [v, v]), verb, setVerb)}</div>
          <div className={s.group}><span>{t.color}</span>{seg(t.color, Object.entries(t.themes), tone[card], (k) => setTone({ ...tone, [card]: k }))}</div>
          <div className={s.group}><span>{t.size}</span>{seg(t.size, [['post', 'Post'], ['story', 'Story']], size, (v) => setSize(v as Size))}</div>
        </div>
        <div className={s.end}>
          <button className={`btn ${s.go}`} type="submit">{t.go}</button>
          <p className={s.fine}>{t.note}</p>
        </div>
      </div>
    </form>
  );
}
