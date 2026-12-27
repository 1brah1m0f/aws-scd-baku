'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { EVENT } from '@/lib/event';
import { T } from '@/lib/text';
import s from './Header.module.css';

const LINKS = Object.entries(T.nav.links);

export default function Header() {
  const t = T.nav;
  const [open, setOpen] = useState(false), [here, setHere] = useState('');
  const button = useRef<HTMLButtonElement>(null), path = usePathname();

  // marks the section that crosses the upper part of the screen.
  // The header stays while pages change, so it looks for the sections again on each path
  useEffect(() => {
    setHere('');
    const io = new IntersectionObserver((list) => {
      for (const e of list) setHere((was) => (e.isIntersecting ? e.target.id : was === e.target.id ? '' : was));
    }, { rootMargin: '-40% 0px -59% 0px' });
    for (const [id] of LINKS) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);

  return (
    <nav className={`dark ${s.nav}`} aria-label={t.label}>
      <Link className={s.brand} href="/" translate="no">{EVENT.short}</Link>
      <button ref={button} type="button" className={s.burger} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? t.close : t.open}</button>
      <div className={open ? `${s.links} ${s.open}` : s.links} id="menu" onClick={() => setOpen(false)}>
        {LINKS.map(([id, name]) => <Link key={id} href={`/#${id}`} aria-current={here === id ? 'true' : undefined}>{name}</Link>)}
        {EVENT.registerUrl && <a className="btn hot" href={EVENT.registerUrl} target="_blank" rel="noopener">{t.join}</a>}
      </div>
    </nav>
  );
}
