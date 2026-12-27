'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { T } from '@/lib/text';
import s from './ShareCard.module.css';

const ShareCard = dynamic(() => import('./ShareCard'), { ssr: false });

/** The card editor is the heaviest part of the page, so its code loads when the reader gets close */
export default function ShareSection() {
  const ref = useRef<HTMLElement>(null), [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`band ${s.section}`} id="card">
      <div className={s.room}>
        <div className={s.intro}><h2>{T.card.title}</h2><p className="lead">{T.card.lead}</p></div>
        {near && <ShareCard />}
      </div>
    </section>
  );
}
