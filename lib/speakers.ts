// session: lib/event.ts-dəki sessiyanın id-si. photo: public/ içindəki şəkil, məsələn '/spikerler/ad.jpg'
export type Speaker = { name: string; role: string; topic: string; session: string; photo?: string; sample?: boolean };

// Bunlar nümunədir. Təsdiqlənən spikeri yazanda sample sətrini sil.
export const SPEAKERS: Speaker[] = [
  { name: 'Leyla Əhmədova', role: 'Bulud mühəndisi', topic: 'Bulud və süni intellekt tələbəyə nə verir', session: 'key', sample: true },
  { name: 'Tural Məmmədli', role: 'Backend proqramçı', topic: 'Hesab açmaqdan işləyən sayta qədər', session: 'cloud', sample: true },
  { name: 'Günel Rzayeva', role: 'Süni intellekt mühəndisi', topic: 'Bedrock ilə sənədlərə cavab verən köməkçi', session: 'ws1', sample: true },
  { name: 'Elvin Hüseynli', role: 'DevOps mühəndisi', topic: 'Koddan canlı məhsula qədər', session: 'sls', sample: true },
];
