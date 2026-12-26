import { useMemo } from 'react';
import { LESSONS } from '../data/curriculum.js';
import { isTrackUnlocked, unlockHint } from '../utils/trackUnlock.js';

export default function MissionBoardInsights({
  lang,
  TRACKS,
  completed,
  assessmentScores,
  placementDone,
  reviewDue,
  onStartReview,
  banditLevel,
  openTool,
  xpEarned,
  xpTotal,
  hubProgressPct,
}) {
  const recentClears = useMemo(() => {
    const out = [];
    for (let i = LESSONS.length - 1; i >= 0 && out.length < 4; i -= 1) {
      if (completed.has(LESSONS[i].id)) out.push(LESSONS[i]);
    }
    return out;
  }, [completed]);

  const nextUnlocks = useMemo(() => {
    return TRACKS.filter((t) => t.id > 1)
      .filter((t) => !isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone }))
      .slice(0, 3);
  }, [TRACKS, assessmentScores, placementDone]);

  return (
    <div className="mission-board__insights" aria-label={lang === 'en' ? 'Operator pulse' : 'Pulso del operador'}>
      <article className="mission-insight ff-plate">
        <p className="mission-insight__k">{lang === 'en' ? "Today's drill" : 'Práctica de hoy'}</p>
        {reviewDue > 0 ? (
          <>
            <p className="mission-insight__v">
              {reviewDue} {lang === 'en' ? 'reviews due' : 'repasos pendientes'}
            </p>
            <button type="button" className="btn primary snap-focus mission-insight__cta" onClick={onStartReview}>
              {lang === 'en' ? 'Run review' : 'Hacer repaso'}
            </button>
          </>
        ) : (
          <>
            <p className="mission-insight__v">
              {lang === 'en' ? 'Bandit ladder' : 'Escalera Bandit'} · L{banditLevel}
            </p>
            <button
              type="button"
              className="btn secondary snap-focus mission-insight__cta"
              onClick={() => openTool?.('challenges', 'hub')}
            >
              {lang === 'en' ? 'Open challenges' : 'Abrir desafíos'}
            </button>
          </>
        )}
      </article>

      <article className="mission-insight ff-plate">
        <p className="mission-insight__k">{lang === 'en' ? 'Recent clears' : 'Completados recientes'}</p>
        <ul className="mission-insight__list">
          {recentClears.length ? (
            recentClears.map((l) => (
              <li key={l.id}>{l.title[lang]}</li>
            ))
          ) : (
            <li>{lang === 'en' ? 'Finish your first lesson' : 'Completa tu primera lección'}</li>
          )}
        </ul>
      </article>

      <article className="mission-insight ff-plate">
        <p className="mission-insight__k">{lang === 'en' ? 'Next unlocks' : 'Siguientes desbloqueos'}</p>
        <ul className="mission-insight__list">
          {nextUnlocks.length ? (
            nextUnlocks.map((t) => (
              <li key={t.id}>
                <strong>T{t.id}</strong> {t.title[lang]}
                <span className="mission-insight__hint">{unlockHint(t.id, lang, { assessmentScores })}</span>
              </li>
            ))
          ) : (
            <li>{lang === 'en' ? 'All tracks open' : 'Tracks abiertos'}</li>
          )}
        </ul>
      </article>

      <article className="mission-insight ff-plate">
        <p className="mission-insight__k">{lang === 'en' ? 'XP pulse' : 'Pulso XP'}</p>
        <p className="mission-insight__v mission-insight__v--big">
          {xpEarned}
          <span className="mission-insight__muted">/{xpTotal}</span>
        </p>
        <p className="mission-insight__sub">
          {hubProgressPct}% · {completed.size} {lang === 'en' ? 'lessons cleared' : 'lecciones'}
        </p>
      </article>
    </div>
  );
}