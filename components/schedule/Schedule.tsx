'use client';
import dynamic from 'next/dynamic';
import { CSSProperties, Fragment, useEffect, useRef, useState } from 'react';
import { EVENT, HALLS, Hall, PROGRAM, Session, at, clashes } from '@/lib/event';
import { downloadPlan } from '@/lib/ics';
import { SPEAKERS } from '@/lib/speakers';
import { T, dateText } from '@/lib/text';
import s from './Schedule.module.css';
import { useClock } from './useClock';

const ShareDialog = dynamic(() => import('../share/ScheduleImage'), { ssr: false });

const KEY = 'scd-plan', ALL = 'all', MINE = 'mine', p = T.prog;
const title = (x: Session) => T.sessions[x.id][0];
const place = (x: Session) => T.halls[x.hall][0];

// Wide screens: one grid row for every ten minutes, after the row with the hall names
const row = (time: string) => { const [h, m] = time.split(':').map(Number); return ((h - 9) * 60 + m) / 10 + 2; };
const TIMES = [...new Set(PROGRAM.map((x) => x.from))].sort();
const END = PROGRAM.reduce((last, x) => (x.to > last ? x.to : last), '');
// Phones: the all-day session on top, then two rows for every start time, a hint and the sessions
const slot = (time: string) => TIMES.indexOf(time) * 2 + 2;
const PAIRS = TIMES.filter((time) => PROGRAM.filter((x) => x.from === time && !x.all).length > 1);
// d: place in the wide timetable, m: place on a phone. The stylesheet picks one
const cell = (d: string, dCol: string | number, m: string | number, mCol: string | number) => ({ '--d': d, '--dc': dCol, '--m': m, '--mc': mCol }) as CSSProperties;

/** Stretches of at least 40 minutes when the workshop room has nothing on */
const FREE = (() => {
  const busy = PROGRAM.filter((x) => x.wide || x.hall === 'ws'), gaps: [string, string][] = [];
  let from = '';
  for (const x of [...busy, { from: END, to: END }]) { if (from && row(x.from) - row(from) >= 4) gaps.push([from, x.from]); from = x.to; }
  return gaps;
})();

export default function Schedule() {
  const [hall, setHall] = useState(ALL), [plan, setPlan] = useState<string[]>([]), [now, setNow] = useState(0);
  const [note, setNote] = useState({ text: '', loud: false }), [open, setOpen] = useState(false);
  const [share, setShare] = useState(''), [opened, setOpened] = useState(false);
  const grid = useRef<HTMLOListElement>(null), clock = useRef<HTMLDivElement>(null), top = useRef<HTMLHeadingElement>(null);
  useClock(grid, clock);

  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(saved)) setPlan(saved); } catch {}
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  // loud: also shown on the plan bar, not only read out by screen readers
  const say = (text: string, loud = false) => setNote({ text, loud });
  const save = (next: string[], text: string, loud = false) => {
    setPlan(next); say(text, loud);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };
  const toggle = (x: Session) => {
    if (plan.includes(x.id)) return save(plan.filter((id) => id !== x.id), p.removed(title(x)));
    const out = clashes(x).filter((o) => plan.includes(o.id)), rest = plan.filter((id) => !out.some((o) => o.id === id));
    save([...rest, x.id], out.length ? p.swapped(title(x), out.map(title).join(', ')) : p.added(title(x)), out.length > 0);
  };
  const mine = PROGRAM.filter((x) => plan.includes(x.id));
  const copy = async () => {
    const text = [`${EVENT.fullName}, ${dateText()}`, ...mine.map((x) => `${x.from} ${title(x)}, ${place(x)}`), EVENT.url].join('\n');
    try { await navigator.clipboard.writeText(text); say(p.copied); } catch { say(p.copyFail, true); }
  };
  const openShare = (mode: string) => { setOpened(true); setShare(mode); };

  return (
    <section className={`band dark ${s.schedule}`} id="schedule">
      <div className={s.top}>
        <div><h2 ref={top} tabIndex={-1}>{p.title}</h2><p className="lead">{p.lead}</p></div>
        <button type="button" className="btn ghost" onClick={() => openShare(ALL)}>{p.share}</button>
      </div>

      <div className={`seg ${s.filter}`} role="group" aria-label={p.filter}>
        {[ALL, ...HALLS].map((h) => <button type="button" key={h} aria-pressed={h === hall} onClick={() => setHall(h)}>{h === ALL ? p.all : T.halls[h as Hall][0]}</button>)}
      </div>

      <div className={s.table}>
        <ol ref={grid} className={s.grid} data-hall={hall}>
          <li className={s.seal} aria-hidden />
          {HALLS.map((h, i) => <li key={h} className={s.hall} style={{ gridColumn: i + 2 }}><h3>{T.halls[h][0]}</h3><p>{T.halls[h][1]}</p></li>)}
          <li className={s.day} aria-hidden>{T.pic.day}</li>
          {[...TIMES, END].map((time) => (
            <li key={time} className={s.time} data-time={time} data-end={time === END || undefined} aria-hidden style={cell(String(row(time)), '1 / -1', `${slot(time)} / span 2`, 1)}
              data-halls={PROGRAM.filter((x) => x.from === time && !x.all).map((x) => (x.wide ? HALLS.join(' ') : x.hall)).join(' ')}><span>{time}</span></li>
          ))}
          {FREE.map(([from, to]) => <li key={from} className={s.free} style={{ gridRow: `${row(from)} / ${row(to)}`, gridColumn: HALLS.indexOf('ws') + 2 }}><p>{p.free}</p></li>)}
          {PROGRAM.map((x) => {
            const on = plan.includes(x.id), live = !!EVENT.date && now >= at(x.from) && now < at(x.to), who = SPEAKERS.filter((v) => v.session === x.id);
            const pair = !x.all && PAIRS.includes(x.from), left = x.hall === 'main';
            return (
              <Fragment key={x.id}>
                {pair && left && <li className={s.hint} style={{ gridRow: slot(x.from) }}>{p.pick}</li>}
                <li className={s.cell} data-h={x.hall} data-all={x.all || undefined} data-wide={x.wide || undefined} data-pair={pair || undefined}
                  style={cell(`${row(x.from)} / ${row(x.to)}`, x.wide ? '2 / -1' : HALLS.indexOf(x.hall) + 2, x.all ? 1 : slot(x.from) + 1, pair ? (left ? 2 : 3) : '2 / -1')}>
                  <button type="button" aria-pressed={on} onClick={() => toggle(x)}>
                    <i className={s.fill} aria-hidden />
                    <span className={s.body}>
                      <span className={s.head}>
                        <b>{title(x)}</b>
                        <small>{x.from} to {x.to}{live && <em>{p.now}</em>}</small>
                      </span>
                      <small className={s.where}>{place(x)}</small>
                      <span className={s.about}>{T.sessions[x.id][1]}</span>
                      {who.length > 0 && <span className={s.who}>{who.map((v) => v.name).join(', ')}</span>}
                      <i className={s.plus} aria-hidden />
                    </span>
                  </button>
                </li>
              </Fragment>
            );
          })}
        </ol>
        <div ref={clock} className={s.clock} aria-hidden><span /></div>
      </div>
      <p className="note">{p.note}</p>

      <p className="sr" role="status">{note.text}</p>
      {mine.length > 0 && (
        <div className={s.plan} data-open={open || undefined}>
          <div className={s.sum}>
            <h3>{p.plan} <span>{mine.length}</span></h3>
            {note.loud && <p className={s.loud} key={note.text}>{note.text}</p>}
            <p className={s.list}>{mine.map((x) => <span key={x.id}>{x.from} {title(x)}</span>)}</p>
          </div>
          <button type="button" className={`btn line ${s.more}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? p.hide : p.show}</button>
          <div className={s.acts}>
            <button type="button" className="btn" onClick={() => openShare(MINE)}>{p.sharePlan}</button>
            {EVENT.date
              ? <button type="button" className="btn line" onClick={() => downloadPlan(mine)}>{p.ics}</button>
              : <button type="button" className="btn line" onClick={copy}>{note.text === p.copied ? p.copied : p.copy}</button>}
            <button type="button" className="btn line" onClick={() => { setOpen(false); save([], p.cleared); top.current?.focus({ preventScroll: true }); }}>{p.clear}</button>
          </div>
        </div>
      )}
      {opened && <ShareDialog mode={share} setMode={setShare} plan={mine} />}
    </section>
  );
}
