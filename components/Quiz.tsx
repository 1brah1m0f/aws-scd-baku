'use client';
import { useState } from 'react';
import { EVENT, Lang } from '@/lib/event';
import { T } from '@/lib/text';

export default function Quiz({ lang }: { lang: Lang }) {
  const t = T[lang].quiz, all = t.list.length;
  const [n, setN] = useState(0), [picks, setPicks] = useState<number[]>([]), [done, setDone] = useState(false);
  const cur = t.list[n], pick = picks[n], score = picks.filter((p, i) => p === t.list[i].ok).length;
  const share = async () => {
    const text = `${t.post(score, all)}\n${EVENT.url}/${lang === 'az' ? '' : 'en'}#test`;
    try { if (matchMedia('(pointer: coarse)').matches && navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); } } catch {}
  };
  return (
    <div className="quiz">
      <div className="bars" aria-hidden>{t.list.map((q, i) => <i key={i} data-s={picks[i] === undefined ? (i === n ? 'now' : '') : picks[i] === q.ok ? 'ok' : 'no'} />)}</div>
      {n < all ? (
        <>
          <h3 key={n}>{cur.q}</h3>
          <div className="opts">{cur.a.map((a, i) => (
            <button key={a} disabled={pick !== undefined} data-s={pick === undefined ? '' : i === cur.ok ? 'ok' : i === pick ? 'no' : 'off'} onClick={() => setPicks([...picks, i])}>{a}</button>
          ))}</div>
          <div className="why" aria-live="polite">{pick !== undefined && <><p><b>{pick === cur.ok ? t.yes : t.no}</b> {cur.why}</p><button className="btn" onClick={() => setN(n + 1)}>{n + 1 < all ? t.next : t.end}</button></>}</div>
        </>
      ) : (
        <div aria-live="polite">
          <h3>{t.score(score, all)}</h3>
          <p className="after">{score === all ? t.top : score > 2 ? t.mid : t.low}</p>
          <div className="act"><button className="btn" onClick={share}>{done ? t.copied : t.share}</button><button className="btn line" onClick={() => { setN(0); setPicks([]); }}>{t.again}</button></div>
        </div>
      )}
    </div>
  );
}
