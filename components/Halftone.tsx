'use client';
import { useEffect, useRef } from 'react';
/** Halftone dot field: large dots top-left shrinking toward the lower right, fading to black. */
export default function Halftone({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext('2d')!;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth, h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.scale(dpr, dpr); ctx.clearRect(0, 0, w, h);
      const step = w < 700 ? 30 : 44;
      for (let y = step / 2, r = 0; y < h + step; y += step, r++) {
        for (let x = (r % 2 ? step / 2 : 0); x < w + step; x += step) {
          const fx = x / w, fy = y / h;
          const edge = Math.min(fx, 1 - fx);
          const size = Math.max(0, (1 - fx * 0.9) * (1 - fy * 0.85)) * 0.5 + Math.max(0, 0.3 - edge) * 0.8;
          const rad = Math.min(step * 0.46, size * step * 0.9);
          if (rad < 0.8) continue;
          const a = Math.max(0.1, 1 - fy * 1.05) * 0.62;
          ctx.fillStyle = `rgba(${5 + 15 * (1 - fx)},${45 + 40 * (1 - fy)},${170 - 20 * fy},${a})`;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
        }
      }
    };
    draw(); window.addEventListener('resize', draw); return () => window.removeEventListener('resize', draw);
  }, []);
  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}
