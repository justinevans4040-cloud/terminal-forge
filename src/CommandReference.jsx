/**
 * Command Reference — searchable subset from taught lessons + catalog commands.
 */
import { useMemo, useState } from 'react';
import { LESSONS } from './data/curriculum.js';
import { TRACKS } from './data/tracksCatalog.js';
import { COMMAND_EXTRAS } from './data/commandExtras.js';
import ToolPageHeader from './components/ToolPageHeader.jsx';

function collectEntries(lang) {
  const byName = new Map();

  LESSONS.forEach((lesson) => {
    const name = (lesson.example || '').split(/\s+/)[0];
    if (!name || name.startsWith('"') || name.startsWith("'")) return;
    if (!byName.has(name)) {
      byName.set(name, {
        name,
        purpose: lesson.what?.[lang] || lesson.what?.en || '',
        example: lesson.example,
        track: lesson.track,
        platforms: lesson.platforms,
        lessonId: lesson.id,
      });
    }
  });

  TRACKS.forEach((track) => {
    (track.commands || []).forEach((cmd) => {
      if (!byName.has(cmd)) {
        const extra = COMMAND_EXTRAS[cmd];
        byName.set(cmd, {
          name: cmd,
          purpose: extra?.purpose?.[lang] || extra?.purpose?.en || '',
          example: extra?.example || cmd,
          track: extra?.track || track.id,
          platforms: null,
          lessonId: extra?.lessonId || null,
        });
      }
    });
  });

  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export default function CommandReference({ lang, X, onOpenLesson }) {
  const [q, setQ] = useState('');
  const entries = useMemo(() => collectEntries(lang), [lang]);
  const filtered = entries.filter((e) => {
    const hay = `${e.name} ${e.purpose} ${e.example}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });

  return (
    <div className="mode-page reference-page">
      <ToolPageHeader title={X.modeReference} subtitle={X.referenceSub} />
      <section className="grid reference-grid">
        <div className="panel reference-panel ff-plate reg-marks">
          <div className="panel-head dim-line">
            <span>{filtered.length}</span>
          </div>
          <input
            className="symbol-search reference-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={X.referenceSearch}
            placeholder={X.referenceSearch}
          />
          <div className="reference-list">
            {filtered.map((e) => (
              <article key={`${e.track}-${e.name}`} className="reference-card">
                <header>
                  <code>{e.name}</code>
                  <small>
                    {X.trackLabel} {e.track}
                  </small>
                </header>
                <p>{e.purpose}</p>
                <pre>{e.example}</pre>
                {e.lessonId && (
                  <button type="button" className="linkish" onClick={() => onOpenLesson(e.lessonId, e.track)}>
                    {X.referencePractice}
                  </button>
                )}
              </article>
            ))}
            {filtered.length === 0 && <p className="symbols-empty">{X.referenceEmpty}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
