import { useEffect, useState } from 'react';

/** Particles + flying +XP on knowledge check pass (presentation only). */
export default function CheckPassFx({ trigger, amount, className = '' }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!trigger) return undefined;
    setOn(true);
    const t = setTimeout(() => setOn(false), 1400);
    return () => clearTimeout(t);
  }, [trigger, amount]);

  if (!on) return null;

  const sparks = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className={`check-pass-fx ${className}`.trim()} role="status" aria-live="polite">
      {sparks.map((i) => (
        <span key={i} className="check-pass-fx__spark" style={{ '--i': i }} aria-hidden="true" />
      ))}
      <span className="check-pass-fx__xp flagship-pill flagship-pill--accent">+{amount} XP</span>
    </div>
  );
}