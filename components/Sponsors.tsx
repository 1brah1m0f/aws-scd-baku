import { EVENT, Lang } from '@/lib/event';
import { SPONSORS } from '@/lib/sponsors';
import { T } from '@/lib/text';
import { Go } from './Home';
import s from './Sponsors.module.css';

export default function Sponsors({ lang }: { lang: Lang }) {
  const t = T[lang].sp;
  return (
    <>
      <h2>{t.title}</h2>
      <ul className={s.row}>{SPONSORS.map((p) => {
        const body = <><span className={s.logo}><img className={p.tall ? s.tall : undefined} src={`/logo/${p.logo}`} alt={p.alt} width={p.w} height={p.h} />{p.name}</span><span>{p.text[lang]}</span></>;
        return <li key={p.id}>{p.url ? <a href={p.url} target="_blank" rel="noopener">{body}</a> : <div>{body}</div>}</li>;
      })}</ul>
      <h3 className={s.cta}>{t.cta}</h3>
      <div className="four">{t.offer.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      <Go url={EVENT.sponsorUrl} text={t.write} soon={t.soon} />
    </>
  );
}
