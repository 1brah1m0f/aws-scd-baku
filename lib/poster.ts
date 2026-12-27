// Proqramı Instagram üçün şəkil kimi çəkir: post 1080×1350, story 1080×1920
import { EVENT, Hall, Lang, PROGRAM, Session } from './event';
import { T, dateText } from './text';
import { fit, put, setFont } from './cards';
import { HOME, drawGlobe } from './globe.js';
import { FONT } from './dots';

export const ALL = 'all', MINE = 'mine';
export const SIZES = { post: [1080, 1350], story: [1080, 1920] };
export type Size = keyof typeof SIZES;

const BG = '#131416', INK = '#ffffff', HOT = '#fb8a1c', SOFT = '#c9cace', L = 60, R = 1020;
const CAL = 'M5.5 4.5h13a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3zM2.5 10h19M7.5 2v5M16.5 2v5M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.7h.01M12 17.7h.01';
const PIN = 'M12 22.5C9 18 4.5 14.5 4.5 9.3a7.5 7.5 0 0 1 15 0C19.5 14.5 15 18 12 22.5zM14.7 9.3a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0z';

let art: Promise<HTMLImageElement[]> | null = null;
export const loadArt = () => (art ??= Promise.all([
  ...['/baki.svg', '/logo/oyu.webp', '/logo/inkubasiya.webp', '/logo/aws-sbg.svg'].map(async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; }),
  ...[500, 600, 700].map((w) => document.fonts.load(`${w} 40px ${FONT}`, 'Aaəğış')),
]).then((r) => r.slice(0, 4) as HTMLImageElement[]).catch((e) => { art = null; throw e; }));

export function drawProgram(c: CanvasRenderingContext2D, lang: Lang, size: Size, mode: string, plan: Session[], [city, ...logos]: HTMLImageElement[]) {
  setFont(FONT);
  const t = T[lang];
  const [W, H] = SIZES[size], story = size === 'story', wide = (t: string, s: number, w: number) => { fit(c, t, 1, 1, w); return (c.measureText(t).width * s) / 100; };
  const list = mode === MINE ? plan : PROGRAM.filter((s) => mode === ALL || s.hall === mode), rows = list.filter((s) => !s.all), bands = list.filter((s) => s.all);
  const one = mode !== ALL && mode !== MINE, title = mode === ALL ? t.prog.title : mode === MINE ? t.prog.plan : t.halls[mode as Hall][0];
  c.fillStyle = BG; c.fillRect(0, 0, W, H);

  // başlıq
  const top = story ? 180 : 60, rule = top + (story ? 330 : 292);
  c.fillStyle = HOT; c.fillRect(L, top, 124, 6);
  put(c, EVENT.name, L, top + 70, 46, 700, INK);
  const icon = (x: number, d: string) => { c.save(); c.translate(x, top + 94); c.scale(1.55, 1.55); c.strokeStyle = HOT; c.lineWidth = 2; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); c.restore(); };
  const date = EVENT.date ? dateText(lang) : t.mon;
  icon(L - 3, CAL); put(c, date, L + 48, top + 124, 31, 600, INK);
  const x1 = L + 48 + wide(date, 31, 600) + 30; icon(x1, PIN); put(c, t.host, x1 + 46, top + 124, 31, 600, INK);
  const big = Math.min(story ? 150 : 118, fit(c, title, story ? 960 : 600, 150, 700)); put(c, title, L - big * 0.05, rule - 36, big, 700, INK);

  // aşağı hissə: loqolar, sayt
  const cityH = (960 * city.height) / city.width, foot = story ? H - 40 - cityH - 30 - 92 : H - 60 - 92;
  if (story) c.drawImage(city, L, H - 40 - cityH, 960, cityH);
  const box = logos.map((m, i) => (i < 2 ? [70, 70] : [(56 * m.width) / m.height, 56]));
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(L, foot, box.reduce((n, [w]) => n + w, 0) + 2 * 18 + 2 * 16, 92, 10); c.fill();
  let x = L + 16; logos.forEach((m, i) => { c.drawImage(m, x, foot + 46 - box[i][1] / 2, box[i][0], box[i][1]); x += box[i][0] + 18; });
  put(c, EVENT.url.replace('https://', ''), R, foot + 41, 33, 700, INK, 'right');
  put(c, t.pic.note, R, foot + 79, 26, 500, SOFT, 'right');

  // cədvəl: sətirlər boş yerə görə böyüyür, yer çox qalanda altına şəhər və ya qlobus düşür
  const from = rule + 14, bandH = 76, room = foot - 26 - from - bands.length * (bandH + 14), art = story ? 380 : cityH + 30;
  let h = rows.length ? Math.min(story ? 170 : 150, room / rows.length) : 0;
  if (room - h * rows.length < art && rows.length) h = Math.min(story ? 240 : 215, room / rows.length);
  const more = h >= 94, fs = more ? Math.min(46, h * 0.36) : Math.min(40, h * 0.5), x2 = L + 5.3 * Math.max(38, Math.min(fs, 40));
  const left = room - h * rows.length, cityW = Math.min(560, R - L - wide(title, big, 700) - 40);
  if (!story && left < art) c.drawImage(city, 0, 0, city.width, city.height * 0.843, R - cityW, rule - (cityW / city.width) * city.height * 0.843, cityW, (cityW / city.width) * city.height * 0.843);
  c.fillStyle = SOFT; c.fillRect(L, rule - 1, R - L, 2);
  let y = from;
  const line = (s: Session, a: string, yy: number, f: number, ink: string, hot: string, soft: string, pad: number) => {
    const note = one ? (s.all ? `${s.from}–${s.to}` : t.pic.until(s.to)) : t.halls[s.hall][0], nf = Math.max(27, f * 0.76), max = R - pad - x2 - wide(note, nf, 500) - 24;
    if (a) put(c, a, L + pad, yy, s.all ? f * 0.86 : f, 700, hot);
    put(c, t.sessions[s.id][0], x2, yy, fit(c, t.sessions[s.id][0], max, f, 600), 600, ink); put(c, note, R - pad, yy, nf, 500, soft, 'right');
  };
  for (const s of bands) { c.fillStyle = HOT; c.beginPath(); c.roundRect(L, y, R - L, bandH, 10); c.fill(); line(s, t.pic.day, y + bandH / 2 + 12, 35, BG, BG, BG, 18); y += bandH + 14; }
  rows.forEach((s, i) => {
    const same = i > 0 && rows[i - 1].from === s.from;
    if (i) { c.fillStyle = '#ffffff2e'; c.fillRect(same ? x2 : L, y - 1, R - (same ? x2 : L), 2); }
    const mid = y + h / 2; line(s, same ? '' : s.from, more ? mid - fs * 0.12 : mid + fs * 0.35, fs, INK, HOT, SOFT, 0);
    if (more) put(c, t.sessions[s.id][1], x2, mid + fs * 0.92, fit(c, t.sessions[s.id][1], R - x2, fs * 0.7, 500), 500, SOFT);
    y += h;
  });
  if (!story && left >= art) c.drawImage(city, L, foot - 30 - cityH, 960, cityH);
  if (story && left >= art) { const r = Math.min(300, left / 2 - 40); drawGlobe(c, { cx: W / 2, cy: y + left / 2, R: r, lon: HOME.lon, lat: HOME.lat, t: 0.8, ink: INK, hot: HOT, core: INK, ball: ['#34373d', '#191b1e'], active: -2 }); }
}
