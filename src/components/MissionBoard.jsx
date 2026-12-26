import { useMemo, useState } from 'react';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';
import { lessonsForTrack } from '../data/curriculum.js';
import { isTrackUnlocked } from '../utils/trackUnlock.js';
import { continueTarget, tierProgress, trackProgress } from '../utils/missionProgress.js';
import ProgressRing from './ProgressRing.jsx';
import MissionContinueHero from './MissionContinueHero.jsx';
import MissionBoardInsights from './MissionBoardInsights.jsx';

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
}) {
  const [tierFilter, setTierFilter] = useState('foundations');
  const cont = useMemo(() => continueTarget(TRACKS, completed), [TRACKS, completed]);

  const activeTier =
    TRACK_TIER_DEFS.find((t) => t.id === tierFilter) || TRACK_TIER_DEFS[0];

  const tierTracks = useMemo(
    () => TRACKS.filter((t) => activeTier.trackIds.includes(t.id)),
    [TRACKS, activeTier],
  );

  const contProgress = cont ? trackProgress(lessonsForTrack(cont.track.id), completed) : null;
  const contTrackLessons = cont ? lessonsForTrack(cont.track.id) : [];

  return (
    <section
      className="mission-board mission-board--viewport"
      aria-label={lang === 'en' ? 'Mission board' : 'Tablero de misiones'}
    >
      <header className="mission-board__head">
        <div>
          <span className="eyebrow">{lang === 'en' ? 'Training' : 'Entrenamiento'}</span>
          <h2>{lang === 'en' ? 'Mission board' : 'Tablero de misiones'}</h2>
        </div>
        <p className="dim-line hub-hero-stats" aria-label={hubProgressLine?.label}>
          <span>{hubProgressLine?.label}</span>
          <strong>{hubProgressLine?.value}</strong>
        </p>
      </header>

      <MissionContinueHero
        lang={lang}
        cont={cont}
        contProgress={contProgress}
        trackLessons={contTrackLessons}
        completed={completed}
        checks={checks}
        onContinue={onContinue}
        reviewDue={reviewDue}
        onStartReview={onStartReview}
        secondaryCta={secondaryCta}
        hubProgressPct={hubProgressPct}
        hubXpLine={hubXpLine}
      />

      <div className="mission-tier-strip" role="tablist" aria-label={lang === 'en' ? 'Curriculum tier' : 'Nivel del currículo'}>
        {TRACK_TIER_DEFS.map((tier) => {
          const prog = tierProgress(tier, TRACKS, completed);
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={tierFilter === tier.id}
              className={`tier-plate ff-plate snap-focus${tierFilter === tier.id ? ' active' : ''}`}
              onClick={() => setTierFilter(tier.id)}
            >
              <ProgressRing pct={prog.pct} size={56} stroke={4} className="tier-plate__ring" />
              <span className="tier-plate__label">{tier.label[lang]}</span>
              <span className="tier-plate__stat">
                {prog.done}/{prog.total}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mission-track-zone">
        <p className="mission-track-zone__k dim-line">
          <span>{activeTier.label[lang]}</span>
          <strong>
            {tierTracks.length} {lang === 'en' ? 'tracks' : 'tracks'}
          </strong>
        </p>
        <div className="mission-track-rail mission-track-rail--wide" id="mission-track-grid">
          {tierTracks.map((t) => {
            const tl = lessonsForTrack(t.id);
            const prog = trackProgress(tl, completed);
            const unlocked = isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone });
            const done = tl.length > 0 && tl.every((l) => completed.has(l.id));
            return (
              <button
                key={t.id}
                type="button"
                className={`track-plate track-plate--rail ff-plate pointer-glow snap-focus${done ? ' done' : ''}${!unlocked ? ' locked' : ''}${prog.pct === 0 ? ' fresh' : ''}`}
                onClick={() => onSelectTrack(t.id)}
                aria-disabled={!unlocked}
              >
                <ProgressRing pct={prog.pct} size={44} stroke={3} className="track-plate__ring" />
                <span className="track-plate__body">
                  <b>{t.title[lang]}</b>
                  <small className="track-plate__count">
                    {prog.done}/{prog.total}{' '}
                    {lang === 'en' ? 'lessons' : 'lecciones'}
                  </small>
                  <span className="track-plate__desc">{t.desc[lang]}</span>
                </span>
              </button>
            );
          })}
        </div>
        <MissionBoardInsights
          lang={lang}
          TRACKS={TRACKS}
          completed={completed}
          assessmentScores={assessmentScores}
          placementDone={placementDone}
          reviewDue={reviewDue}
          onStartReview={onStartReview}
          banditLevel={banditLevel}
          openTool={openTool}
          xpEarned={xpEarned}
          xpTotal={xpTotal}
          hubProgressPct={hubProgressPct}
        />
      </div>
    </section>
  );
}