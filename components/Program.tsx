'use client';
import { useEffect, useState } from 'react';
import { EVENT, HALLS, PROGRAM, Session, at } from '@/lib/event';
import { ALL, MINE } from '@/lib/poster';
import ProgramShare from './ProgramShare';
import ps from './ProgramShare.module.css';

const KEY = 'scd-plan';

const ics = (list: Session[]) => {
  const z = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ''), esc = (s: string) => s.replace(/[\\;,]/g, '\\$&');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AWS SCD Baku//AZ',
    ...list.flatMap((s) => ['BEGIN:VEVENT', `UID:${s.id}@aws-scd-baku`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(at(s.from))}`, `DTEND:${z(at(s.to))}`, `SUMMARY:${esc(s.title)}`, `LOCATION:${esc(s.hall)}`, `DESCRIPTION:${esc(EVENT.fullName + '. ' + s.text)}`, 'END:VEVENT']),
    'END:VCALENDAR'].join('\r\n');
};

export default function Program() {
  const [hall, setHall] = useState(ALL), [plan, setPlan] = useState<string[]>([]), [now, setNow] = useState(0), [done, setDone] = useState(false), [share, setShare] = useState('');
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
    try { await navigator.clipboard.writeText([`${EVENT.fullName}, ${EVENT.monthText}`, ...mine.map((s) => `${s.from} ${s.title}, ${s.hall}`), EVENT.url].join('\n')); setDone(true); setTimeout(() => setDone(false), 2000); } catch {}
  };
  const save = () => {
    const u = URL.createObjectURL(new Blob([ics(mine)], { type: 'text/calendar' })), a = document.createElement('a');
    a.href = u; a.download = 'aws-scd-baku.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  };

  const mine = PROGRAM.filter((s) => plan.includes(s.id));
  const shown = PROGRAM.filter((s) => hall === ALL || s.hall === hall), list = shown.filter((s) => !s.all), day = shown.filter((s) => s.all);
  const times = [...new Set(list.map((s) => s.from))];

  const card = (s: Session) => {
    const on = plan.includes(s.id), live = !!EVENT.date && now >= at(s.from) && now < at(s.to);
    return (
      <button key={s.id} className="sess" aria-pressed={on} onClick={() => toggle(s)}>
        <b>{s.title}</b><span>{s.text}</span>
        <small>{s.hall}, {s.all ? 'bütün gün' : `${s.to}-dək`}{live && <em>indi gedir</em>}</small><i aria-hidden />
      </button>
    );
  };

  return (
    <div className="prog">
      <div>
        <div className={ps.bar}>
          <div className="seg" role="group" aria-label="Zal üzrə seç">{[ALL, ...HALLS.map((h) => h.name)].map((h) => <button key={h} aria-pressed={h === hall} onClick={() => setHall(h)}>{h}</button>)}</div>
          <button className={`btn hot ${ps.open}`} onClick={() => setShare(hall)}>Instagram üçün şəkil</button>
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
        <p className="note">İlkin proqramdır, saatlar və mövzular dəyişə bilər.</p>
      </div>
      <aside className="plan" aria-live="polite">
        <h3>Mənim planım</h3>
        {mine.length ? (
          <>
            <ul>{mine.map((s) => <li key={s.id}><time>{s.from}</time><span>{s.title}</span><button onClick={() => toggle(s)} aria-label={`${s.title} sessiyasını plandan çıxar`}>Sil</button></li>)}</ul>
            {EVENT.date ? <button className="btn" onClick={save}>Təqvimə yüklə</button> : <button className="btn" onClick={copy}>{done ? 'Kopyalandı' : 'Planı kopyala'}</button>}
            <button className={ps.mine} onClick={() => setShare(MINE)}>Planı şəkil kimi paylaş</button>
          </>
        ) : <p>Maraqlı sessiyaya toxun, bura düşsün. Eyni vaxta düşənlərdən biri qalır.</p>}
      </aside>
      <ProgramShare mode={share} setMode={setShare} plan={mine} />
    </div>
  );
}
