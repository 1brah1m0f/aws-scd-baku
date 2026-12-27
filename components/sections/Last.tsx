import Join from '../Join';
import FlameShow from '../hero/FlameShow';
import { T } from '@/lib/text';
import s from './Last.module.css';

/** The page began with the whole city and ends at the foot of the Flame Towers. They catch fire as you arrive. */
export default function Last() {
  return (
    <section className={`dark ${s.last}`}>
      <div className={s.copy}><h2>{T.last[0]}</h2><p className="lead">{T.last[1]}</p><Join /></div>
      <div className={s.towers}><FlameShow scene="close" /></div>
    </section>
  );
}
