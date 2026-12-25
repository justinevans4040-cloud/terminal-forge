import ScrambleText from './ScrambleText.jsx';

export default function NavRail({ items, onSelect }) {
  if (!items?.length) return null;
  return (
    <nav className="nav-rail" aria-label="Forge navigation">
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`nav-rail-btn snap-focus liquid-nav${item.active ? ' active' : ''}${item.locked ? ' hazard-locked' : ''}`}
              onClick={() => onSelect(item)}
              disabled={item.disabled}
              aria-label={item.fullLabel || item.label}
              title={item.fullLabel || item.label}
            >
              <span className="nav-rail-num">
                <ScrambleText text={item.num} trigger="hover" />
              </span>
              <span className="nav-rail-label">{item.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}