import { useCallback, useEffect, useState } from 'react';
import BrushedMetal from './BrushedMetal.jsx';
import AsciiRender from './AsciiRender.jsx';
import ScrambleText from './ScrambleText.jsx';
import { markBootSeen, useReducedMotion } from './motion.js';

const LOG_LINES = [
  'FORGEFRONT TITAN v4 — TERMINAL FORGE',
  'spindle sync ........................ OK',
  'graphite lattice bind ............... OK',
  'lesson graph load ................... OK',
  'operator gym sim .................... OK',
  'accent calibrate (#E8863A) .......... OK',
  'ready.',
];

const MAX_MS = 2500;

export default function BootSequence({ onComplete }) {
  const reduced = useReducedMotion();
  const [line, setLine] = useState(0);
  const [done, setDone] = useState(false);

  const finish = useCallback(() => {
    if (done) return;
    setDone(true);
    markBootSeen();
    onComplete?.();
  }, [done, onComplete]);

  useEffect(() => {
    if (reduced) {
      finish();
      return undefined;
    }
    const started = Date.now();
    const iv = setInterval(() => {
      setLine((n) => {
        if (n >= LOG_LINES.length - 1) return n;
        return n + 1;
      });
      if (Date.now() - started >= MAX_MS) finish();
    }, reduced ? 0 : 320);
    const hard = setTimeout(finish, MAX_MS);
    return () => {
      clearInterval(iv);
      clearTimeout(hard);
    };
  }, [finish, reduced]);

  useEffect(() => {
    const onKey = () => finish();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  if (done) {
    return null;
  }

  return (
    <div
      className="boot-sequence"
      role="dialog"
      aria-label="Terminal Forge boot"
      onClick={finish}
      onKeyDown={(e) => e.key === 'Enter' && finish()}
    >
      <BrushedMetal className="boot-metal-plate">
        <AsciiRender className="boot-ascii" />
      </BrushedMetal>
      <div className="boot-log ff-plate reg-marks">
        {LOG_LINES.slice(0, line + 1).map((row, i) => (
          <p key={row} className="boot-log-line">
            <ScrambleText text={row} trigger={i === line ? 'always' : 'hover'} active={i === line} />
          </p>
        ))}
      </div>
      <button type="button" className="btn boot-skip" onClick={finish}>
        Skip
      </button>
    </div>
  );
}