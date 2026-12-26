import type { Metadata } from 'next';
import Header from '@/components/Header';
import { EVENT } from '@/lib/event';

export const metadata: Metadata = { title: `Davranış qaydaları, ${EVENT.name}` };

const RULES = [
  ['Hörmətlə danış', 'Yaşına, cinsinə, görünüşünə, dilinə, dininə və ya bilik səviyyəsinə görə heç kimi alçaltma.'],
  ['İcazə istə', 'Kiminsə yaxından şəklini çəkib paylaşmazdan əvvəl ondan soruş.'],
  ['Yox cavabını qəbul et', 'Kimsə söhbəti davam etdirmək istəmirsə, israr etmə.'],
  ['Sual vermək normaldır', 'Sadə sual yoxdur. Kimsə sual verəndə gülmə, kömək et.'],
  ['Problem varsa, de', 'Özünü narahat hiss etsən və ya bunu başqasında görsən, beyci olan təşkilatçıya yaxınlaş, kömək edəcək.'],
];

export default function Rules() {
  return (
    <>
      <Header />
      <main className="band rules">
        <h1>Davranış qaydaları</h1>
        <p className="lead">İştirakçılar, spikerlər, sponsorlar və təşkilatçılar, hamı üçün eynidir.</p>
        <ol>{RULES.map(([h, p]) => <li key={h}><h2>{h}</h2><p>{p}</p></li>)}</ol>
        <p>Qaydanı pozan adama əvvəlcə xəbərdarlıq edirik, təkrar olarsa, tədbirdən çıxmasını xahiş edirik.</p>
        <a className="btn" href="/">Ana səhifə</a>
      </main>
    </>
  );
}
