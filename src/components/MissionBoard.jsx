import { useMemo, useState } from 'react';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';
import { lessonsForTrack } from '../data/curriculum.js';
import { isTrackUnlocked, unlockHint } from '../utils/trackUnlock.js';
import { continueTarget, tierProgress, trackProgress } from '../utils/missionProgress.js';
import ProgressRing from './ProgressRing.jsx';
import LiveTerminalHero from './LiveTerminalHero.jsx';
import TierEmblem from './TierEmblem.jsx';

export default function MissionBoard({
  lang,
  TRACKS,
  completed,
  checks,
  assessmentScores,
  placementDone,
  onContinue,
  onSelectTrack,
  reviewDue,
  onStartReview,
  hubProgressPct,
  hubXpLine,
  hubProgressLine,
  secondaryCta,
  banditLevel,
  openTool,
  xpEarned,
  xpTotal,
  srCards,
}) {
  const [tierFilter, setTierFilter] = useState('foundations');
  const cont = useMemo(() => continueTarget(TRACKS, completed), [TRACKS, completed]);

  const activeTier = TRACK_TIER_DEFS.find((t) => t.id === tierFilter) || TRACK_TIER_DEFS[0];

  const tierTracks = useMemo(
    () => TRACKS.filter((t) => activeTier.trackIds.includes(t.id)),
    [TRACKS, activeTier],
  );

  const contProgress = cont ? trackProgress(lessonsForTrack(cont.track.id), completed) : null;

  const streakFlame = useMemo(() => {
    const reps = Object.values(srCards || {}).map((c) => c.reps || 0);
    return Math.max(reviewDue, ...reps, completed.size > 0 ? 1 : 0);
  }, [srCards, reviewDue, completed.size]);

  const nextUnlocks = useMemo(
    () =>
      TRACKS.filter((t) => t.id > 1)
        .filter((t) => !isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone }))
        .slice(0, 4),
    [TRACKS, assessmentScores, placementDone],
  );

  const xpPct = xpTotal ? Math.round((xpEarned / xpTotal) * 100) : hubProgressPct;

  return (
    <section
      className="command-center mission-board mission-board--viewport"
      aria-label={lang === 'en' ? 'Command Center' : 'Centro de mando'}
    >
      <header className="command-center__head mission-board__head">
        <h1 className="command-center__title flagship-display">
          {lang === 'en' ? 'Command Center' : 'Centro de mando'}
        </h1>
        <p className="command-center__sub" aria-label={hubProgressLine?.label}>
          {hubProgressLine?.value}
        </p>
        <div className="hub-hero-stats dim-line" aria-label={lang === 'en' ? 'Progress' : 'Progreso'}>
          <strong>{hubProgressPct}%</strong>
          <span>
            {xpEarned}/{xpTotal} XP
          </span>
        </div>
      </header>

      <LiveTerminalHero lesson={cont?.lesson} lang={lang}>
        <div className="command-hero__actions">
          {cont ? (
            <button
              type="button"
              className="btn flagship-resume flagship-pill flagship-pill--accent snap-focus"
              onClick={() => onContinue(cont)}
            >
              {lang === 'en' ? 'Resume mission' : 'Reanudar misión'} →
            </button>
          ) : null}
          {secondaryCta}
          <div className="command-hero__meters">
            <div className="xp-meter flagship-surface">
              <span className="xp-meter__label">{lang === 'en' ? 'XP level' : 'Nivel XP'}</span>
              <div className="xp-meter__track">
                <div className="xp-meter__fill" style={{ width: `${xpPct}%` }} />
              </div>
              <span className="xp-meter__val">
                {xpEarned}/{xpTotal}
              </span>
            </div>
            <div className="streak-flame flagship-surface" aria-label={lang === 'en' ? 'Streak' : 'Racha'}>
              <span className="streak-flame__icon" aria-hidden="true" />
              <span className="streak-flame__n">{streakFlame}</span>
              <span className="streak-flame__k">{lang === 'en' ? 'Streak' : 'Racha'}</span>
            </div>
          </div>
        </div>
      </LiveTerminalHero>

      <div className="command-center__dash">
        <article className="drill-card flagship-surface">
          <h3 className="flagship-display">{lang === 'en' ? "Today's drill" : 'Práctica de hoy'}</h3>
          {reviewDue > 0 ? (
            <>
              <p>
                {reviewDue} {lang === 'en' ? 'reviews ready' : 'repasos listos'}
              </p>
              <button type="button" className="btn flagship-pill flagship-pill--accent snap-focus" onClick={onStartReview}>
                {lang === 'en' ? 'Start drill' : 'Empezar'}
              </button>
            </>
          ) : (
            <>
              <p>
                {lang === 'en' ? 'Bandit ladder' : 'Escalera Bandit'} · L{banditLevel}
              </p>
              <button
                type="button"
                className="btn flagship-pill snap-focus"
                onClick={() => openTool?.('challenges', 'hub')}
              >
                {lang === 'en' ? 'Open drills' : 'Abrir retos'}
              </button>
            </>
          )}
        </article>
        <div className="unlock-rail flagship-surface">
          <h3 className="flagship-display">{lang === 'en' ? 'Next unlocks' : 'Siguientes'}</h3>
          <ul>
            {nextUnlocks.length ? (
              nextUnlocks.map((t) => (
                <li key={t.id}>
                  <span className="flagship-chip">T{t.id}</span> {t.title[lang]}
                  <small>{unlockHint(t.id, lang, { assessmentScores })}</small>
                </li>
              ))
            ) : (
              <li>{lang === 'en' ? 'All tracks unlocked' : 'Tracks desbloqueados'}</li>
            )}
          </ul>
        </div>
      </div>

      <div className="tier-banner-grid" role="tablist" aria-label={lang === 'en' ? 'Curriculum tier' : 'Nivel'}>
        {TRACK_TIER_DEFS.map((tier) => {
          const prog = tierProgress(tier, TRACKS, completed);
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={tierFilter === tier.id}
              className={`tier-banner tier-plate flagship-surface snap-focus${tierFilter === tier.id ? ' active' : ''}`}
              onClick={() => setTierFilter(tier.id)}
            >
              <TierEmblem tierId={tier.id} />
              <span className="tier-banner__label flagship-display">{tier.label[lang]}</span>
              <div className="tier-banner__meter">
                <span style={{ width: `${prog.pct}%` }} />
              </div>
              <span className="tier-banner__stat">
                {prog.done}/{prog.total}
              </span>
            </button>
          );
        })}
      </div>

      <div className="command-track-zone">
        <p className="command-track-zone__k flagship-display">{activeTier.label[lang]}</p>
        <div className="command-track-rail" id="mission-track-grid">
          {tierTracks.map((t) => {
            const tl = lessonsForTrack(t.id);
            const prog = trackProgress(tl, completed);
            const unlocked = isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone });
            const done = tl.length > 0 && tl.every((l) => completed.has(l.id));
            return (
              <button
                key={t.id}
                type="button"
                className={`command-track-card track-plate track-plate--rail flagship-surface pointer-glow snap-focus${done ? ' done' : ''}${!unlocked ? ' locked' : ''}`}
                onClick={() => onSelectTrack(t.id)}
                aria-disabled={!unlocked}
              >
                <ProgressRing pct={prog.pct} size={52} stroke={4} className="command-track-card__ring" />
                <span className="command-track-card__body">
                  <b>{t.title[lang]}</b>
                  <small>
                    {prog.done}/{prog.total}
                  </small>
                  <span>{t.desc[lang]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {contProgress ? (
        <p className="sr-only">
          {contProgress.pct}% {cont?.lesson?.title?.[lang]}
        </p>
      ) : null}
    </section>
  );
}