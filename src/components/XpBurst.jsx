import { useEffect, useState } from 'react';

export default function XpBurst({ show, amount }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) {
      setVisible(false);
      return undefined;
    }
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(t);
  }, [show, amount]);

  if (!visible) return null;

  return (
    <span className="xp-burst flagship-pill flagship-pill--accent" role="status">
      +{amount} XP
    </span>
  );
}