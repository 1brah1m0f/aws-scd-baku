import { EVENT, Lang } from '@/lib/event';
import { T } from '@/lib/text';
import { Go } from './Home';
import s from './Sponsors.module.css';

export default function Sponsors({ lang }: { lang: Lang }) {
  const t = T[lang].sp;
  return (
    <>
      <h2>{t.title}</h2>
      <ul className={s.row}>
        <li><a href="https://luhive.com" target="_blank" rel="noopener"><span className={s.logo}><img src="/logo/luhive.webp" alt="Luhive" width={450} height={92} /></span><span>{t.luhive}</span></a></li>
        <li><div><span className={s.logo}><img src="/logo/replit.svg" alt="" width={80} height={96} />Replit Baku</span><span>{t.replit}</span></div></li>
      </ul>
      <h3 className={s.cta}>{t.cta}</h3>
      <p className="lead">{t.lead}</p>
      <div className="four">{t.offer.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      <Go url={EVENT.sponsorUrl} text={t.write} soon={t.soon} />
    </>
  );
}
