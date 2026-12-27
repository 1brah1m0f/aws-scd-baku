'use client';
import type { CSSProperties } from 'react';
import DotField from '../dots/DotField';
import Join from '../Join';
import { EVENT } from '@/lib/event';
import { Paint, word } from '@/lib/raster';
import { SPONSORS, Sponsor } from '@/lib/sponsors';
import { T } from '@/lib/text';
import s from './Sponsors.module.css';

const gap = (w: number) => (w < 640 ? w / 52 : w / 118);

/** One line on a wide field. On a phone, two words go under each other so that the letters stay readable */
const sign = (text: string): Paint => (c, cols, rows) => {
  const [first, ...rest] = text.split(/\s+/);
  if (!rest.length || cols > rows * 4) return word(text, 0.9)(c, cols, rows);
  word(first, 0.86)(c, cols, rows / 2); c.translate(0, rows / 2); word(rest.join(' '), 0.86)(c, cols, rows / 2);
};

const Body = ({ p }: { p: Sponsor }) => (
  <>
    {/* --s: a wide logo gets less height, so that all of them look equally heavy */}
    <span className={s.logo} data-name={p.name && true} style={{ '--s': ((p.h / p.w) ** 0.6).toFixed(3) } as CSSProperties}>
      <img src={`/logo/${p.logo}`} alt={p.alt} width={p.w} height={p.h} loading="lazy" />{p.name}
    </span>
    <span className={s.what}>{p.text}</span>
  </>
);

export default function Sponsors() {
  const t = T.sp;
  return (
    <section className={`band ${s.sponsors}`} id="sponsors">
      <h2>{t.title}</h2>
      <ul className={s.wall} data-n={SPONSORS.length}>
        {SPONSORS.map((p) => <li key={p.id}>{p.url ? <a href={p.url} target="_blank" rel="noopener"><Body p={p} /></a> : <div><Body p={p} /></div>}</li>)}
      </ul>
      <div className={s.next}>
        <div className={s.sign}><DotField id="next" paint={sign(t.next)} gap={gap} ink="#131416" dim="#cfd0cb" hot="#f04e00" className="fill" /></div>
        <p>{t.nextText}</p>
      </div>
      <div className={s.offer}>
        <div>
          <h3>{t.cta}</h3>
          <p>{t.ask}</p>
          <Join url={EVENT.sponsorUrl || EVENT.instagram} text={EVENT.sponsorUrl ? t.write : t.dm} className="btn" />
        </div>
        <dl>{t.offer.map(([what, how]) => <div key={what}><dt>{what}</dt><dd>{how}</dd></div>)}</dl>
      </div>
    </section>
  );
}
