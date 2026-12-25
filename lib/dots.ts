export const FONT = '"Geologica Variable", sans-serif';

// Mətni cols × rows nöqtəlik şəbəkəyə çevirir: hər nöqtə üçün 0..1 doluluq
export function raster(cols: number, rows: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  cv.width = cols; cv.height = rows;
  const c = cv.getContext('2d', { willReadFrequently: true })!;
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  draw(c);
  const px = c.getImageData(0, 0, cols, rows).data, out = new Float32Array(cols * rows);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] / 255;
  return out;
}
