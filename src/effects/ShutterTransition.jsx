import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './motion.js';

export default function ShutterTransition({ viewKey, children, className = '' }) {
  const reduced = useReducedMotion();
  const [rendered, setRendered] = useState(children);
  const [phase, setPhase] = useState('open');
  const first = useRef(true);
  const prevKey = useRef(viewKey);

  useEffect(() => {
    setRendered(children);
  }, [children]);

  useEffect(() => {
    if (prevKey.current === viewKey) return;
    prevKey.current = viewKey;

    if (reduced) {
      setPhase('open');
      return;
    }
    if (first.current) {
      first.current = false;
      setPhase('open');
      return;
    }
    setPhase('closing');
    const t1 = setTimeout(() => setPhase('opening'), 180);
    const t2 = setTimeout(() => setPhase('open'), 380);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [viewKey, reduced]);

  return (
    <div className={`shutter-wrap ${className} shutter-${phase}`.trim()} data-view={viewKey}>
      <div className="shutter-panel shutter-top" aria-hidden="true" />
      <div className="shutter-panel shutter-bottom" aria-hidden="true" />
      <div className="shutter-content">{rendered}</div>
    </div>
  );
}