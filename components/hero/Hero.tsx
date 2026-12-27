import FlameShow from './FlameShow';
import Globe from './Globe';
import Join from '../Join';
import Logos from '../layout/Logos';
import { EVENT } from '@/lib/event';
import { skyline } from '@/lib/skyline';
import { T, dateText } from '@/lib/text';
import s from './Hero.module.css';

// k: 1 marks the window lines of the Flame Towers. Picked here, on the server, so the browser gets only these few
const windows = (skyline() as { d: string; k?: number }[]).filter((x) => x.k === 1).map((x) => x.d);

export default function Hero() {
  const t = T.hero;
  return (
    <>
      <header className={`dark ${s.hero}`}>
        <div className={s.copy}>
          <h1><span>AWS Student </span><span>Community Day</span></h1>
          <dl className={s.facts}>
            <div><dt>{dateText()}</dt><dd>{EVENT.date ? '09:00 to 17:30' : t.tba}</dd></div>
            <div><dt>{T.host}</dt><dd>Baku</dd></div>
          </dl>
          <div className={`act ${s.act}`}><Join /><a className="btn ghost" href="#schedule">{t.see}</a></div>
        </div>
        <Globe />
        <div className={s.city}>
          <img src="/baki.svg" width={901} height={290} alt={t.city} fetchPriority="high" />
          <FlameShow scene="city" windows={windows} />
        </div>
      </header>
      <div className={`dark ${s.by}`}><p>{t.by}</p><Logos /></div>
    </>
  );
}
