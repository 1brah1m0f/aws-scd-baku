// Draws public/map.svg: the streets around the venue, from OpenStreetMap.
// Run by hand when the venue changes: `node scripts/map.mjs` (or pass a saved Overpass JSON file).
import fs from 'node:fs';

const BOX = { s: 40.3895, w: 49.838, n: 40.4075, e: 49.88 };
// The venue is the middle of its building, so that the label points at it
const PLACES = { venue: [40.3976, 49.8578], ganjlik: [40.3998793, 49.850956], narimanov: [40.4028217, 49.8706376] };
const area = `(${BOX.s},${BOX.w},${BOX.n},${BOX.e})`;
const QUERY = `[out:json][timeout:40];(way["highway"~"^(trunk|primary|secondary|tertiary|residential|unclassified|living_street|primary_link|secondary_link|trunk_link)$"]${area};way(290818692);way["leisure"="park"]${area};);out geom;`;

const W = 1400;
const kx = W / (BOX.e - BOX.w);
const ky = kx / Math.cos((40.4 * Math.PI) / 180);
const H = Math.round((BOX.n - BOX.s) * ky);
const point = ({ lat, lon }) => [Math.round((lon - BOX.w) * kx), Math.round((BOX.n - lat) * ky)];

const load = async () => {
  if (process.argv[2]) return JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const r = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST', body: new URLSearchParams({ data: QUERY }), headers: { 'user-agent': 'static-map-build/1.0' },
  });
  if (!r.ok) throw new Error(`Overpass: ${r.status}`);
  return r.json();
};

const layer = { park: '', small: '', middle: '', big: '', venue: '' };
for (const { tags, geometry } of (await load()).elements) {
  if (!geometry) continue;
  const kind = tags.amenity ? 'venue' : tags.leisure ? 'park' : /trunk|primary/.test(tags.highway) ? 'big' : /secondary|tertiary/.test(tags.highway) ? 'middle' : 'small';
  let px, py, d = '';
  for (const g of geometry) {
    const [x, y] = point(g);
    if (Math.abs(x - px) + Math.abs(y - py) < 3) continue;
    d += d ? `l${x - px} ${y - py}` : `M${x} ${y}`;
    [px, py] = [x, y];
  }
  layer[kind] += kind === 'park' || kind === 'venue' ? `${d}z` : d;
}

const road = (d, w) => `<path d="${d}" stroke-width="${w}"/>`;
fs.writeFileSync('public/map.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`
  + `<path fill="#d9dad3" d="${layer.park}"/><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">`
  + road(layer.small, 3) + road(layer.middle, 7) + road(layer.big, 12)
  // The building is the pin: a white edge keeps it apart from the streets
  + `</g><g fill="#f04e00" stroke-linejoin="round"><path stroke="#fff" stroke-width="13" d="${layer.venue}"/>`
  + `<path stroke="#f04e00" stroke-width="5" d="${layer.venue}"/></g></svg>`);

console.log(`public/map.svg: ${W}x${H}, ${fs.statSync('public/map.svg').size} bytes`);
console.log('Pin positions for place.pins in lib/text.ts (x, y in percent):');
for (const [name, [lat, lon]] of Object.entries(PLACES)) {
  const [x, y] = point({ lat, lon });
  console.log(`  ${name}: ${((x / W) * 100).toFixed(1)}, ${((y / H) * 100).toFixed(1)}`);
}
