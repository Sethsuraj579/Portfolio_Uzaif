import { useEffect, useState } from 'react';

interface CutoutResult {
  src: string;
  isCutout: boolean;
  ready: boolean;
}

/**
 * Removes a solid black studio backdrop connected to the outer image borders
 * using a fast BFS flood fill and 1px edge feathering so the foreground subject
 * remains opaque while marquee typography can pass cleanly behind them.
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

      const bgMask = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isBlackBg = (pixelIndex: number): boolean => {
        const offset = pixelIndex * 4;
        return data[offset] <= 10 && data[offset + 1] <= 10 && data[offset + 2] <= 10;
      };

      const seed = (x: number, y: number) => {
        const idx = y * width + x;
        if (bgMask[idx] === 0 && isBlackBg(idx)) {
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
          if (bgMask[left] === 0 && isBlackBg(left)) {
            bgMask[left] = 1;
            queue[tail++] = left;
          }
        }
        if (x < width - 1) {
          const right = idx + 1;
          if (bgMask[right] === 0 && isBlackBg(right)) {
            bgMask[right] = 1;
            queue[tail++] = right;
          }
        }
        if (y > 0) {
          const up = idx - width;
          if (bgMask[up] === 0 && isBlackBg(up)) {
            bgMask[up] = 1;
            queue[tail++] = up;
          }
        }
        if (y < height - 1) {
          const down = idx + width;
          if (bgMask[down] === 0 && isBlackBg(down)) {
            bgMask[down] = 1;
            queue[tail++] = down;
          }
        }
      }

      // Apply transparency and 1px soft edge feathering on border pixels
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
            const maxChan = Math.max(data[offset], data[offset + 1], data[offset + 2]);
            if (maxChan < 36) {
              const alpha = Math.max(0, Math.min(255, Math.round(((maxChan - 8) / 28) * 255)));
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
