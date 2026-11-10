import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SYMBOLS,
  SYMBOL_CATEGORIES,
  LEVEL_LABELS,
  searchSymbols,
  symbolsByCategory,
} from './data/symbols.js';

/**
 * First-class Symbol Index — plain-language marks for beginners → confident.
 */
export default function SymbolIndex({ lang, X, focusId = null }) {
  const [category, setCategory] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(SYMBOLS[0]?.id || null);
  const listRef = useRef(null);
  const rowRefs = useRef(new Map());

  useEffect(() => {
    if (!focusId) return;
    if (SYMBOLS.some((s) => s.id === focusId)) {
      setOpenId(focusId);
      setCategory('all');
      setLevelFilter('all');
      setQuery('');
    }
  }, [focusId]);

  const filtered = useMemo(() => {
    let list = query.trim() ? searchSymbols(query, lang) : symbolsByCategory(category);
    if (levelFilter !== 'all') {
      list = list.filter((s) => s.level === levelFilter);
    }
    return list;
  }, [category, levelFilter, query, lang]);

  // Never fall back to a different card when filters hide the selection —
  // early learners must always see the card they opened (or from a term jump).
  const active = useMemo(() => {
    if (openId) {
      const selected = SYMBOLS.find((s) => s.id === openId);
      if (selected) return selected;
    }
    return filtered[0] || null;
  }, [openId, filtered]);

  useEffect(() => {
    if (!filtered.length) return;
    if (openId && filtered.some((s) => s.id === openId)) return;
    // Selection still valid globally; keep it. Only auto-pick first when nothing selected.
    if (!openId) setOpenId(filtered[0].id);
  }, [filtered, openId]);

  useEffect(() => {
    if (!openId) return;
    const row = rowRefs.current.get(openId);
    if (row) {
      row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [openId, filtered]);

  return (
    <section className="grid symbols-grid">
      <div className="panel">
        <div className="panel-head">
          <h3>{X.symbolsTitle}</h3>
          <span>
            {SYMBOLS.length} {X.symbolsCount}
          </span>
        </div>
        <div className="symbols-side">
          <input
            className="symbol-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={X.symbolsSearch}
            aria-label={X.symbolsSearch}
          />

          <div className="symbol-filters">
            <button
              type="button"
              className={`chip${levelFilter === 'all' ? ' active' : ''}`}
              onClick={() => setLevelFilter('all')}
            >
              {lang === 'en' ? 'All levels' : 'Todos los niveles'}
            </button>
            {(['start', 'growing', 'confident']).map((lv) => (
              <button
                key={lv}
                type="button"
                className={`chip${levelFilter === lv ? ' active' : ''}`}
                onClick={() => setLevelFilter(lv)}
              >
                {LEVEL_LABELS[lv][lang]}
              </button>
            ))}
          </div>

          <div className="symbol-cats">
            {SYMBOL_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`cat-btn${category === c.id && !query.trim() ? ' active' : ''}`}
                onClick={() => {
                  setCategory(c.id);
                  setQuery('');
                }}
              >
                {c.title[lang]}
              </button>
            ))}
          </div>

          <div className="symbol-list" ref={listRef}>
            {filtered.length === 0 && <p className="symbols-empty">{X.symbolsEmpty}</p>}
            {filtered.map((s) => (
              <button
                key={s.id}
                type="button"
                ref={(el) => {
                  if (el) rowRefs.current.set(s.id, el);
                  else rowRefs.current.delete(s.id);
                }}
                className={`symbol-row${active?.id === s.id ? ' active' : ''}`}
                onClick={() => setOpenId(s.id)}
              >
                <code className="symbol-glyph">{s.symbol}</code>
                <span>
                  <b>{s.name[lang]}</b>
                  <small>{LEVEL_LABELS[s.level][lang]}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="panel lesson-panel">
        <div className="panel-head">
          <h3>{active ? active.name[lang] : X.symbolsTitle}</h3>
          {active && (
            <span className={`level-pill level-${active.level}`}>
              {LEVEL_LABELS[active.level][lang]}
            </span>
          )}
        </div>
        <div className="lesson-wrap">
          {!active && <p className="symbols-empty">{X.symbolsEmpty}</p>}
          {active && (
            <article className="lesson symbol-detail">
              <div className="symbol-hero">
                <code className="symbol-big">{active.symbol}</code>
                <div>
                  <span className="eyebrow">{X.modeSymbols}</span>
                  <h3>{active.name[lang]}</h3>
                  <p className="subtitle">{active.plain[lang]}</p>
                </div>
              </div>

              <section className="card">
                <h4>{X.symbolsWhy}</h4>
                <p>{active.why[lang]}</p>
              </section>

              <section className="card">
                <h4>{X.symbolsExample}</h4>
                <pre className="code">{active.example[lang]}</pre>
              </section>

              {active.watchOut && (
                <section className="card watch-card">
                  <h4>{X.symbolsWatch}</h4>
                  <p>{active.watchOut[lang]}</p>
                </section>
              )}

              {(active.windows || active.linux) && (
                <section className="card">
                  <h4>{X.platforms}</h4>
                  <ul className="platform-list">
                    {active.windows && (
                      <li>
                        <strong>{X.windows}:</strong> {active.windows[lang]}
                      </li>
                    )}
                    {active.linux && (
                      <li>
                        <strong>{X.linux} / Termux:</strong> {active.linux[lang]}
                      </li>
                    )}
                  </ul>
                </section>
              )}

              {active.alsoCalled && (
                <section className="card later-card">
                  <h4>{X.symbolsAlso}</h4>
                  <p>{active.alsoCalled[lang]}</p>
                </section>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
