import { useReducedMotion } from './motion.js';

/** CRT phosphor treatment for lesson + gym terminals. */
export default function PhosphorTrace({ children, className = '' }) {
  const reduced = useReducedMotion();
  return (
    <div className={`phosphor-trace ${reduced ? 'phosphor-static' : ''} ${className}`.trim()}>
      <div className="phosphor-glow" aria-hidden="true" />
      {children}
    </div>
  );
}