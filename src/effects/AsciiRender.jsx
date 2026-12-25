import { useEffect, useRef } from 'react';
import { useMotionActive, useReducedMotion } from './motion.js';

/** Density-ordered ramp (sourcebook-style ASCII render). */
const RAMP = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhxayv*#MW&8%B@$';

const REVEAL_MS = 1400;

function drawMaskTF(ctx, w, h) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  const size = Math.floor(Math.min(w, h) * 0.62);
  ctx.font = `900 ${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TF', w / 2, h / 2 + size * 0.04);
}

function sampleAsciiFromMask(maskCtx, w, h, cols, rows) {
  const { data } = maskCtx.getImageData(0, 0, w, h);
  const lines = [];
  const cellW = w / cols;
  const cellH = h / rows;
  for (let row = 0; row < rows; row += 1) {
    let line = '';
    for (let col = 0; col < cols; col += 1) {
      const sx = Math.min(w - 1, Math.floor((col + 0.5) * cellW));
      const sy = Math.min(h - 1, Math.floor((row + 0.5) * cellH));
      const i = (sy * w + sx) * 4;
      const lum = data[i];
      const t = lum / 255;
      const idx = Math.min(RAMP.length - 1, Math.floor(t * (RAMP.length - 1)));
      line += RAMP[idx];
    }
    lines.push(line);
  }
  return lines;
}

/** Machined TF mark — ASCII ramp from vector mask; reveal once then hold. */
export default function AsciiRender({ className = '' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const active = useMotionActive(wrapRef, !reduced);
  const linesRef = useRef([]);
  const startRef = useRef(performance.now());

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d', { willReadFrequently: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const layout = () => {
      const { width, height } = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(width));
      const h = Math.max(1, Math.floor(height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.width = Math.max(64, Math.floor(w * 0.5));
      mask.height = Math.max(64, Math.floor(h * 0.85));
      drawMaskTF(mctx, mask.width, mask.height);
      const cols = Math.max(28, Math.floor(w / 7));
      const rows = Math.max(10, Math.floor(h / 9));
      linesRef.current = sampleAsciiFromMask(mctx, mask.width, mask.height, cols, rows);
      startRef.current = performance.now();
      return { w, h };
    };

    let geom = layout();
    const ro = new ResizeObserver(() => {
      geom = layout();
    });
    ro.observe(wrap);

    let raf = 0;

    const draw = (now) => {
      if (!active && !reduced) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const { w, h } = geom;
      const lines = linesRef.current;
      const rowCount = lines.length || 1;
      ctx.clearRect(0, 0, w, h);
      const lh = Math.max(8, Math.floor(h / (rowCount + 1)));
      const font = `${lh}px "Cascadia Mono", Consolas, monospace`;
      ctx.font = font;
      ctx.textBaseline = 'top';
      const elapsed = now - startRef.current;
      const reveal = reduced
        ? rowCount
        : Math.min(rowCount, Math.ceil((Math.min(elapsed, REVEAL_MS) / REVEAL_MS) * rowCount));
      lines.forEach((line, i) => {
        if (i >= reveal) return;
        for (let c = 0; c < line.length; c += 1) {
          const ch = line[c];
          if (ch === ' ') continue;
          const lum = RAMP.indexOf(ch) / (RAMP.length - 1);
          const alpha = 0.35 + lum * 0.65;
          ctx.fillStyle = `rgba(232, 134, 58, ${alpha})`;
          if (lum > 0.55) {
            ctx.shadowColor = 'rgba(255, 155, 74, 0.35)';
            ctx.shadowBlur = 6;
          } else {
            ctx.shadowBlur = 0;
          }
          ctx.fillText(ch, 8 + c * (lh * 0.58), 6 + i * (lh + 1));
        }
      });
      ctx.shadowBlur = 0;
      if (!reduced && reveal < rowCount) {
        const scanY = 6 + reveal * (lh + 1);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(4, scanY, w - 8, 2);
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
    <div ref={wrapRef} className={`ascii-render ${className}`.trim()}>
      <canvas ref={canvasRef} className="ascii-render-canvas" aria-hidden="true" />
      <span className="sr-only">TF</span>
    </div>
  );
}