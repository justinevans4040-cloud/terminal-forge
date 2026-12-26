import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './motion.js';

export default function ShutterTransition({ viewKey, children, className = '' }) {
  const reduced = useReducedMotion();
  const flagship = className.includes('flagship-stage');
  const [phase, setPhase] = useState('open');
  const first = useRef(true);
  const prevKey = useRef(viewKey);
  const [slideKey, setSlideKey] = useState(0);

  useEffect(() => {
    if (prevKey.current === viewKey) return;
    prevKey.current = viewKey;

    if (flagship) {
      if (!reduced) setSlideKey((k) => k + 1);
      return undefined;
    }

    if (reduced) {
      setPhase('open');
      return undefined;
    }
    if (first.current) {
      first.current = false;
      setPhase('open');
      return undefined;
    }
    setPhase('closing');
    const t1 = setTimeout(() => setPhase('opening'), 180);
    const t2 = setTimeout(() => setPhase('open'), 380);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [viewKey, reduced, flagship]);

  if (flagship) {
    return (
      <div
        key={slideKey}
        className={`flagship-view-stage ${className}${reduced ? '' : ' flagship-page-enter flagship-route-enter'}`.trim()}
        data-view={viewKey}
      >
        {children}
      </div>
    );
  }

  return (
    <div className={`shutter-wrap ${className} shutter-${phase}`.trim()} data-view={viewKey}>
      <div className="shutter-panel shutter-top" aria-hidden="true" />
      <div className="shutter-panel shutter-bottom" aria-hidden="true" />
      <div className="shutter-content">{children}</div>
    </div>
  );
}