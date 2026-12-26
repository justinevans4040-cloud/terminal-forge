import { useMemo } from 'react';
import { LESSONS, TRACKS, lessonsForTrack } from '../data/curriculum.js';
import { MODE_COPY } from '../data/modeCopy.js';
import ToolPageHeader from '../components/ToolPageHeader.jsx';

export default function RecoveryMode({ lang, completed, checks, checkMisses, onOpenLesson }) {
  const C = MODE_COPY.recovery;

  const missed = useMemo(() => {
    const out = [];
    checkMisses.forEach((lessonId) => {
      const lesson = LESSONS.find((l) => l.id === lessonId);
      if (lesson && !checks.has(lessonId)) out.push(lesson);
    });
    return out;
  }, [checkMisses, checks]);

  const unfinished = useMemo(
    () => LESSONS.filter((l) => !completed.has(l.id)).slice(0, 12),
    [completed],
  );

  const weakCommands = useMemo(() => {
    return missed
      .map((l) => ({
        lesson: l,
        cmd: (l.example || '').split(/\s+/)[0],
      }))
      .filter((x) => x.cmd);
  }, [missed]);

  const empty = missed.length === 0 && unfinished.length === 0;

  const doneCount = completed.size;
  const totalLessons = LESSONS.length;
  const checkCount = checks.size;

  return (
    <div className="mode-page mode-page--viewport operator-dashboard">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      <section className="ff-plate reg-marks operator-dashboard__stats" aria-label={lang === 'en' ? 'Progress summary' : 'Resumen de progreso'}>
        <p className="dim-line">
          <span>{lang === 'en' ? 'Lessons complete' : 'Lecciones completas'}</span>
          <strong>
            {doneCount}/{totalLessons}
          </strong>
        </p>
        <p className="dim-line">
          <span>{lang === 'en' ? 'Checks passed' : 'Comprobaciones'}</span>
          <strong>{checkCount}</strong>
        </p>
        <p className="dim-line">
          <span>{lang === 'en' ? 'Missed checks' : 'Fallos de repaso'}</span>
          <strong>{missed.length}</strong>
        </p>
      </section>
      {empty ? (
        <section className="ff-plate reg-marks mode-panel">
          <p>{C.clear[lang]}</p>
        </section>
      ) : (
        <>
          {missed.length > 0 && (
            <section className="ff-plate reg-marks mode-panel">
              <h3>{C.missed[lang]}</h3>
              <ul className="recovery-list">
                {missed.map((l) => (
                  <li key={l.id}>
                    <span>
                      {TRACKS.find((t) => t.id === l.track)?.title[lang]} — {l.title[lang]}
                    </span>
                    <button type="button" className="btn" onClick={() => onOpenLesson(l.id, l.track)}>
                      {C.open[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {weakCommands.length > 0 && (
            <section className="ff-plate reg-marks mode-panel">
              <h3>{C.weak[lang]}</h3>
              <ul className="recovery-list">
                {weakCommands.map(({ lesson, cmd }) => (
                  <li key={lesson.id}>
                    <code>{cmd}</code>
                    <button type="button" className="btn" onClick={() => onOpenLesson(lesson.id, lesson.track)}>
                      {C.open[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {unfinished.length > 0 && (
            <section className="ff-plate reg-marks mode-panel">
              <h3>{lang === 'en' ? 'Resume lessons' : 'Retomar lecciones'}</h3>
              <ul className="recovery-list">
                {unfinished.slice(0, 6).map((l) => (
                  <li key={l.id}>
                    <span>{l.title[lang]}</span>
                    <button type="button" className="btn" onClick={() => onOpenLesson(l.id, l.track)}>
                      {C.open[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}