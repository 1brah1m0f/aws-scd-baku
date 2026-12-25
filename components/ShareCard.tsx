'use client';
import { useEffect, useRef, useState } from 'react';
import { CARDS, SIZES, THEMES, TONE, VERBS, paint, setFont } from '@/lib/cards';
import { FONT } from '@/lib/dots';
import s from './ShareCard.module.css';

const LIST = CARDS.filter((c) => c.id !== 'elan');
type Size = 'post' | 'story';

export default function ShareCard() {
  const big = useRef<HTMLCanvasElement>(null), strip = useRef<HTMLDivElement>(null);
  const ptr = useRef({ x: 0, y: 0, f: 0, on: false });
  const [card, setCard] = useState('portret'), [name, setName] = useState(''), [friend, setFriend] = useState('');
  const [verb, setVerb] = useState(VERBS[0]), [tone, setTone] = useState<Record<string, string>>(TONE), [size, setSize] = useState<Size>('post');
  const [photo, setPhoto] = useState<{ img: ImageBitmap } | null>(null), [ready, setReady] = useState(0), [err, setErr] = useState('');
  const opt = (id: string) => ({ name, friend, verb, size, photo, theme: tone[id] });

  useEffect(() => { Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${FONT}`, 'Aaəğış'))).then(() => { setFont(FONT); setReady(1); }); }, []);

  // kiçik nümunələr
  useEffect(() => {
    strip.current?.querySelectorAll('canvas').forEach((cv) => {
      const [w, h] = SIZES[size]; cv.width = w / 3; cv.height = h / 3;
      const c = cv.getContext('2d')!; c.scale(1 / 3, 1 / 3); paint(c, cv.dataset.c!, { ...opt(cv.dataset.c!), t: 0.6 });
    });
  }, [name, friend, verb, size, photo, tone, ready]);

  // böyük kart: yalnız ekranda görünəndə hərəkət edir
  useEffect(() => {
    const cv = big.current!, c = cv.getContext('2d')!, p = ptr.current; let raf = 0, last = 0;
    const draw = (t: number) => paint(c, card, { ...opt(card), t, ptr: p });
    draw(0.6);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const loop = (n: number) => { raf = requestAnimationFrame(loop); p.f += ((p.on ? 1 : 0) - p.f) * 0.14; if (n - last > 30) { last = n; draw(n / 1000); } };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }); io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [card, name, friend, verb, size, photo, tone, ready]);

  const pick = async (f?: File) => {
    if (!f) return;
    try { setPhoto({ img: await createImageBitmap(f) }); setCard('portret'); setErr(''); } catch { setErr('Bu şəkil açılmadı, JPG və ya PNG seç.'); }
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
        <h2>Gəldiyini göstər</h2>
        <p className="lead">Dizaynı seç, adını yaz, istəsən şəklini əlavə et. Post və ya story kimi paylaş.</p>
      </div>
      <form className={s.form} onSubmit={(e) => { e.preventDefault(); save(); }}>
        <label htmlFor="nm">Ad və soyad</label>
        <input id="nm" value={name} maxLength={32} autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder="Məsələn, Aysel Quliyeva" />
        {card === 'cagiris' && <><label htmlFor="fr">Kimi çağırırsan?</label><input id="fr" value={friend} maxLength={20} onChange={(e) => setFriend(e.target.value)} placeholder="Dostunun adı" /></>}
        {card === 'portret' && <div><label className={`btn line ${s.file}`}>{photo ? 'Şəkli dəyiş' : 'Şəklini əlavə et'}<input type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} /></label>{err && <p role="alert">{err}</p>}</div>}
        <span className={s.lb}>Yazı</span>{seg(VERBS.map((v) => [v, v]), verb, setVerb)}
        <span className={s.lb}>Rəng</span>{seg(Object.entries(THEMES).map(([k, t]) => [k, t.label]), tone[card], (k) => setTone({ ...tone, [card]: k }))}
        <span className={s.lb}>Ölçü</span>{seg([['post', 'Post'], ['story', 'Story']], size, (v) => setSize(v as Size))}
        <button className={`btn ${s.go}`} type="submit">Yüklə və paylaş</button>
        <p className="note">Kart qeydiyyatı əvəz etmir. Adın və şəklin heç yerə göndərilmir.</p>
      </form>
      <div className={s.view}>
        <canvas ref={big} width={SIZES[size][0]} height={SIZES[size][1]} role="img" aria-label={`Paylaşım kartı: ${name || 'sənin adın'}, ${verb}`}
          onPointerMove={move} onPointerDown={move} onPointerLeave={out} onPointerCancel={out} />
        <div className={s.strip} ref={strip} role="group" aria-label="Dizayn seç">
          {LIST.map((c) => <button type="button" key={c.id} aria-pressed={c.id === card} onClick={() => setCard(c.id)}><canvas data-c={c.id} aria-hidden />{c.name}</button>)}
        </div>
      </div>
    </div>
  );
}
