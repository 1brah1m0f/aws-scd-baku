'use client';
import { useEffect, useState } from 'react';
import { EVENT, Lang } from '@/lib/event';
import { T } from '@/lib/text';

export default function Header({ lang }: { lang: Lang }) {
  const t = T[lang].nav, links = Object.entries(t.links);
  const [open, setOpen] = useState(false), [act, setAct] = useState('');
  useEffect(() => {
    const scroll = () => {
      const y = innerHeight * 0.4, on = links.find(([h]) => { const r = document.getElementById(h)?.getBoundingClientRect(); return r && r.top < y && r.bottom > y; });
      setAct(on ? on[0] : '');
    };
    scroll(); addEventListener('scroll', scroll, { passive: true });
    return () => removeEventListener('scroll', scroll);
  }, []);
  return (
    <nav className="nav" aria-label={t.label}>
      <a className="brand" href="/#top">{EVENT.short}</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? t.close : t.open}</button>
      <div className={open ? 'links open' : 'links'} id="menu" onClick={() => setOpen(false)}>
        {links.map(([h, n]) => <a key={h} href={`/#${h}`} aria-current={act === h ? 'true' : undefined}>{n}</a>)}
        <a className="btn hot" href={EVENT.registerUrl} target="_blank" rel="noopener">{t.join}</a>
      </div>
    </nav>
  );
}
