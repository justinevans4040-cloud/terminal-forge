import { useEffect, useRef } from 'react';
import { useMotionActive, useReducedMotion } from './motion.js';

const TF_ASCII = `
 ████████╗███████╗
 ███████████████╗
 ███████╔╝╚════██║
 ╚════██║     ██╔╝
      ██║    ██╔╝
      ╚═╝    ╚═╝`.trim();

/** Machined TF mark — animated scan reveal, static when reduced motion. */
export default function AsciiRender({ className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const active = useMotionActive(ref, !reduced);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = ref.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    let raf = 0;
    const lines = TF_ASCII.split('\n');

    const draw = (t) => {
      if (!active) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const lh = Math.min(14, Math.floor(h / (lines.length + 1)));
      const font = `${lh}px "Cascadia Mono", Consolas, monospace`;
      ctx.font = font;
      ctx.fillStyle = 'rgba(232, 134, 58, 0.92)';
      ctx.shadowColor = 'rgba(232, 134, 58, 0.45)';
      ctx.shadowBlur = 8;
      const progress = reduced ? 1 : (t % 2200) / 2200;
      const reveal = Math.floor(progress * lines.length);
      lines.forEach((line, i) => {
        if (i > reveal) return;
        ctx.fillText(line, 12, 20 + i * (lh + 2));
      });
      if (!reduced) {
        const y = 18 + reveal * (lh + 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fillRect(8, y, w - 16, 2);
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
    <div ref={ref} className={`ascii-render ${className}`.trim()}>
      <canvas ref={canvasRef} className="ascii-render-canvas" />
      {reduced ? <pre className="ascii-render-fallback" aria-hidden="true">{TF_ASCII}</pre> : null}
    </div>
  );
}