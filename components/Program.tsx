'use client';
import { useEffect, useState } from 'react';
import { EVENT, HALLS, Hall, Lang, PROGRAM, Session, at } from '@/lib/event';
import { T, dateText } from '@/lib/text';
import { ALL, MINE } from '@/lib/poster';
import ProgramShare from './ProgramShare';
import ps from './ProgramShare.module.css';

const KEY = 'scd-plan';

const ics = (list: Session[], lang: Lang) => {
  const t = T[lang];
  const z = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ''), esc = (s: string) => s.replace(/[\\;,]/g, '\\$&');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AWS SCD Baku//AZ',
    ...list.flatMap((s) => ['BEGIN:VEVENT', `UID:${s.id}@aws-scd-baku`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(at(s.from))}`, `DTEND:${z(at(s.to))}`, `SUMMARY:${esc(t.sessions[s.id][0])}`, `LOCATION:${esc(t.halls[s.hall][0])}`, `DESCRIPTION:${esc(EVENT.fullName + '. ' + t.sessions[s.id][1])}`, 'END:VEVENT']),
    'END:VCALENDAR'].join('\r\n');
};

export default function Program({ lang }: { lang: Lang }) {
  const t = T[lang], p = t.prog, title = (s: Session) => t.sessions[s.id][0], place = (s: Session) => t.halls[s.hall][0];
  const [hall, setHall] = useState<string>(ALL), [plan, setPlan] = useState<string[]>([]), [now, setNow] = useState(0), [done, setDone] = useState(false), [share, setShare] = useState('');
  useEffect(() => {
    try { const p = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(p)) setPlan(p); } catch {}
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const toggle = (s: Session) => {
    // eyni vaxtda gedən iki sessiyadan yalnız biri planda qalır, bütün gün açıq olan heç nəyə mane olmur
    const clash = s.all ? [] : PROGRAM.filter((o) => o.id !== s.id && !o.all && at(o.from) < at(s.to) && at(s.from) < at(o.to)).map((o) => o.id);
    const next = plan.includes(s.id) ? plan.filter((i) => i !== s.id) : [...plan.filter((i) => !clash.includes(i)), s.id];
    setPlan(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText([`${EVENT.fullName}, ${dateText(lang)}`, ...mine.map((s) => `${s.from} ${title(s)}, ${place(s)}`), EVENT.url + (lang === 'az' ? '' : '/en')].join('\n')); setDone(true); setTimeout(() => setDone(false), 2000); } catch {}
  };
  const save = () => {
    const u = URL.createObjectURL(new Blob([ics(mine, lang)], { type: 'text/calendar' })), a = document.createElement('a');
    a.href = u; a.download = 'aws-scd-baku.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  };

  const mine = PROGRAM.filter((s) => plan.includes(s.id));
  const shown = PROGRAM.filter((s) => hall === ALL || s.hall === hall), list = shown.filter((s) => !s.all), day = shown.filter((s) => s.all);
  const times = [...new Set(list.map((s) => s.from))];

  const card = (s: Session) => {
    const on = plan.includes(s.id), live = !!EVENT.date && now >= at(s.from) && now < at(s.to);
    return (
      <button key={s.id} className="sess" aria-pressed={on} onClick={() => toggle(s)}>
        <b>{title(s)}</b><span>{t.sessions[s.id][1]}</span>
        <small>{place(s)}, {s.all ? p.day : <span style={{ whiteSpace: 'nowrap' }}>{s.from}–{s.to}</span>}{live && <em>{p.now}</em>}</small><i aria-hidden />
      </button>
    );
  };

  return (
    <div className="prog">
      <div>
        <div className={ps.bar}>
          <div className="seg" role="group" aria-label={p.filter}>{[ALL, ...HALLS].map((h) => <button key={h} aria-pressed={h === hall} onClick={() => setHall(h)}>{h === ALL ? p.all : t.halls[h as Hall][0]}</button>)}</div>
          <button className={`btn hot ${ps.open}`} onClick={() => setShare(hall)}>{p.share}</button>
        </div>
        {day.length > 0 && <div className="allday">{day.map(card)}</div>}
        <ol className="slots">
          {times.map((t) => (
            <li key={t}>
              <time>{t}</time>
              <div className="cards">{list.filter((s) => s.from === t).map(card)}</div>
            </li>
          ))}
        </ol>
        <p className="note">{p.note}</p>
      </div>
      <aside className="plan" aria-live="polite">
        <h3>{p.plan}</h3>
        {mine.length ? (
          <>
            <ul>{mine.map((s) => <li key={s.id}><time>{s.from}</time><span>{title(s)}</span><button onClick={() => toggle(s)} aria-label={p.delFull(title(s))}>{p.del}</button></li>)}</ul>
            {EVENT.date ? <button className="btn" onClick={save}>{p.ics}</button> : <button className="btn" onClick={copy}>{done ? p.copied : p.copy}</button>}
            <button className={ps.mine} onClick={() => setShare(MINE)}>{p.sharePlan}</button>
          </>
        ) : <p>{p.empty}</p>}
      </aside>
      <ProgramShare lang={lang} mode={share} setMode={setShare} plan={mine} />
    </div>
  );
}
