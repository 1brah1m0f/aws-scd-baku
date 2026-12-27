'use client';
import { useEffect, useRef, useState } from 'react';
import DotField from '../dots/DotField';
import { ICONS } from '../dots/icons';
import { T } from '@/lib/text';
import s from './Topics.module.css';

const gap = (w: number) => w / 48;
const HEADER = 64;
/** Same condition as in Topics.module.css: the whole section stops and the topics change in place */
const PINNED = '(min-width:821px) and (min-height:600px)';

/** Scrolling picks a topic, and the dot screen turns into its picture */
export default function Topics() {
  const { title, list } = T.topics;
  const [on, setOn] = useState(0);
  const track = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), texts = useRef<HTMLDivElement>(null);

  // How far the section scrolls while it is pinned
  const room = () => track.current!.offsetHeight - stage.current!.offsetHeight;

  useEffect(() => {
    const pinned = matchMedia(PINNED);
    let raf = 0;
    const read = () => {
      raf = 0;
      let i: number;
      if (pinned.matches) i = Math.floor(((HEADER - track.current!.getBoundingClientRect().top) / room()) * list.length);
      else {
        // The topic whose heading has reached the upper part of the free space under the bar
        const under = bar.current!.getBoundingClientRect().bottom, line = under + (innerHeight - under) * 0.4;
        i = [...texts.current!.children].filter((el) => el.getBoundingClientRect().top < line).length - 1;
      }
      setOn(Math.max(0, Math.min(list.length - 1, i)));
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, [list.length]);

  const go = (i: number) => {
    if (!matchMedia(PINNED).matches) return texts.current!.children[i].scrollIntoView();
    scrollTo({ top: scrollY + track.current!.getBoundingClientRect().top - HEADER + (room() * (i + 0.5)) / list.length });
  };

  return (
    <section className={s.topics} id="topics">
      <div className={s.track} ref={track}>
        <div className={s.stage} ref={stage}>
          <h2>{title}</h2>
          <div className={s.bar} ref={bar}>
            <div className={s.screen}><DotField id={list[on].icon} paint={ICONS[list[on].icon]} gap={gap} ink="#131416" dim="#cfd0cb" hot="#f04e00" className="fill" /></div>
            <ol className={s.names}>
              {list.map((t, i) => <li key={t.name}><button type="button" aria-current={on === i || undefined} onClick={() => go(i)}>{t.name}</button></li>)}
            </ol>
          </div>
          <div className={s.texts} ref={texts}>
            {list.map((t, i) => (
              <article key={t.name} data-on={on === i || undefined}>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <ul>{t.learn.map((l) => <li key={l}>{l}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
