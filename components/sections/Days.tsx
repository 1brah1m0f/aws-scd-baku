'use client';
import { useEffect, useState } from 'react';
import DotField from '../dots/DotField';
import { EVENT, at, daysLeft } from '@/lib/event';
import { word } from '@/lib/raster';
import { T, daysText } from '@/lib/text';
import s from './Days.module.css';

const gap = (w: number) => (w < 640 ? w / 46 : Math.max(9, w / 128));

/** Days until the event. The number is known only in the browser, so the server sends the wording alone. */
export default function Days() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setDays(daysLeft());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  // once the event is over there is nothing left to count
  if (days === 0 && EVENT.date && Date.now() > at('23:59')) return null;
  const n = days === null ? '' : String(days);
  return (
    <section className={s.days}>
      <DotField id={n} paint={word(n || ' ', 0.86)} gap={gap} ink="#131416" dim="#c96a0c" hot="#ffffff" assemble className={s.field} />
      <div className={s.text}>
        <h2><span className="sr">{n} </span>{daysText(days ?? 2)}</h2>
        <p>{EVENT.date ? T.days.textSet : T.days.text}</p>
      </div>
    </section>
  );
}
