const GLYPHS = {
  foundations: (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="tier-emblem__svg">
      <rect x="8" y="40" width="48" height="8" fill="currentColor" opacity="0.35" />
      <rect x="16" y="28" width="32" height="8" fill="currentColor" opacity="0.55" />
      <rect x="24" y="16" width="16" height="8" fill="currentColor" />
    </svg>
  ),
  operator: (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="tier-emblem__svg">
      <path d="M12 20h40v8H12zm0 16h28v8H12zm0 16h36v8H12z" fill="currentColor" />
      <circle cx="50" cy="44" r="8" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="tier-emblem__svg">
      <path d="M32 8l22 12v24L32 56 10 44V20z" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M32 22v20M22 32h20" stroke="currentColor" strokeWidth="4" />
    </svg>
  ),
  elite: (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="tier-emblem__svg">
      <path
        d="M32 6l8 18h20l-16 12 6 20-18-12L14 56l6-20L4 24h20z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  ),
};

export default function TierEmblem({ tierId }) {
  return <span className="tier-emblem">{GLYPHS[tierId] || GLYPHS.foundations}</span>;
}