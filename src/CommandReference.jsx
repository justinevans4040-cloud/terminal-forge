/**
 * Command Reference — searchable catalog from lesson.reference[], lessons, and COMMAND_EXTRAS.
 */
import { useMemo, useState } from 'react';
import { LESSONS } from './data/curriculum.js';
import { TRACKS } from './data/tracksCatalog.js';
import { COMMAND_EXTRAS } from './data/commandExtras.js';
import ToolPageHeader from './components/ToolPageHeader.jsx';

function normalizeRef(entry, lesson, lang) {
  const purpose =
    entry.purpose?.[lang] ||
    entry.purpose?.en ||
    lesson.what?.[lang] ||
    lesson.what?.en ||
    '';
  return {
    name: entry.name,
    purpose,
    example: entry.example || entry.name,
    syntax: entry.syntax?.[lang] || entry.syntax?.en || '',
    flags: entry.flags?.[lang] || entry.flags?.en || '',
    track: entry.track ?? lesson.track,
    platforms: lesson.platforms,
    lessonId: entry.lessonId ?? lesson.id,
  };
}

function collectEntries(lang) {
  const byName = new Map();

  LESSONS.forEach((lesson) => {
    if (!lesson) return;
    const refs = lesson.reference?.length
      ? lesson.reference
      : [
          {
            name: (lesson.example || '').split(/\s+/)[0]?.replace(/^["']|["']$/g, ''),
            example: lesson.example,
            purpose: lesson.what,
          },
        ];
    for (const raw of refs) {
      if (!raw?.name) continue;
      const entry = normalizeRef(raw, lesson, lang);
      if (!byName.has(entry.name)) byName.set(entry.name, entry);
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
          syntax: extra?.syntax?.[lang] || extra?.syntax?.en || '',
          flags: extra?.flags?.[lang] || extra?.flags?.en || '',
          track: extra?.track || track.id,
          platforms: null,
          lessonId: extra?.lessonId || null,
        });
      }
    });
  });

  Object.entries(COMMAND_EXTRAS).forEach(([cmd, extra]) => {
    if (!byName.has(cmd)) {
      byName.set(cmd, {
        name: cmd,
        purpose: extra.purpose?.[lang] || extra.purpose?.en || '',
        example: extra.example || cmd,
        syntax: extra.syntax?.[lang] || extra.syntax?.en || '',
        flags: extra.flags?.[lang] || extra.flags?.en || '',
        track: extra.track,
        platforms: null,
        lessonId: extra.lessonId || null,
      });
    }
  });

  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export default function CommandReference({ lang, X, onOpenLesson }) {
  const [q, setQ] = useState('');
  const entries = useMemo(() => collectEntries(lang), [lang]);
  const filtered = entries.filter((e) => {
    const hay = `${e.name} ${e.purpose} ${e.example} ${e.syntax} ${e.flags}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });

  return (
    <div className="mode-page mode-page--viewport reference-page">
      <ToolPageHeader title={X.modeReference} subtitle={X.referenceSub} />
      <section className="ff-plate reg-marks reference-deck-hero">
        <p className="dim-line">
          <span>{lang === 'en' ? 'Indexed commands' : 'Comandos indexados'}</span>
          <strong>{filtered.length}</strong>
        </p>
        <input
          className="symbol-search reference-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={X.referenceSearch}
          placeholder={X.referenceSearch}
        />
      </section>
      <section className="grid reference-grid">
        <div className="panel reference-panel ff-plate reg-marks">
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
                {e.syntax ? (
                  <p className="reference-meta">
                    <strong>{lang === 'en' ? 'Syntax' : 'Sintaxis'}:</strong> {e.syntax}
                  </p>
                ) : null}
                {e.flags ? (
                  <p className="reference-meta">
                    <strong>{lang === 'en' ? 'Flags' : 'Flags'}:</strong> {e.flags}
                  </p>
                ) : null}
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