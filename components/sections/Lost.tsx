'use client';
import Link from 'next/link';
import DotField from '../dots/DotField';
import { word } from '@/lib/raster';
import { T } from '@/lib/text';

const gap = (w: number) => (w < 640 ? w / 46 : Math.max(9, w / 110));

export default function Lost() {
  const t = T.lost;
  return (
    <main className="band dark" id="top">
      <div style={{ height: 'clamp(200px, 34vw, 460px)', marginBottom: 28 }}><DotField id="404" paint={word(t.code)} gap={gap} ink="#ffffff" dim="#4a4d53" hot="#fb8a1c" className="fill" /></div>
      <h1>{t.title}</h1>
      <p className="lead">{t.text}</p>
      <Link className="btn hot" href="/">{t.home}</Link>
    </main>
  );
}
