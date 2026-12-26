// Build-dən əvvəl işləyir: loqoları və şəkilləri mənbədən götürür, qlobusun quru xəritəsini hazırlayır.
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
  ['foto/cyberai.webp', REPO + 'stage.webp', photo],
  ['foto/gamejam.webp', REPO + 'yol-jam.webp', photo],
  ['foto/fireland.webp', REPO + 'yol-fireland.webp', (s) => s.resize(1000, 680, { fit: 'cover' })],
  ['og.jpg', REPO + 'yol-scd.webp', (s) => s.resize(1120, 630).extend({ left: 40, right: 40, background: '#131416' }).jpeg({ quality: 86 })],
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

if (!fs.existsSync('lib/land.json')) {
  const world = JSON.parse(fs.readFileSync(createRequire(import.meta.url).resolve('world-atlas/land-110m.json'), 'utf8'));
  const land = feature(world, world.objects.land), n = 16000, bits = Buffer.alloc(n / 8);
  for (let i = 0; i < n; i++) {
    const lat = (Math.asin(1 - (2 * (i + 0.5)) / n) * 180) / Math.PI, lon = ((i * 137.50776405) % 360) - 180;
    if (lat > -60 && geoContains(land, [lon, lat])) bits[i >> 3] |= 1 << (i & 7);
  }
  fs.writeFileSync('lib/land.json', JSON.stringify({ n, bits: bits.toString('base64') }));
  console.log('hazır: lib/land.json');
}
