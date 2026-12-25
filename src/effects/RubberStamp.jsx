import { useEffect } from 'react';

export default function RubberStamp({ show, text, variant = 'mission', embedded = false, onDone }) {
  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(() => onDone?.(), 1600);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!show) return null;

  return (
    <div
      className={`rubber-stamp-overlay rubber-stamp-overlay--${variant}${embedded ? ' rubber-stamp-embedded' : ''}`}
      aria-hidden="true"
    >
      <div className={`rubber-stamp rubber-stamp--${variant}`}>{text}</div>
    </div>
  );
}