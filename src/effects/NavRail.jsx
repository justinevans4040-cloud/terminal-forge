import { useCallback, useEffect, useState } from 'react';

const COLLAPSE_KEY = 'terminal-forge-nav-collapsed';

export default function NavRail({ items, onSelect }) {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0');
    } catch {
      /* */
    }
    document.documentElement.style.setProperty(
      '--nav-rail-w',
      collapsed ? 'var(--nav-rail-w-collapsed)' : '212px',
    );
    const shell = document.querySelector('.titan-shell.with-nav-rail');
    shell?.classList.toggle('nav-rail-shell--collapsed', collapsed);
  }, [collapsed]);

  const onKeyDown = useCallback(
    (e, item) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(item);
      }
    },
    [onSelect],
  );

  if (!items?.length) return null;

  return (
    <nav
      className={`nav-rail${collapsed ? ' nav-rail--collapsed' : ''}`}
      aria-label="Forge navigation"
    >
      <div className="nav-rail__brand">
        <span className="nav-rail__brand-mark">FORGED HUD</span>
        <button
          type="button"
          className="nav-rail__collapse snap-focus"
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`nav-rail-item snap-focus${item.active ? ' active' : ''}${item.locked ? ' hazard-locked' : ''}`}
              onClick={() => onSelect(item)}
              onKeyDown={(e) => onKeyDown(e, item)}
              disabled={item.disabled}
              aria-label={item.fullLabel || item.label}
              title={item.fullLabel || item.label}
              aria-current={item.active ? 'page' : undefined}
            >
              <span className="nav-rail-item__code">{item.num}</span>
              <span className="nav-rail-item__label">{item.label}</span>
              {item.stat ? (
                <span className="nav-rail-item__badge">
                  <span className="nav-rail-item__stat">{item.stat}</span>
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}