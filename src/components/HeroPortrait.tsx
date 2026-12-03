"use client";

import { useEffect, useRef, useState } from "react";

function isNearWhite(r: number, g: number, b: number, threshold: number): boolean {
  return r >= threshold && g >= threshold && b >= threshold;
}

export function HeroPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = "/images/profile-cutout.jpeg";

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (w === 0 || h === 0) return;

      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // Edge-connected flood fill to remove only the outer white JPEG background
      // while preserving interior white details (such as the chest logo).
      const total = w * h;
      const visited = new Uint8Array(total);
      const removed = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const tryEnqueue = (x: number, y: number) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const idx = y * w + x;
        if (visited[idx] === 1) return;
        const p = idx * 4;
        const r = data[p] ?? 0;
        const g = data[p + 1] ?? 0;
        const b = data[p + 2] ?? 0;
        if (isNearWhite(r, g, b, 236)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        tryEnqueue(x, 0);
        tryEnqueue(x, h - 1);
      }
      for (let y = 1; y < h - 1; y++) {
        tryEnqueue(0, y);
        tryEnqueue(w - 1, y);
      }

      while (head < tail) {
        const idx = queue[head++] ?? 0;
        removed[idx] = 1;
        data[idx * 4 + 3] = 0;

        const x = idx % w;
        const y = (idx - x) / w;
        tryEnqueue(x - 1, y);
        tryEnqueue(x + 1, y);
        tryEnqueue(x, y - 1);
        tryEnqueue(x, y + 1);
      }

      // Soften 1px fringe bordering the removed background
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (removed[idx] === 1) continue;
          const touchesBg =
            removed[idx - 1] === 1 ||
            removed[idx + 1] === 1 ||
            removed[idx - w] === 1 ||
            removed[idx + w] === 1;
          if (!touchesBg) continue;

          const p = idx * 4;
          const r = data[p] ?? 0;
          const g = data[p + 1] ?? 0;
          const b = data[p + 2] ?? 0;
          if (isNearWhite(r, g, b, 200)) {
            const lum = (r + g + b) / 3;
            const alphaScale = Math.max(0, Math.min(1, (245 - lum) / 45));
            data[p + 3] = Math.round((data[p + 3] ?? 255) * alphaScale);
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setReady(true);
    };

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="hero-portrait" data-ready={ready ? "true" : "false"}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Vyron Mino"
        className="hero-portrait-canvas"
      />
    </div>
  );
}
