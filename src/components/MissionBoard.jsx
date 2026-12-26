import { useMemo, useState } from 'react';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';
import { lessonsForTrack, getLesson } from '../data/curriculum.js';
import { isTrackUnlocked, unlockHint } from '../utils/trackUnlock.js';
import { continueTarget, tierProgress, trackProgress } from '../utils/missionProgress.js';
import { displayOperatorLevel } from '../utils/displayLevel.js';
import { BANDIT_LADDER } from '../data/banditLadder.js';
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
  reviewIds,
  hubProgressPct,
  hubProgressLine,
  secondaryCta,
  banditLevel,
  openTool,
  xpEarned,
  xpTotal,
  srCards,
  totalLessons,
}) {
  const [tierFilter, setTierFilter] = useState('foundations');
  const cont = useMemo(() => continueTarget(TRACKS, completed), [TRACKS, completed]);
  const opLevel = useMemo(() => displayOperatorLevel(xpEarned, lang), [xpEarned, lang]);

  const activeTier = TRACK_TIER_DEFS.find((t) => t.id === tierFilter) || TRACK_TIER_DEFS[0];

  const tierTracks = useMemo(
    () => TRACKS.filter((t) => activeTier.trackIds.includes(t.id)),
    [TRACKS, activeTier],
  );

  const streakFlame = useMemo(() => {
    const reps = Object.values(srCards || {}).map((c) => c.reps || 0);
    return Math.max(reviewDue, ...reps, completed.size > 0 ? 1 : 0);
  }, [srCards, reviewDue, completed.size]);

  const streakIsZero = streakFlame <= 1 && reviewDue === 0 && completed.size === 0;

  const nextUnlocks = useMemo(
    () =>
      TRACKS.filter((t) => t.id > 1)
        .filter((t) => !isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone }))
        .slice(0, 5),
    [TRACKS, assessmentScores, placementDone],
  );

  const drillPreview = useMemo(() => {
    const firstReview = reviewIds?.[0] ? getLesson(reviewIds[0]) : null;
    if (reviewDue > 0 && firstReview) {
      return {
        title: firstReview.title[lang],
        cmd: firstReview.example?.split('\n')[0] || 'review',
        difficulty: lang === 'en' ? 'Review' : 'Repaso',
        minutes: firstReview.minutes,
        reward: firstReview.xp,
        cta: lang === 'en' ? 'Start drill' : 'Empezar práctica',
        onClick: onStartReview,
        accent: true,
      };
    }
    const bandit = BANDIT_LADDER.find((l) => l.level === banditLevel) || BANDIT_LADDER[0];
    return {
      title: bandit.title[lang],
      cmd: 'cat readme',
      difficulty: `Bandit L${banditLevel}`,
      minutes: 8,
      reward: 25,
      cta: lang === 'en' ? 'Open drills' : 'Abrir retos',
      onClick: () => openTool?.('challenges', 'hub'),
      accent: false,
    };
  }, [reviewDue, reviewIds, lang, banditLevel, onStartReview, openTool]);

  return (
    <section
      className="command-center mission-board mission-board--viewport"
      aria-label={lang === 'en' ? 'Command Center' : 'Centro de mando'}
    >
      <header className="command-center__head mission-board__head">
        <h1 className="command-center__title flagship-display">
          {lang === 'en' ? 'Command Center' : 'Centro de mando'}
        </h1>
        <div className="command-stat-pills hub-hero-stats" aria-label={hubProgressLine?.label}>
          <span className="flagship-chip">
            {completed.size}/{totalLessons} {lang === 'en' ? 'lessons' : 'lecciones'}
          </span>
          <span className="flagship-chip">{hubProgressPct}%</span>
          <span className="flagship-chip">
            {xpEarned} {lang === 'en' ? 'XP earned' : 'XP'}
          </span>
          <span className="flagship-chip">
            {opLevel.name} · {lang === 'en' ? 'Lv' : 'Nv'} {opLevel.level}
          </span>
        </div>
      </header>

      <div className="command-center__body">
        <div className="command-center__main">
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
                <h2 className="level-hero-ring flagship-surface" data-flagship="xp-ring">
                  <ProgressRing pct={opLevel.pct} size={88} stroke={7} className="level-hero-ring__svg" />
                  <span className="level-hero-ring__copy">
                    <span className="level-hero-ring__name">{opLevel.name}</span>
                    <span className="level-hero-ring__next">
                      {opLevel.toNext > 0
                        ? lang === 'en'
                          ? `${opLevel.toNext} XP to ${opLevel.nextName}`
                          : `${opLevel.toNext} XP a ${opLevel.nextName}`
                        : lang === 'en'
                          ? 'Max rank'
                          : 'Rango máximo'}
                    </span>
                  </span>
                </h2>
                <div
                  className={`streak-flame streak-flame--hero flagship-surface${streakIsZero ? ' is-zero' : ''}`}
                  data-flagship="streak-pill"
                  aria-label={lang === 'en' ? 'Streak' : 'Racha'}
                >
                  <span className="streak-flame__icon" aria-hidden="true" />
                  <span className="streak-flame__n">{streakIsZero ? '—' : streakFlame}</span>
                  <span className="streak-flame__k">
                    {streakIsZero
                      ? lang === 'en'
                        ? 'Day 1 — start your streak'
                        : 'Día 1 — inicia tu racha'
                      : lang === 'en'
                        ? 'Day streak'
                        : 'Racha de días'}
                  </span>
                </div>
              </div>
            </div>
          </LiveTerminalHero>

          <article className="drill-card drill-card--inline flagship-surface">
            <div className="drill-card__head">
              <h3 className="flagship-display">{lang === 'en' ? "Today's drill" : 'Práctica de hoy'}</h3>
              <p className="drill-card__title">{drillPreview.title}</p>
            </div>
            <pre className="drill-card__cmd flagship-terminal-glass">
              <code>$ {drillPreview.cmd}</code>
            </pre>
            <div className="drill-card__pills">
              <span className="flagship-chip">{drillPreview.difficulty}</span>
              <span className="flagship-chip">
                {drillPreview.minutes} {lang === 'en' ? 'min' : 'min'}
              </span>
              <span className="flagship-chip flagship-chip--accent">+{drillPreview.reward} XP</span>
            </div>
            <button
              type="button"
              className={`btn flagship-pill snap-focus drill-card__cta${drillPreview.accent ? ' flagship-pill--accent' : ''}`}
              onClick={drillPreview.onClick}
            >
              {drillPreview.cta} →
            </button>
          </article>

          <section className="unlock-rail unlock-rail--chips flagship-surface command-unlock-strip">
            <h3 className="flagship-display">{lang === 'en' ? 'Next unlocks' : 'Siguientes'}</h3>
            <div className="unlock-chip-rail unlock-chip-rail--horizontal" data-flagship="unlock-rail" role="list">
              {nextUnlocks.length ? (
                nextUnlocks.map((t) => {
                  const tl = lessonsForTrack(t.id);
                  const prog = trackProgress(tl, completed);
                  return (
                    <div key={t.id} className="unlock-chip unlock-chip--horizontal flagship-surface" role="listitem">
                      <span className="unlock-chip__glyph">{t.icon}</span>
                      <span className="unlock-chip__title">{t.title[lang]}</span>
                      <span className="unlock-chip__hint">{unlockHint(t.id, lang, { assessmentScores })}</span>
                      <div className="unlock-chip__meter">
                        <span style={{ width: `${prog.pct}%` }} />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="unlock-chip__all">{lang === 'en' ? 'All tracks unlocked' : 'Tracks desbloqueados'}</p>
              )}
            </div>
          </section>

          <div className="tier-banner-grid" role="tablist" aria-label={lang === 'en' ? 'Curriculum tier' : 'Nivel'}>
            {TRACK_TIER_DEFS.map((tier) => {
              const prog = tierProgress(tier, TRACKS, completed);
              const active = tierFilter === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tier-banner tier-plate flagship-surface snap-focus tier-banner--${tier.id}${active ? ' active' : ''}`}
                  onClick={() => setTierFilter(tier.id)}
                >
                  <ProgressRing pct={prog.pct} size={56} stroke={5} className="tier-banner__ring" />
                  <TierEmblem tierId={tier.id} />
                  <span className="tier-banner__label flagship-display">{tier.label[lang]}</span>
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
                    className={`command-track-card track-plate track-plate--rail flagship-surface snap-focus${done ? ' done' : ''}${!unlocked ? ' locked' : ''}`}
                    onClick={() => onSelectTrack(t.id)}
                    aria-disabled={!unlocked}
                  >
                    <span className="command-track-card__glyph" aria-hidden="true">
                      {unlocked ? t.icon : '🔒'}
                    </span>
                    <ProgressRing pct={prog.pct} size={56} stroke={5} className="command-track-card__ring" />
                    <span className="command-track-card__body">
                      <b>{t.title[lang]}</b>
                      <span className="command-track-card__pill flagship-chip">
                        {prog.done}/{prog.total} {lang === 'en' ? 'lessons' : 'lecciones'}
                      </span>
                      <span className="command-track-card__desc">{t.desc[lang]}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}