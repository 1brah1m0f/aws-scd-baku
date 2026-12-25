'use client';
import { useEffect, useRef, useState } from 'react';
import { EVENT, TOPICS } from '@/lib/event';
import { FONT, raster } from '@/lib/dots';

const W = 1080, H = 1350, GAP = 9;

function paint(c: CanvasRenderingContext2D, name: string, topic: string, mx: number, my: number) {
  c.fillStyle = '#f04e00'; c.fillRect(0, 0, W, H);
  const cols = W / GAP, rows = 96, words = (name.trim() || 'Sənin adın').split(/\s+/);
  const lines = words.length > 3 ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')] : words;
  const v = raster(cols, rows, (g) => {
    g.font = `800 100px ${FONT}`;
    const size = Math.min((rows * 0.94) / lines.length / 0.98, ...lines.map((l) => (cols * 0.88 * 100) / g.measureText(l).width));
    g.font = `800 ${size}px ${FONT}`;
    lines.forEach((l, i) => g.fillText(l, cols / 2, rows / 2 + (i - (lines.length - 1) / 2) * size * 0.98 + size * 0.33));
  });
  c.fillStyle = '#131416'; c.beginPath();
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const px = (x + 0.5) * GAP, py = 210 + y * GAP, f = Math.max(0, 1 - Math.hypot(px - mx, py - my) / 260) ** 2;
    const r = GAP * Math.min(0.55, 0.1 + v[y * cols + x] * 0.4 + f * 0.22);
    c.moveTo(px + r, py); c.arc(px, py, r, 0, 6.2832);
  }
  c.fill();
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.font = `600 46px ${FONT}`; c.fillText('Mən gəlirəm', 60, 118);
  c.textAlign = 'right'; c.font = `500 34px ${FONT}`; c.fillText(topic, W - 60, 116);
  c.textAlign = 'left'; c.font = `700 62px ${FONT}`;
  c.fillText('AWS Student', 60, 1176); c.fillText('Community Day Odlar Yurdu', 60, 1244);
  c.font = `500 34px ${FONT}`; c.fillText(`${EVENT.dateText}, ${EVENT.timeText}`, 60, 1302);
}

export default function ShareCard() {
  const ref = useRef<HTMLCanvasElement>(null), m = useRef([-999, -999]);
  const [name, setName] = useState(''), [topic, setTopic] = useState(TOPICS[1].name);
  const draw = () => { const c = ref.current?.getContext('2d'); if (c) paint(c, name, topic, m.current[0], m.current[1]); };
  useEffect(() => { draw(); document.fonts.load(`800 40px ${FONT}`, 'Aaəğış').then(draw); });

  const save = () => {
    m.current = [-999, -999]; draw();
    ref.current!.toBlob(async (b) => {
      if (!b) return;
      const f = new File([b], 'aws-scd-baku.png', { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) {
        try { await navigator.share({ files: [f] }); return; } catch (e) { if ((e as Error).name === 'AbortError') return; }
      }
      const u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    });
  };
  return (
    <div className="share">
      <div>
        <h2>Gəldiyini göstər</h2>
        <p className="lead">Adını yaz, kart dərhal hazır olsun. Instagram və LinkedIn üçün şəkil kimi yüklənir.</p>
        <form onSubmit={(e) => { e.preventDefault(); save(); }}>
          <label htmlFor="nm">Ad və soyad</label>
          <input id="nm" value={name} maxLength={32} autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder="Məsələn, Aysel Quliyeva" />
          <fieldset><legend>Ən çox maraqlandığın mövzu</legend>
            <div className="seg">{TOPICS.map((t) => <button type="button" key={t.name} aria-pressed={t.name === topic} onClick={() => setTopic(t.name)}>{t.name}</button>)}</div>
          </fieldset>
          <button className="btn" type="submit">Kartı yüklə</button>
          <p className="note">Kart yalnız paylaşmaq üçündür, qeydiyyatı əvəz etmir. Adın heç yerə göndərilmir.</p>
        </form>
      </div>
      <canvas ref={ref} width={W} height={H} role="img" aria-label={`Paylaşım kartı: ${name || 'sənin adın'}, ${topic}`}
        onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); m.current = [((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * H]; draw(); }}
        onPointerLeave={() => { m.current = [-999, -999]; draw(); }} />
    </div>
  );
}
