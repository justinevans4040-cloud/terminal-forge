import { useEffect } from 'react';

export default function RubberStamp({ show, text, onDone }) {
  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(() => onDone?.(), 1600);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!show) return null;

  return (
    <div className="rubber-stamp-overlay" aria-hidden="true">
      <div className="rubber-stamp">{text}</div>
    </div>
  );
}