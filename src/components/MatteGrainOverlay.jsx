import { useMemo } from 'react';

let cachedGrainDataUrl = null;

/**
 * Generates the exact 256×256 deterministic monochrome matte grain tile
 * from Cutting Mat Studio (`renderer.js`) so the portfolio carries
 * the same tactile archival paper texture at 80% intensity.
 */
function getMatteGrainDataUrl() {
  if (cachedGrainDataUrl) return cachedGrainDataUrl;
  if (typeof document === 'undefined') return '';

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(size, size);
  const data = img.data;
  let seed = 133742;

  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = (seed >>> 24) & 255;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }

  ctx.putImageData(img, 0, 0);
  cachedGrainDataUrl = canvas.toDataURL('image/png');
  return cachedGrainDataUrl;
}

export default function MatteGrainOverlay() {
  const bgImage = useMemo(() => {
    const url = getMatteGrainDataUrl();
    return url ? `url("${url}")` : undefined;
  }, []);

  if (!bgImage) return null;

  return (
    <div
      className="matte-grain-overlay no-print"
      style={{ backgroundImage: bgImage }}
      aria-hidden="true"
    />
  );
}
