'use client';
import { useEffect, useState } from 'react';
import { EVENT } from '@/lib/event';

const LINKS = [['proqram', 'Proqram'], ['spikerler', 'Spikerlər'], ['test', 'Test'], ['sponsorlar', 'Sponsorlar'], ['mekan', 'Məkan'], ['suallar', 'Suallar']];

export default function Header() {
  const [open, setOpen] = useState(false), [act, setAct] = useState('');
  useEffect(() => {
    const scroll = () => {
      const y = innerHeight * 0.4, on = LINKS.find(([h]) => { const r = document.getElementById(h)?.getBoundingClientRect(); return r && r.top < y && r.bottom > y; });
      setAct(on ? on[0] : '');
    };
    scroll(); addEventListener('scroll', scroll, { passive: true });
    return () => removeEventListener('scroll', scroll);
  }, []);
  return (
    <nav className="nav" aria-label="Əsas menyu">
      <a className="brand" href="/#top">{EVENT.short}</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Bağla' : 'Menyu'}</button>
      <div className={open ? 'links open' : 'links'} id="menu" onClick={() => setOpen(false)}>
        {LINKS.map(([h, n]) => <a key={h} href={`/#${h}`} aria-current={act === h ? 'true' : undefined}>{n}</a>)}
        <a className="btn hot" href={EVENT.registerUrl} target="_blank" rel="noopener">Qoşul</a>
      </div>
    </nav>
  );
}
