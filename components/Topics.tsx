'use client';
import { useState } from 'react';
import type { Lang } from '@/lib/event';
import { T } from '@/lib/text';

export default function Topics({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(0);
  return (
    <div className="topics">
      {T[lang].topics.list.map((t, i) => (
        <div key={t.name} className={on === i ? 'topic on' : 'topic'}>
          <h3><button id={`t${i}`} aria-expanded={on === i} aria-controls={`p${i}`} onClick={() => setOn(on === i ? -1 : i)}>{t.name}<i aria-hidden /></button></h3>
          <div className="fold" id={`p${i}`} role="region" aria-labelledby={`t${i}`} inert={on !== i}>
            <div><div className="tbody">
              <p>{t.text}</p>
              <ul>{t.learn.map((l) => <li key={l}>{l}</li>)}</ul>
              <ol className="flow" style={{ '--n': t.flow.length } as React.CSSProperties}>{t.flow.map((f) => <li key={f}>{f}</li>)}</ol>
            </div></div>
          </div>
        </div>
      ))}
    </div>
  );
}
