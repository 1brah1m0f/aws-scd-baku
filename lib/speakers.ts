import type { Lang } from './event';
// session: lib/event.ts-dəki sessiyanın id-si, zal və saat oradan gəlir. topic yazılmasa, sessiyanın öz yazısı görünür.
// photo: public/ içindəki şəkil. sample: nümunədir, real spiker yazanda sil.
type Both = Record<Lang, string>;
export type Speaker = { name: string; role: Both; topic?: Both; session?: string; photo?: string; link?: string; sample?: boolean };

export const SPEAKERS: Speaker[] = [
  { name: 'Avaz Asgarov', role: { az: 'Süni intellekt mühəndisi', en: 'AI engineer' }, topic: { az: 'Nədən danışacağını tezliklə yazacağıq', en: 'We will post the topic soon' }, photo: '/spikerler/avaz-asgarov.avif', link: 'https://www.linkedin.com/in/avaz-asgarov/' },
  { name: 'Leyla Əhmədova', role: { az: 'Cloud mühəndisi', en: 'Cloud engineer' }, session: 'key', sample: true },
  { name: 'Tural Məmmədli', role: { az: 'Backend proqramçı', en: 'Backend developer' }, session: 'cloud', sample: true },
  { name: 'Elvin Hüseynli', role: { az: 'DevOps mühəndisi', en: 'DevOps engineer' }, session: 'sls', sample: true },
];
