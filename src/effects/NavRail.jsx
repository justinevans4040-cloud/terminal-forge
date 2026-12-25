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
              className={`nav-rail-btn liquid-nav${item.active ? ' active' : ''}${item.locked ? ' hazard-locked' : ''}`}
              onClick={() => onSelect(item)}
              disabled={item.disabled}
            >
              <span className="nav-rail-num">
                <ScrambleText text={item.num} trigger="hover" />
              </span>
              <span className="nav-rail-label">
                <ScrambleText text={item.label} trigger="hover" />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}