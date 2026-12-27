'use client';
import { useEffect, useState } from 'react';
import { EVENT, Lang } from '@/lib/event';
import { T } from '@/lib/text';
import s from './Header.module.css';

export default function Header({ lang, other }: { lang: Lang; other: string }) {
  const t = T[lang].nav, home = lang === 'az' ? '/' : '/en', links = Object.entries(t.links);
  const [open, setOpen] = useState(false), [act, setAct] = useState('');
  useEffect(() => {
    const scroll = () => {
      const y = innerHeight * 0.4, on = links.find(([h]) => { const r = document.getElementById(h)?.getBoundingClientRect(); return r && r.top < y && r.bottom > y; });
      setAct(on ? on[0] : '');
    };
    scroll(); addEventListener('scroll', scroll, { passive: true });
    return () => removeEventListener('scroll', scroll);
  }, []);
  // dili dəyişəndə baxdığın bölmədə qalırsan
  const swap = (e: React.MouseEvent) => { if (act) { e.preventDefault(); location.href = `${other}#${act}`; } };
  const pick = (l: Lang, name: string) => (l === lang ? <b lang={l} aria-current="true" title={name}>{l.toUpperCase()}</b> : <a lang={l} hrefLang={l} href={other} onClick={swap} title={name} aria-label={name}>{l.toUpperCase()}</a>);
  return (
    <nav className="nav" aria-label={t.label}>
      <a className="brand" href={`${home}#top`}>{EVENT.short}</a>
      <div className={s.lang}>{pick('az', 'Azərbaycanca')}{pick('en', 'English')}</div>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? t.close : t.open}</button>
      <div className={open ? 'links open' : 'links'} id="menu" onClick={() => setOpen(false)}>
        {links.map(([h, n]) => <a key={h} href={`${home}#${h}`} aria-current={act === h ? 'true' : undefined}>{n}</a>)}
        <a className="btn hot" href={EVENT.registerUrl} target="_blank" rel="noopener">{t.join}</a>
      </div>
    </nav>
  );
}
