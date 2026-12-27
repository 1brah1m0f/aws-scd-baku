// Paylaşım kartları, hər şey canvas-a çəkilir.
import { HOME, drawGlobe } from './globe.js';
import { paintSkyline } from './skyline.js';
import { EVENT, TARGET } from './event';
import { T as TEXT, dateText } from './text';

const INK = '#131416', HOT = '#fb8a1c', L = 64, R = 1016, W = R - L;
// bg: fon, ink: yazı, pop: vurğu, soft: ikinci dərəcəli yazı
export const THEMES = {
  narinci: { bg: HOT, ink: INK, pop: INK, soft: '#131416cc', ball: ['#ffa95a', '#ee7600'], core: '#ffffff' },
  qara: { bg: INK, ink: '#ffffff', pop: HOT, soft: '#c9cace', ball: ['#34373d', '#191b1e'], core: '#ffffff' },
  boz: { bg: '#e8e8e4', ink: INK, pop: '#e25200', soft: '#4c4f55', ball: ['#ffffff', '#d3d3cd'], core: '#ffffff' },
};
export const CARDS = ['qlobus', 'baki', 'foto', 'say', 'bilet', 'cagiris'];
// hər dizaynın ilkin rəngi
export const TONE = { qlobus: 'qara', baki: 'qara', foto: 'qara', say: 'boz', bilet: 'narinci', cagiris: 'narinci' };
export const MOVES = ['qlobus', 'cagiris']; // hərəkət edənlər, qalanı bir dəfə çəkilir
export const SIZES = { post: [1080, 1350], story: [1080, 1920] };
export const CAL = 'M5.5 4.5h13a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3zM2.5 10h19M7.5 2v5M16.5 2v5M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.7h.01M12 17.7h.01';
export const PIN = 'M12 22.5C9 18 4.5 14.5 4.5 9.3a7.5 7.5 0 0 1 15 0C19.5 14.5 15 18 12 22.5zM14.7 9.3a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0z';

// aws-scd-baku.vercel.app üçün QR
const QR = '11111110001100110110101111111|10000010110000000111101000001|10111010001011110001101011101|10111010111010011111001011101|10111010110011011011001011101|10000010000110110000101000001|11111110101010101010101111111|00000000100111101010000000000|01011110110010000101011011010|11001100101100010111000110110|01010011010111101100011101100|10110000101100110100100011001|00101011111000111001011001010|00011000110010011000001010101|11110110100110010011101101001|00110000111000101000111011100|10010111000011110000100001010|10100000001111001101110010100|11100010010011111011000100001|11001000100111100000111100111|11101011110110111101111110100|00000000101001111010100011100|11111110001011010111101010100|10000010111000000111100011011|10111010100110011001111110000|10111010111010100000000100110|10111010000100111110110110011|10000010110101001000001010101|11111110010010110001111110000'.split('|');

let font = 'sans-serif';
export const setFont = (f) => { font = f; };
export const F = (w, s) => `${w} ${s}px ${font}`;
export const daysLeft = () => Math.max(0, Math.floor((Date.parse(TARGET) - Date.now()) / 864e5));

export function fit(c, text, w, max, weight = 800) {
  c.font = F(weight, 100);
  return Math.min(max, (w * 100) / (c.measureText(text).width || 1));
}
export function put(c, text, x, y, size, weight, color, align = 'left') {
  c.font = F(weight, size); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillText(text, x, y);
}
// böyük yazı: hərflər bir az sıx, sol kənara dəqiq oturur
const big = (c, text, y, size, color, x = L) => { c.letterSpacing = `${-size * 0.035}px`; put(c, text, x - size * 0.05, y, size, 800, color); c.letterSpacing = '0px'; };
const wide = (c, text, size, weight) => { c.font = F(weight, size); return c.measureText(text).width; };
// adı iki sətrə bölür: ad, soyad
const lines = (s) => { const w = s.split(/\s+/), n = Math.ceil(w.length / 2); return w.length > 1 ? [w.slice(0, n).join(' '), w.slice(n).join(' ')] : w; };

function qr(c, x, y, size) {
  const m = size / 29; c.fillStyle = INK;
  QR.forEach((r, j) => { for (let i = 0; i < 29; i++) if (r[i] === '1') c.fillRect(x + i * m, y + j * m, m + 0.4, m + 0.4); });
}
function logos(c, o, right, y, h, plate = true) {
  if (!o.logos) return 0;
  const box = o.logos.map((m, i) => (i < 2 ? [h, h] : [(h * 0.8 * m.width) / m.height, h * 0.8])), w = box.reduce((n, [a]) => n + a, 0) + h * 0.5, p = plate ? h * 0.18 : 0;
  let x = right - w - p;
  if (plate) { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - p, y - p, w + 2 * p, h + 2 * p, 10); c.fill(); }
  o.logos.forEach((m, i) => { c.drawImage(m, x, y + (h - box[i][1]) / 2, ...box[i]); x += box[i][0] + h * 0.25; });
}
const head = (c, o, y, ink, pop, l = L, r = R) => { c.fillStyle = pop; c.fillRect(l, y, 112, 6); put(c, o.verb, l, y + 66, 48, 700, ink); logos(c, o, r, y + 11, 62); };
function meta(c, o, y, ink, pop, l = L, s = 34) {
  const icon = (x, d) => { c.save(); c.translate(x, y - s * 0.92); c.scale(s / 21, s / 21); c.strokeStyle = pop; c.lineWidth = 2.1; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); c.restore(); };
  icon(l - 3, CAL); put(c, o.date, l + s * 1.45, y, s, 600, ink);
  const x = l + s * 1.45 + wide(c, o.date, s, 600) + s; icon(x, PIN); put(c, o.host, x + s * 1.4, y, s, 600, ink);
}
const NAME = 'AWS Student Community Day';
// alt hissə: ad, tədbir, tarix və yer
function foot(c, o, T, name = true) {
  const y = o.h - o.safe - 66;
  if (name) big(c, o.name, y - 146, fit(c, o.name, W, 118), T.ink);
  put(c, NAME, L, y - 66, 52, 700, T.ink); meta(c, o, y, T.ink, T.pop);
}
// Bakı silueti: x0..x1 enində, yer xətti y-də
function city(c, x0, x1, y, ink, hot, bg) {
  const k = (x1 - x0) / 893;
  c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, 4000); c.clip(); c.translate(x0, y); c.scale(k, k); c.translate(-29, -640); paintSkyline(c, ink, hot, bg); c.restore();
}
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

const draw = {
  qlobus(c, o, T) {
    const top = o.safe + 150, end = o.h - o.safe - 330, r = Math.min(450, (end - top) / 2);
    drawGlobe(c, { cx: 540, cy: (top + end) / 2 + 8, R: r, lon: HOME.lon + Math.sin(o.t * 0.18) * 9, lat: HOME.lat, t: o.t, ink: T.ink, hot: T.pop, core: T.core, ball: T.ball, ptr: o.ptr, active: -2 });
    head(c, o, o.safe + 62, T.ink, T.pop); foot(c, o, T);
  },
  baki(c, o, T) {
    const story = o.h > 1500, g = o.h - (story ? 330 : 92), k = 1080 / 893, cx = (541 - 29) * k, r = story ? 300 : 236, dark = T.bg === INK;
    disc(c, cx, g - r * 0.98, r, T === THEMES.narinci ? '#ffffff' : HOT);
    c.fillStyle = T.bg; c.fillRect(0, g, 1080, o.h - g);
    city(c, 0, 1080, g, T.ink, dark ? HOT : T.pop, T.bg);
    if (story) for (let i = 0; i < 9; i++) { const w = [330, 250, 380, 210, 290, 170, 220, 120, 70][i], q = [0, 26, -18, 14, -30, 8, -12, 16, 0][i]; c.fillStyle = i % 3 === 1 ? T.ink : T === THEMES.narinci ? '#ffffff' : HOT; c.fillRect(cx + q - w / 2, g + 74 + i * 26, w, 3); }
    head(c, o, o.safe + 62, T.ink, T.pop);
    const N = lines(o.name), s = Math.min(story ? 210 : 178, ...N.map((l) => fit(c, l, W, 999))); let y = o.safe + (story ? 270 : 222) + s * 0.72;
    N.forEach((l, i) => { if (i) y += s * 0.98; big(c, l, y, s, T.ink); });
    put(c, NAME, L, y + 104, 52, 700, T.ink); meta(c, o, y + 170, T.ink, T.pop);
  },
  foto(c, o, T) {
    const m = o.photo?.img, g = o.h - o.safe - (m ? 350 : 380), light = T === THEMES.narinci, top = m ? o.safe + 164 : 0;
    if (m) {
      // şəkil başlıqdan aşağıda başlayır ki, üzün üstünə heç nə düşməsin
      const h = g - top, k = Math.max(1080 / m.width, h / m.height), w1 = 1080 / k, h1 = h / k;
      c.imageSmoothingQuality = 'high'; c.drawImage(m, (m.width - w1) / 2, (m.height - h1) * 0.25, w1, h1, 0, top, 1080, h + 1);
    } else {
      c.fillStyle = light ? INK : HOT; c.fillRect(0, 0, 1080, g + 1);
      const a = o.name.split(/\s+/).slice(0, 2).map((w) => w[0].toLocaleUpperCase(o.lang)).join(''), z = fit(c, a, W, 430);
      c.letterSpacing = `${-z * 0.04}px`; put(c, a, 540 - z * 0.02, (o.safe + 150 + g - 300) / 2 + z * 0.36, z, 800, light ? HOT : INK, 'center'); c.letterSpacing = '0px';
    }
    city(c, 0, 1080, g, T.ink, T.pop, T.bg);
    if (m) { c.fillStyle = T.bg; c.fillRect(0, g + 14, 1080, o.h); }
    if (m) head(c, o, o.safe + 62, T.ink, T.pop); else head(c, o, o.safe + 62, light ? '#ffffff' : INK, light ? HOT : INK);
    foot(c, o, T);
  },
  say(c, o, T) {
    head(c, o, o.safe + 62, T.ink, T.pop);
    const n = String(o.days), story = o.h > 1500, s = Math.min(story ? 800 : 640, fit(c, n, W, 999)), y = o.safe + (story ? 240 : 218) + s * 0.71;
    big(c, n, y, s, T.pop);
    const a = fit(c, o.after, W, 128), ya = y + 60 + a * 0.75; big(c, o.after, ya, a, T.ink);
    // hər çubuq bir gündür: bu gündən aprelə qədər
    const d = Math.max(1, o.days), end = Date.parse(TARGET), yr = story ? (ya + o.h - o.safe - 330) / 2 - 30 : ya + 62, step = W / d;
    const f = (t, p) => new Intl.DateTimeFormat(o.lang === 'az' ? 'az' : 'en-GB', { ...p, timeZone: 'Asia/Baku' }).format(t), day = (i) => end - (d - i) * 864e5;
    let free = L;
    for (let i = 0; i <= d; i++) {
      const x = L + i * step, first = f(day(i), { day: 'numeric' }) === '1', last = i === d;
      c.fillStyle = last ? T.pop : T.ink; c.fillRect(last ? R - 8 : x, yr, last ? 8 : first || !i ? 5 : 3, first || last || !i ? 64 : 34);
      if (first || last) {
        const m = f(day(i), !last ? { month: 'short' } : EVENT.date ? { day: 'numeric', month: 'short' } : { month: 'long' }), w = wide(c, m, 30, 600), lx = last ? R - w : x;
        if (last || (lx >= free && lx + w < R - 130)) { put(c, m, lx, yr + 104, 30, 600, last ? T.pop : T.ink); free = lx + w + 24; }
      }
    }
    foot(c, o, T);
  },
  bilet(c, o, T) {
    const x = 60, w = 960, y = o.safe + 60, h = o.h - 2 * y, cut = y + h - 560, r = 30, l = x + 52, e = x + w - 52, hot = T.bg === INK, sky = hot ? HOT : INK, ink = hot ? INK : '#ffffff', pop = hot ? INK : HOT;
    c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip();
    c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.fillStyle = sky; c.fillRect(x, y, w, cut - y);
    city(c, x, x + w, cut - 64, ink, pop, sky); c.restore();
    head(c, o, y + 52, ink, pop, l, e);
    if (o.h > 1500) { const s = fit(c, 'Community Day', e - l, 124), ty = y + 320; big(c, 'AWS Student', ty, s, ink, l); big(c, 'Community Day', ty + s, s, ink, l); } else big(c, NAME, y + 236, fit(c, NAME, e - l + 30, 90), ink, l);
    for (const q of [x, x + w]) disc(c, q, cut, 30, T.bg);
    c.fillStyle = T.bg; for (let i = x + 56; i < x + w - 56; i += 28.4) { c.beginPath(); c.roundRect(i, cut - 4, 16, 8, 4); c.fill(); }
    big(c, o.name, cut + 128, fit(c, o.name, e - l, 100), INK, l);
    [o.date, o.host, 'AWS SBG at OYU'].forEach((v, i) => { const yy = cut + 222 + i * 104; put(c, o.tx.ticket[i], l, yy, 27, 500, '#5b5e64'); put(c, v, l, yy + 44, 38, 700, INK); });
    qr(c, e - 250, cut + 198, 250); put(c, o.tx.qr, e - 125, cut + 492, 27, 600, INK, 'center');
  },
  cagiris(c, o, T) {
    head(c, o, o.safe + 62, T.ink, T.pop);
    const to = o.friend.trim() || o.tx.pal, story = o.h > 1500, N = [to + ',', ...o.tx.come], s = Math.min(story ? 250 : 216, ...N.map((l) => fit(c, l, W, 999)));
    let y = o.safe + (story ? 300 : 216) + s * 0.72; N.forEach((l, i) => { if (i) y += s * 0.97; big(c, l, y, s, T.ink); });
    // adından dostuna gedən xətt
    const by = o.h - o.safe - 330, up = Math.min(300, by - y - 70), a = L + 18, b = R - 18, at = (p) => [a + (b - a) * p, by - 4 * up * p * (1 - p)];
    c.strokeStyle = T.ink; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (let p = 0; p <= 1.001; p += 0.02) c.lineTo(...at(p)); c.stroke();
    disc(c, ...at((o.t * 0.22 + 0.2) % 1), 13, T === THEMES.narinci ? '#ffffff' : T.pop);
    for (const q of [a, b]) { disc(c, q, by, 18, T.ink); disc(c, q, by, 7, T.bg); }
    const half = W * 0.6; put(c, o.name, L, by + 70, fit(c, o.name, half, 44, 700), 700, T.ink); put(c, to, R, by + 70, fit(c, to, W - half - 30, 44, 700), 700, T.ink, 'right');
    foot(c, o, T, false);
  },
};

export function paint(c, id, opt) {
  const [w, h] = SIZES[opt.size || 'post'], T = THEMES[opt.theme || 'qara'], lang = opt.lang || 'az', tx = TEXT[lang].card;
  const o = { t: 0, friend: '', verb: tx.verbs[0], days: daysLeft(), ...opt, lang, tx, date: dateText(lang), host: TEXT[lang].host, after: tx.left[EVENT.date ? 1 : 0], w, h, safe: opt.size === 'story' ? 170 : 0, name: (opt.name || '').trim() || tx.you };
  c.fillStyle = T.bg; c.fillRect(0, 0, w, h);
  draw[id](c, o, T);
}
