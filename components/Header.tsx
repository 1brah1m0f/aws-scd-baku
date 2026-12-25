'use client';
import { useEffect, useState } from 'react';
import { left } from './Countdown';
import { EVENT } from '@/lib/event';

const LINKS = [['movzular', 'Mövzular'], ['proqram', 'Proqram'], ['kart', 'Kart'], ['spikerler', 'Spikerlər'], ['sponsorlar', 'Sponsorlar']];

export default function Header() {
  const [t, setT] = useState(''), [past, setPast] = useState(false), [act, setAct] = useState('');
  useEffect(() => {
    const tick = () => {
      const v = left(), now = Date.now();
      setT(now < Date.parse(EVENT.start) ? `${v[0]} gün ${v[1]}:${v[2]}:${v[3]}` : now < Date.parse(EVENT.end) ? 'İndi gedir' : 'Tədbir bitdi');
    };
    tick();
    const id = setInterval(tick, 1000);
    const scroll = () => {
      setPast(scrollY > innerHeight * 0.6);
      const on = LINKS.filter(([h]) => (document.getElementById(h)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4);
      setAct(on.length ? on[on.length - 1][0] : '');
    };
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    return () => { clearInterval(id); removeEventListener('scroll', scroll); };
  }, []);
  return (
    <nav className="nav" aria-label="Əsas menyu">
      <a className="brand" href="#top">{EVENT.short}</a>
      <div className="links">{LINKS.map(([h, n]) => <a key={h} href={`#${h}`} aria-current={act === h ? 'true' : undefined}>{n}</a>)}</div>
      <span className={past ? 'mini on' : 'mini'} aria-hidden={!past}>{t}</span>
    </nav>
  );
}
