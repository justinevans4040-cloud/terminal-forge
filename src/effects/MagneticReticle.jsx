import { useEffect, useState } from 'react';
import { useFinePointer, useReducedMotion } from './motion.js';

const BLOCK_SELECTOR =
  '.ff-plate, .hub-card, .hub-tool, .hub-disciplines, .terminal, .termbody, .mission-body, pre, input, textarea, select, .onboard-card, .mode-panel, .challenge-active, .ticket-toast, .lesson-learn, .lesson-apply, .tabs, .choices, .term-bubble, .boot-sequence, button, a, label';

function pointerOverContent(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el) return false;
  if (el.closest('.magnetic-reticle')) return false;
  if (el.closest(BLOCK_SELECTOR)) return true;
  if (el.closest('.hub-hero-dither canvas')) return false;
  return false;
}

export default function MagneticReticle() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);
  const [dim, setDim] = useState(false);

  useEffect(() => {
    if (!fine || reduced) return undefined;
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setOn(true);
      setDim(pointerOverContent(e.clientX, e.clientY));
    };
    const leave = () => setOn(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, [fine, reduced]);

  if (!fine || reduced || !on) return null;

  return (
    <div
      className={`magnetic-reticle${dim ? ' magnetic-reticle-dim' : ''}`}
      aria-hidden="true"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      <span className="reticle-ring" />
      <span className="reticle-readout">
        X{Math.round(pos.x)} Y{Math.round(pos.y)}
      </span>
    </div>
  );
}