import { useEffect, useState } from 'react';

export const BOOT_SESSION_KEY = 'terminal-forge-boot-v1';

export function bootSeenThisSession() {
  try {
    return sessionStorage.getItem(BOOT_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markBootSeen() {
  try {
    sessionStorage.setItem(BOOT_SESSION_KEY, '1');
  } catch {
    /* private mode */
  }
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

/** Pause canvas loops when tab hidden or element offscreen. */
export function useMotionActive(ref, enabled = true) {
  const [active, setActive] = useState(enabled);

  useEffect(() => {
    if (!enabled) {
      setActive(false);
      return undefined;
    }
  let visible = !document.hidden;

    const onVis = () => {
      visible = !document.hidden;
      setActive(visible);
    };
    document.addEventListener('visibilitychange', onVis);

    let io;
    const el = ref?.current;
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const onScreen = entries.some((e) => e.isIntersecting);
          setActive(visible && onScreen);
        },
        { threshold: 0.05 },
      );
      io.observe(el);
    } else {
      setActive(visible);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVis);
      io?.disconnect();
    };
  }, [enabled, ref]);

  return active;
}

export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine;
}