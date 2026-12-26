'use client';
import { useState } from 'react';
import { QUIZ } from '@/lib/quiz';
import { EVENT } from '@/lib/event';

export default function Quiz() {
  const [n, setN] = useState(0), [picks, setPicks] = useState<number[]>([]), [done, setDone] = useState(false);
  const cur = QUIZ[n], pick = picks[n], score = picks.filter((p, i) => p === QUIZ[i].ok).length;
  const reset = () => { setN(0); setPicks([]); };
  const share = async () => {
    const text = `AWS testindən ${QUIZ.length} sualdan ${score}-ni düz tapdım. Sən neçəsini bilirsən?\n${EVENT.url}/#test`;
    try { if (matchMedia('(pointer: coarse)').matches && navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); } } catch {}
  };
  return (
    <div className="quiz">
      <div className="bars" aria-hidden>{QUIZ.map((q, i) => <i key={i} data-s={picks[i] === undefined ? (i === n ? 'now' : '') : picks[i] === q.ok ? 'ok' : 'no'} />)}</div>
      {n < QUIZ.length ? (
        <>
          <h3 key={n}>{cur.q}</h3>
          <div className="opts">{cur.a.map((a, i) => (
            <button key={a} disabled={pick !== undefined} data-s={pick === undefined ? '' : i === cur.ok ? 'ok' : i === pick ? 'no' : 'off'} onClick={() => setPicks([...picks, i])}>{a}</button>
          ))}</div>
          <div className="why" aria-live="polite">{pick !== undefined && <><p><b>{pick === cur.ok ? 'Düzdür.' : 'Düz deyil.'}</b> {cur.why}</p><button className="btn" onClick={() => setN(n + 1)}>{n + 1 < QUIZ.length ? 'Növbəti sual' : 'Nəticəyə bax'}</button></>}</div>
        </>
      ) : (
        <div aria-live="polite">
          <h3>{QUIZ.length} sualdan {score} düz cavab</h3>
          <p className="after">{score === QUIZ.length ? 'Əsasları bilirsən. Workshopa gəl, bir addım da irəli gedək.' : score > 2 ? 'Yaxşı başlanğıcdır. Qalanını apreldə birlikdə tamamlayarıq.' : 'Narahat olma, tədbirin yarısı məhz sıfırdan başlayanlar üçündür.'}</p>
          <div className="act"><button className="btn" onClick={share}>{done ? 'Kopyalandı' : 'Nəticəni paylaş'}</button><button className="btn line" onClick={reset}>Yenidən başla</button></div>
        </div>
      )}
    </div>
  );
}
