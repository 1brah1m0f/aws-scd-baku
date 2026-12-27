// Paylaşım postları, hər şey canvas-a çəkilir.
import { HOME, drawGlobe } from './globe.js';
import { EVENT, TARGET } from './event';
import { T as TEXT, dateText } from './text';

const TITLE = ['AWS Student', 'Community Day'];
export const THEMES = {
  narinci: { bg: '#f04e00', ink: '#131416', pop: '#ffffff' },
  qara: { bg: '#131416', ink: '#ffffff', pop: '#ff6a1f' },
  boz: { bg: '#e8e8e4', ink: '#131416', pop: '#f04e00' },
};
export const CARDS = ['qlobus', 'portret', 'say', 'bilet', 'cagiris', 'dalga'];
// hər dizaynın ilkin rəngi
export const TONE = { qlobus: 'qara', portret: 'narinci', say: 'qara', bilet: 'boz', cagiris: 'narinci', dalga: 'qara' };
export const SIZES = { post: [1080, 1350], story: [1080, 1920] };

// aws-scd-baku.vercel.app üçün QR
const QR = '11111110001100110110101111111|10000010110000000111101000001|10111010001011110001101011101|10111010111010011111001011101|10111010110011011011001011101|10000010000110110000101000001|11111110101010101010101111111|00000000100111101010000000000|01011110110010000101011011010|11001100101100010111000110110|01010011010111101100011101100|10110000101100110100100011001|00101011111000111001011001010|00011000110010011000001010101|11110110100110010011101101001|00110000111000101000111011100|10010111000011110000100001010|10100000001111001101110010100|11100010010011111011000100001|11001000100111100000111100111|11101011110110111101111110100|00000000101001111010100011100|11111110001011010111101010100|10000010111000000111100011011|10111010100110011001111110000|10111010111010100000000100110|10111010000100111110110110011|10000010110101001000001010101|11111110010010110001111110000'.split('|');

let font = 'sans-serif';
const cache = new Map();
export const setFont = (f) => { font = f; cache.clear(); };
export const F = (w, s) => `${w} ${s}px ${font}`;
export const daysLeft = () => Math.max(0, Math.floor((Date.parse(TARGET) - Date.now()) / 864e5));

export function fit(c, text, w, max, weight = 800) {
  c.font = F(weight, 100);
  return Math.min(max, (w * 100) / (c.measureText(text).width || 1));
}
export function put(c, text, x, y, size, weight, color, align = 'left') {
  c.font = F(weight, size); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillText(text, x, y);
}
export function qr(c, x, y, size) {
  const q = size * 0.09, m = (size - 2 * q) / 29;
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x, y, size, size, size * 0.06); c.fill();
  c.fillStyle = '#131416';
  QR.forEach((r, j) => { for (let i = 0; i < 29; i++) if (r[i] === '1') c.fillRect(x + q + i * m, y + q + j * m, m + 0.4, m + 0.4); });
}

// mətn sətirlərini nöqtə şəbəkəsinə çevirir (0..1)
export function textMap(lines, cols, rows, halo = 0) {
  const key = `${lines}|${cols}|${rows}|${halo}`;
  if (cache.has(key)) return cache.get(key);
  const cv = document.createElement('canvas'); cv.width = cols; cv.height = rows;
  const g = cv.getContext('2d', { willReadFrequently: true });
  g.textAlign = 'center';
  const lh = 0.94, s = Math.min((rows * 0.94) / (0.74 + (lines.length - 1) * lh), ...lines.map((l) => fit(g, l, cols * 0.9, 999)));
  g.font = F(800, s);
  lines.forEach((l, i) => {
    const y = rows / 2 + (i - (lines.length - 1) / 2) * s * lh + s * 0.35;
    if (halo) { g.lineWidth = halo; g.lineJoin = 'round'; g.strokeText(l, cols / 2, y); }
    g.fillText(l, cols / 2, y);
  });
  const d = g.getImageData(0, 0, cols, rows).data, out = Float32Array.from({ length: cols * rows }, (_, i) => d[i * 4 + 3] / 255);
  if (cache.size > 80) cache.clear();
  cache.set(key, out); return out;
}
// şəkli işıqlılıq xəritəsinə çevirir, kontrastı özü tarazlayır
export function photoMap(img, cols, rows) {
  const cv = document.createElement('canvas'); cv.width = cols; cv.height = rows;
  const g = cv.getContext('2d', { willReadFrequently: true }), k = Math.max(cols / img.width, rows / img.height);
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, (cols - img.width * k) / 2, (rows - img.height * k) * 0.3, img.width * k, img.height * k);
  const d = g.getImageData(0, 0, cols, rows).data, l = Float32Array.from({ length: cols * rows }, (_, i) => (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255);
  const s = [...l].sort((a, b) => a - b), lo = s[Math.floor(s.length * 0.03)], hi = s[Math.floor(s.length * 0.97)];
  return l.map((v) => Math.min(1, Math.max(0, (v - lo) / (hi - lo || 1))));
}
// nöqtə sahəsi: size(i, j, v) radiusu, tone(i, j, v) rəngi qaytarır
export function field(c, o, box, size, tone) {
  const { x, y, cols, rows, gap } = box, p = o.ptr, by = new Map();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    let px = x + (i + 0.5) * gap, py = y + (j + 0.5) * gap, r = size(i, j) * gap;
    if (p && p.f > 0.01) {
      const dx = px - p.x, dy = py - p.y, d = Math.hypot(dx, dy) || 1, k = Math.max(0, 1 - d / 230) ** 2 * p.f;
      px += (dx / d) * k * 46; py += (dy / d) * k * 46; r += k * gap * 0.12;
    }
    if (r < 0.4) continue;
    const col = tone(i, j);
    if (!by.has(col)) by.set(col, new Path2D());
    const q = by.get(col); q.moveTo(px + r, py); q.arc(px, py, r, 0, 6.2832);
  }
  by.forEach((q, col) => { c.fillStyle = col; c.fill(q); });
}
const words = (s) => { const w = s.trim().split(/\s+/); return w.length > 3 ? [w.slice(0, 2).join(' '), w.slice(2).join(' ')] : w; };
const wind = (o, i, j) => 0.07 + 0.045 * (Math.sin(i * 0.16 - o.t * 1.3 + Math.sin(j * 0.2 + o.t * 0.6) * 1.6) + 1);

function foot(c, o, T) {
  const y = o.h - o.safe;
  put(c, TITLE.join(' '), 60, y - 112, fit(c, TITLE.join(' '), 960, 58, 700), 700, T.ink);
  put(c, o.date, 60, y - 60, 32, 500, T.ink);
  put(c, o.host, 1020, y - 60, 32, 500, T.ink, 'right');
}
const head = (c, o, T, a, b) => { put(c, a, 60, o.safe + 112, 50, 700, T.ink); put(c, b, 1020, o.safe + 110, 32, 500, T.ink, 'right'); };

const draw = {
  qlobus(c, o, T) {
    const dark = T.ink === '#ffffff', R = 400, cy = o.safe + 190 + R;
    const ball = dark ? ['#34373d', '#191b1e'] : T.bg === '#f04e00' ? ['#ff7a38', '#d94300'] : ['#ffffff', '#d3d3cd'];
    drawGlobe(c, { cx: 540, cy, R, lon: HOME.lon + Math.sin(o.t * 0.18) * 9, lat: HOME.lat, t: o.t, ink: T.ink, hot: T.pop, core: dark ? '#ffffff' : '#131416', ball, ptr: o.ptr, active: -2 });
    head(c, o, T, o.verb, o.tx.place);
    put(c, o.name, 60, o.h - o.safe - 205, fit(c, o.name, 960, 110), 800, T.ink); foot(c, o, T);
  },
  portret(c, o, T) {
    const gap = 10, y = 0, y1 = o.h - o.safe - 330, cols = 108, rows = Math.floor((y1 - y) / gap);
    const dark = T.ink === '#131416';
    let m;
    if (o.photo) {
      if (o.photo.key !== `${rows}`) { o.photo.key = `${rows}`; o.photo.map = photoMap(o.photo.img, cols, rows); }
      m = o.photo.map;
    } else m = textMap([o.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toLocaleUpperCase(o.lang)).join('')], cols, rows);
    const val = (i, j) => (o.photo ? (dark ? 1 - m[j * cols + i] : m[j * cols + i]) : m[j * cols + i]);
    field(c, o, { x: 0, y, cols, rows, gap }, (i, j) => (o.photo ? 0.03 + 0.56 * val(i, j) ** 0.85 : wind(o, i, j) + val(i, j) * 0.36), () => T.ink);
    c.font = F(700, 44); const vw = c.measureText(o.verb).width;
    c.fillStyle = T.pop; c.fillRect(60, o.safe + 60, vw + 48, 78);
    put(c, o.verb, 84, o.safe + 114, 44, 700, '#131416');
    put(c, o.name, 60, o.h - o.safe - 210, fit(c, o.name, 960, 116), 800, T.ink); foot(c, o, T);
  },
  say(c, o, T) {
    const gap = 12, y = o.safe + 160, y1 = o.h - o.safe - 420, cols = 90, rows = Math.floor((y1 - y) / gap), m = textMap([String(o.days)], cols, rows);
    head(c, o, T, o.verb, o.tx.started);
    field(c, o, { x: 0, y, cols, rows, gap }, (i, j) => wind(o, i, j) + m[j * cols + i] * 0.36, (i, j) => (m[j * cols + i] > 0.3 ? T.pop : T.ink));
    put(c, o.after, 60, o.h - o.safe - 310, fit(c, o.after, 960, 170), 800, T.ink);
    put(c, o.name, 60, o.h - o.safe - 212, fit(c, o.name, 960, 60, 500), 500, T.ink); foot(c, o, T);
  },
  bilet(c, o, T) {
    const x = 60, w = 960, y = o.safe + 60, h = o.h - 2 * o.safe - 120, cut = y + h - 470, R = 38;
    c.fillStyle = T.ink; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill();
    c.fillStyle = T.bg; for (const q of [x, x + w]) { c.beginPath(); c.arc(q, cut, R, 0, 7); c.fill(); }
    for (let i = x + 70; i < x + w - 60; i += 26) { c.beginPath(); c.arc(i, cut, 5, 0, 7); c.fill(); }
    const on = T.ink === '#ffffff' ? '#131416' : '#ffffff', hot = '#ff6a1f', big = T.ink === '#ffffff' ? '#e04800' : hot;
    put(c, TITLE[0], x + 48, y + 88, 46, 700, on); put(c, TITLE[1], x + 48, y + 138, 46, 700, on);
    put(c, o.verb, x + w - 48, y + 86, 36, 600, on, 'right');
    const gap = 10, cols = 96, y0 = y + 180, rows = Math.floor((cut - 50 - y0) / gap), m = textMap(words(o.name), cols, rows);
    field(c, o, { x, y: y0, cols, rows, gap }, (i, j) => (i < 2 || i > 93 ? 0 : wind(o, i, j) + m[j * cols + i] * 0.38), (i, j) => (m[j * cols + i] > 0.3 ? big : on));
    [o.date, o.host, 'AWS SBG at OYU'].map((v, i) => [o.tx.ticket[i], v]).forEach(([a, b], i) => { const yy = cut + 96 + i * 118; put(c, a, x + 48, yy, 28, 400, on); put(c, b, x + 48, yy + 48, 42, 700, on); });
    qr(c, x + w - 48 - 270, cut + 78, 270); put(c, o.tx.qr, x + w - 48 - 135, cut + 400, 28, 500, on, 'center');
  },
  cagiris(c, o, T) {
    const f = (o.friend.trim() || o.tx.pal) + ',', gap = 10, y = o.safe + 210, y1 = o.h - o.safe - 330, cols = 108, rows = Math.floor((y1 - y) / gap), m = textMap(o.tx.come, cols, rows);
    put(c, f, 60, o.safe + 165, fit(c, f, 960, 150), 800, T.ink);
    field(c, o, { x: 0, y, cols, rows, gap }, (i, j) => wind(o, i, j) + m[j * cols + i] * 0.37, (i, j) => (m[j * cols + i] > 0.3 ? T.pop : T.ink));
    put(c, o.tx.calls(o.name), 60, o.h - o.safe - 215, fit(c, o.tx.calls(o.name), 960, 84, 700), 700, T.ink); foot(c, o, T);
  },
  dalga(c, o, T) {
    const gap = 12, cols = 90, rows = Math.floor((o.h - o.safe - 240) / gap), L = words(o.name), m = textMap(L, cols, rows), z = textMap(L, cols, rows, 7);
    const cx = cols * 0.82, cy = rows * 0.12;
    field(c, o, { x: 0, y: 0, cols, rows, gap }, (i, j) => {
      const k = j * cols + i, d = Math.hypot(i - cx, j - cy), s = (Math.sin(d * 0.34 - o.t * 1.8) + 1) / 2;
      return m[k] > 0.05 ? 0.1 + m[k] * 0.4 : (0.05 + 0.4 * s * s) * (1 - z[k]);
    }, (i, j) => (m[j * cols + i] > 0.05 ? T.pop : T.ink));
    c.font = F(700, 44); c.fillStyle = T.bg; c.fillRect(48, o.safe + 48, c.measureText(o.verb).width + 48, 88);
    put(c, o.verb, 72, o.safe + 108, 44, 700, T.ink); foot(c, o, T);
  },
};

export function paint(c, id, opt) {
  const [w, h] = SIZES[opt.size || 'post'], T = THEMES[opt.theme || 'narinci'], lang = opt.lang || 'az', tx = TEXT[lang].card;
  const o = { t: 0, friend: '', verb: tx.verbs[0], days: daysLeft(), ...opt, lang, tx, date: dateText(lang), host: TEXT[lang].host, after: tx.left[EVENT.date ? 1 : 0], w, h, safe: opt.size === 'story' ? 170 : 0, name: (opt.name || '').trim() || tx.you };
  c.fillStyle = T.bg; c.fillRect(0, 0, w, h);
  draw[id](c, o, T);
}
