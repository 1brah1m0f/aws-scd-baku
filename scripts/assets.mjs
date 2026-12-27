// Build-dən əvvəl işləyir: loqoları və şəkilləri mənbədən götürür, qlobusun quru xəritəsini,
// Bakı çizgisini və link paylaşanda görünən cover-i hazırlayır.
// Fayl artıq varsa, toxunmur.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';

const REPO = 'https://raw.githubusercontent.com/1brah1m0f/oyu-inkubasiya/HEAD/img/';
const photo = (s) => s.resize(1000, 680, { fit: 'cover', position: 'bottom' });
// [fayl, ünvan, emal, ünvan açılmasa: başqa ünvan, emal]
const FILES = [
  ['logo/oyu.webp', 'https://oyu.edu.az/source-media/brand/oyu-logo.png', (s) => s.resize(240, 240, { fit: 'inside' }),
    REPO + 'yol-scd.webp', (s) => s.extract({ left: 65, top: 594, width: 67, height: 67 }).resize(134)],
  ['logo/inkubasiya.webp', REPO + 'logo.webp', (s) => s],
  ['logo/luhive.webp', REPO + 'luhive-logo.webp', (s) => s.linear(1.06, 0)], // fonunu tam ağ edir
  ['foto/cyberai.webp', REPO + 'stage.webp', photo],
  ['foto/gamejam.webp', REPO + 'yol-jam.webp', photo],
  ['foto/fireland.webp', REPO + 'yol-fireland.webp', (s) => s.resize(1000, 680, { fit: 'cover' })],
];
const load = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
};
for (const [name, url, fn, url2, fn2] of FILES) {
  const out = `public/${name}`;
  if (fs.existsSync(out)) continue;
  fs.mkdirSync(out.slice(0, out.lastIndexOf('/')), { recursive: true });
  const make = async (u, f) => { const img = f(sharp(await load(u))); await (name.endsWith('.webp') ? img.webp({ quality: 82 }) : img).toFile(out); };
  try { await make(url, fn); } catch (e) { if (!url2) throw e; console.log('ehtiyat ünvan:', e.message); await make(url2, fn2); }
  console.log('hazır:', out);
}

if (!fs.existsSync('lib/land.js')) {
  const world = JSON.parse(fs.readFileSync(createRequire(import.meta.url).resolve('world-atlas/land-110m.json'), 'utf8'));
  const land = feature(world, world.objects.land), n = 16000, bits = Buffer.alloc(n / 8);
  for (let i = 0; i < n; i++) {
    const lat = (Math.asin(1 - (2 * (i + 0.5)) / n) * 180) / Math.PI, lon = ((i * 137.50776405) % 360) - 180;
    if (lat > -60 && geoContains(land, [lon, lat])) bits[i >> 3] |= 1 << (i & 7);
  }
  fs.writeFileSync('lib/land.js', `export default ${JSON.stringify({ n, bits: bits.toString('base64') })};\n`);
  console.log('hazır: lib/land.js');
}

// Bakı çizgisi və cover: eyni kodla çəkilir, hər build-də yenilənir
const { createCanvas, GlobalFonts, Path2D, loadImage } = await import('@napi-rs/canvas');
globalThis.Path2D = Path2D;
const { HOME, drawGlobe } = await import('../lib/globe.js'), { paintSkyline, skylineSvg } = await import('../lib/skyline.js');
const BG = '#131416', HOT = '#fb8a1c', LINE = '#c9cace';
fs.writeFileSync('public/baki.svg', skylineSvg(LINE, HOT, BG));

for (const w of [600, 700]) GlobalFonts.register(fs.readFileSync(`node_modules/@fontsource/geologica/files/geologica-latin-${w}-normal.woff2`), `G${w}`);
const L = await Promise.all(['oyu.webp', 'inkubasiya.webp', 'aws-sbg.svg'].map((f) => loadImage(`public/logo/${f}`)));
const cover = async (file, month, host) => {
  const W = 2000, H = 1050, cv = createCanvas(W, H), c = cv.getContext('2d');
  c.scale(W / 1920, W / 1920); c.fillStyle = BG; c.fillRect(0, 0, 1920, 1008);
  c.save(); c.translate(96, 736); c.scale(1.12, 1.12); c.translate(-31, -640); paintSkyline(c, LINE, HOT, BG); c.restore();
  drawGlobe(c, { cx: 1424, cy: 504, R: 410, lon: HOME.lon, lat: HOME.lat, t: 0.8, ink: '#ffffff', hot: HOT, core: '#ffffff', ball: ['#34373d', '#191b1e'], active: -2 });
  const text = (t, x, y, size, w) => { c.font = `${size}px G${w}`; c.fillStyle = '#fff'; c.fillText(t, x, y); return c.measureText(t).width; };
  c.fillStyle = HOT; c.fillRect(96, 78, 154, 5);
  c.letterSpacing = '-2px'; text('AWS Student', 92, 180, 98, 700); text('Community Day', 92, 276, 98, 700); c.letterSpacing = '0px';
  const icon = (x, d) => { c.save(); c.translate(x, 326); c.scale(2.25, 2.25); c.strokeStyle = HOT; c.lineWidth = 1.9; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); c.restore(); };
  icon(92, 'M5.5 4.5h13a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3zM2.5 10h19M7.5 2v5M16.5 2v5M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.7h.01M12 17.7h.01');
  let x = 168 + text(month, 168, 367, 38, 600) + 34;
  c.fillStyle = '#ffffff99'; c.fillRect(x, 328, 2, 52); x += 32;
  icon(x - 8, 'M12 22.5C9 18 4.5 14.5 4.5 9.3a7.5 7.5 0 0 1 15 0C19.5 14.5 15 18 12 22.5zM14.7 9.3a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0z');
  text(host, x + 60, 367, 38, 600);
  const sizes = L.map((m, i) => (i < 2 ? [84, 84] : [(76 * m.width) / m.height, 76])), wide = sizes.reduce((n, [w]) => n + w, 0) + 24 * 2 + 36;
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(96, 826, wide, 106, 12); c.fill();
  x = 114; L.forEach((m, i) => { const [w, h] = sizes[i]; c.drawImage(m, x, 879 - h / 2, w, h); x += w + 24; });
  fs.writeFileSync(`public/${file}`, await cv.encode('jpeg', 90));
};
await cover('cover.jpg', 'Aprel', 'Odlar Yurdu Universiteti');
await cover('cover-en.jpg', 'April', 'Odlar Yurdu University');
console.log('hazır: public/baki.svg, public/cover.jpg, public/cover-en.jpg');
