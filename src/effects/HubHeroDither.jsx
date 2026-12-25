import { useEffect, useRef } from 'react';
import { useMotionActive, useReducedMotion } from './motion.js';

/** Halftone / dither hero field for hub only (ONE hero effect on hub). */
export default function HubHeroDither() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const smoke = typeof window !== 'undefined' && window.__TF_SMOKE__;
  const active = useMotionActive(wrapRef, !reduced && !smoke);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const draw = (t) => {
      if (!active) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cell = 5;
      const drift = reduced ? 0 : (t * 0.02) % cell;
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const n =
            Math.sin((x + drift) * 0.04) * Math.cos((y - drift) * 0.05) +
            Math.sin((x + y + t * 0.03) * 0.02);
          if (n > 0.15) {
            const alpha = reduced ? 0.12 : 0.08 + n * 0.12;
            ctx.fillStyle = `rgba(232, 134, 58, ${alpha})`;
            ctx.fillRect(x, y, 2, 2);
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active, reduced]);

  return (
    <div ref={wrapRef} className="hub-hero-dither" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}