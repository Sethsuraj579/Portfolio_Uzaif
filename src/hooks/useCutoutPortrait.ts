import { useEffect, useState } from 'react';

interface CutoutResult {
  src: string;
  isCutout: boolean;
  ready: boolean;
}

/**
 * Removes solid studio backdrops (either pure black or light neutral grey)
 * connected to the outer borders using a BFS flood fill and edge feathering
 * so the full foreground subject remains opaque while marquee text passes behind.
 */
export function useCutoutPortrait(sourceUrl: string): CutoutResult {
  const [result, setResult] = useState<CutoutResult>({
    src: sourceUrl,
    isCutout: false,
    ready: false,
  });

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      if (cancelled) return;

      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (!width || !height) {
        setResult({ src: sourceUrl, isCutout: false, ready: true });
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        setResult({ src: sourceUrl, isCutout: false, ready: true });
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const total = width * height;

      // Sample top-left and top-right corners to detect dark vs light studio backdrop
      const tlR = data[0];
      const tlG = data[1];
      const tlB = data[2];
      const trOff = (width - 1) * 4;
      const trR = data[trOff];
      const trG = data[trOff + 1];
      const trB = data[trOff + 2];

      const cornerAvg = (tlR + tlG + tlB + trR + trG + trB) / 6;
      const isLightBackdrop = cornerAvg > 140;

      const isBackdropPixel = (pixelIndex: number): boolean => {
        const offset = pixelIndex * 4;
        const r = data[offset];
        const g = data[offset + 1];
        const b = data[offset + 2];

        if (isLightBackdrop) {
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          return minC >= 165 && maxC - minC <= 18;
        }
        return r <= 12 && g <= 12 && b <= 12;
      };

      const bgMask = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const seed = (x: number, y: number) => {
        const idx = y * width + x;
        if (bgMask[idx] === 0 && isBackdropPixel(idx)) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < width; x++) {
        seed(x, 0);
        seed(x, height - 1);
      }
      for (let y = 1; y < height - 1; y++) {
        seed(0, y);
        seed(width - 1, y);
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % width;
        const y = (idx - x) / width;

        if (x > 0) {
          const left = idx - 1;
          if (bgMask[left] === 0 && isBackdropPixel(left)) {
            bgMask[left] = 1;
            queue[tail++] = left;
          }
        }
        if (x < width - 1) {
          const right = idx + 1;
          if (bgMask[right] === 0 && isBackdropPixel(right)) {
            bgMask[right] = 1;
            queue[tail++] = right;
          }
        }
        if (y > 0) {
          const up = idx - width;
          if (bgMask[up] === 0 && isBackdropPixel(up)) {
            bgMask[up] = 1;
            queue[tail++] = up;
          }
        }
        if (y < height - 1) {
          const down = idx + width;
          if (bgMask[down] === 0 && isBackdropPixel(down)) {
            bgMask[down] = 1;
            queue[tail++] = down;
          }
        }
      }

      // Apply transparency and 1px soft edge feathering on contour pixels
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const idx = y * width + x;
          const offset = idx * 4;

          if (bgMask[idx] === 1) {
            data[offset + 3] = 0;
            continue;
          }

          const touchesBg =
            (x > 0 && bgMask[idx - 1] === 1) ||
            (x < width - 1 && bgMask[idx + 1] === 1) ||
            (y > 0 && bgMask[idx - width] === 1) ||
            (y < height - 1 && bgMask[idx + width] === 1);

          if (touchesBg) {
            const r = data[offset];
            const g = data[offset + 1];
            const b = data[offset + 2];
            const minChan = Math.min(r, g, b);
            const maxChan = Math.max(r, g, b);

            if (isLightBackdrop) {
              if (minChan > 100 && maxChan - minChan <= 22) {
                const alpha = Math.max(
                  0,
                  Math.min(255, Math.round(((172 - minChan) / 72) * 255)),
                );
                data[offset + 3] = alpha;
              }
            } else if (maxChan < 36) {
              const alpha = Math.max(
                0,
                Math.min(255, Math.round(((maxChan - 8) / 28) * 255)),
              );
              data[offset + 3] = alpha;
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      canvas.toBlob((blob) => {
        if (cancelled) return;
        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          setResult({ src: objectUrl, isCutout: true, ready: true });
        } else {
          setResult({ src: sourceUrl, isCutout: false, ready: true });
        }
      }, 'image/png');
    };

    img.onerror = () => {
      if (!cancelled) {
        setResult({ src: sourceUrl, isCutout: false, ready: true });
      }
    };

    img.src = sourceUrl;

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [sourceUrl]);

  return result;
}
