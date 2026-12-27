import { EVENT } from '@/lib/event';
import { T } from '@/lib/text';
import s from './Venue.module.css';

export default function Venue() {
  const t = T.place;
  return (
    <section className={s.venue} id="venue">
      <div className={s.text}>
        <h2>{t.title}</h2>
        <address>{T.host}<br />{T.address}</address>
        <p>{t.metro}</p>
        <p>{t.text}</p>
        <a className="btn" href={EVENT.mapUrl} target="_blank" rel="noopener">{t.map}</a>
      </div>
      <div className={s.map} role="img" aria-label={t.alt}>
        <div className={s.sheet}>
          <img src="/map.svg" alt="" width={1400} height={788} loading="lazy" />
          {t.pins.map((p) => <span key={p.name} className={p.main ? s.main : s.metro} style={{ left: `${p.x}%`, top: `${p.y}%` }}><b>{p.name}</b></span>)}
        </div>
      </div>
      <small className={s.credit}>{t.credit}</small>
    </section>
  );
}
