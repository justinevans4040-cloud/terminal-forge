import { useEffect, useRef } from 'react';
import { useMotionActive, useReducedMotion } from './motion.js';

/** Toolpath sparks — single hero accent (still frame when reduced motion). */
export default function ToolpathSparks() {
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
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const drift = reduced ? 0 : t * 0.0012;
      ctx.strokeStyle = 'rgba(232, 134, 58, 0.22)';
      ctx.lineWidth = 1;
      for (let p = 0; p < 3; p += 1) {
        ctx.beginPath();
        const y0 = h * (0.25 + p * 0.22);
        for (let x = 0; x <= w; x += 6) {
          const y = y0 + Math.sin((x + drift * 120 + p * 40) * 0.02) * (8 + p * 3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const sparkCount = reduced ? 18 : 28;
      for (let i = 0; i < sparkCount; i += 1) {
        const phase = i * 1.7 + drift * (reduced ? 0 : 60);
        const x = ((phase * 37) % w) + w * 0.05;
        const lane = i % 3;
        const y =
          h * (0.25 + lane * 0.22) +
          Math.sin((x + phase * 8) * 0.02) * (8 + lane * 3);
        const alpha = reduced ? 0.35 + (i % 5) * 0.06 : 0.25 + (Math.sin(phase) + 1) * 0.25;
        ctx.fillStyle = `rgba(255, 155, 74, ${alpha})`;
        ctx.fillRect(x, y, 2, 2);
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
    <div ref={wrapRef} className="toolpath-sparks" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}