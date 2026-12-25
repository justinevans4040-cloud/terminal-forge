import { useEffect, useId, useState } from 'react';
import { useReducedMotion } from './motion.js';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$+-./<>';

export default function ScrambleText({ text, as: Tag = 'span', className = '', trigger = 'hover', active = false }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const id = useId();

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  function runScramble() {
    if (reduced) {
      setDisplay(text);
      return;
    }
    const goal = String(text);
    const start = performance.now();
    const duration = 420;
    let frame = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const settled = Math.floor(p * goal.length);
      let out = '';
      for (let i = 0; i < goal.length; i += 1) {
        if (i < settled) out += goal[i];
        else out += CHARSET[Math.floor(Math.random() * CHARSET.length)];
      }
      setDisplay(out);
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(goal);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }

  const handlers =
    trigger === 'hover'
      ? { onMouseEnter: runScramble, onFocus: runScramble }
      : {};

  useEffect(() => {
    if (trigger === 'always' || active) runScramble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, text, trigger, reduced]);

  return (
    <Tag className={`scramble-text ${className}`.trim()} data-scramble={id} {...handlers}>
      {display}
    </Tag>
  );
}