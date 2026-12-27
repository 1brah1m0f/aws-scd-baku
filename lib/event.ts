// Tədbirin faktları. Yazılar (az və en) lib/text.ts faylındadır.
export type Lang = 'az' | 'en';
export const EVENT = {
  name: 'AWS Student Community Day',
  fullName: 'AWS Student Community Day Odlar Yurdu',
  short: 'AWS SCD Odlar Yurdu',
  // Dəqiq gün bilinəndə yaz: '2027-04-15'. Onda geri sayım o günə keçir, təqvim düymələri açılır.
  date: '',
  month: '2027-04',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odlar+Yurdu+Universiteti+Bak%C4%B1',
  mapEmbed: 'https://www.google.com/maps?q=Odlar+Yurdu+Universiteti+Bak%C4%B1&z=16&output=embed',
  url: 'https://aws-scd-baku.vercel.app',
  luhive: 'https://oyu.luhive.com',
  // Luhive-də tədbirin öz səhifəsi açılanda bu linki dəyiş
  registerUrl: 'https://oyu.luhive.com',
  // Boş qalanda düymə yerinə "tezliklə" qeydi görünür
  speakerUrl: '',
  sponsorUrl: '',
};
export const TARGET = EVENT.date ? `${EVENT.date}T09:00:00+04:00` : `${EVENT.month}-01T00:00:00+04:00`;
export const at = (hm: string) => Date.parse(`${EVENT.date || `${EVENT.month}-01`}T${hm}:00+04:00`);

export type Hall = 'main' | 'second' | 'ws';
export const HALLS: Hall[] = ['main', 'second', 'ws'];
export type Session = { id: string; from: string; to: string; hall: Hall; all?: boolean };

// all: bütün gün açıqdır. Spikerin zalı sessiyasından götürülür
export const PROGRAM: Session[] = [
  { id: 'net', from: '10:00', to: '17:30', hall: 'second', all: true },
  { id: 'reg', from: '09:00', to: '10:00', hall: 'second' },
  { id: 'open', from: '10:00', to: '10:20', hall: 'main' },
  { id: 'key', from: '10:20', to: '11:00', hall: 'main' },
  { id: 'cloud', from: '11:10', to: '12:30', hall: 'main' },
  { id: 'ws1', from: '11:10', to: '12:30', hall: 'ws' },
  { id: 'lunch', from: '12:30', to: '13:30', hall: 'second' },
  { id: 'sls', from: '13:30', to: '14:50', hall: 'main' },
  { id: 'ws2', from: '13:30', to: '14:50', hall: 'ws' },
  { id: 'light', from: '15:00', to: '15:50', hall: 'main' },
  { id: 'panel', from: '16:00', to: '17:00', hall: 'main' },
  { id: 'end', from: '17:00', to: '17:30', hall: 'main' },
];
