import { useEffect, useState } from 'react';

export default function XpBurst({ show, amount }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) {
      setVisible(false);
      return undefined;
    }
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(t);
  }, [show, amount]);

  if (!visible) return null;

  return (
    <div className="xp-burst-wrap" role="status">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="xp-burst__spark" style={{ '--i': i }} aria-hidden="true" />
      ))}
      <span className="xp-burst flagship-pill flagship-pill--accent">+{amount} XP</span>
    </div>
  );
}