import { useMemo, useState } from 'react';
import HubHeroDither from '../effects/HubHeroDither.jsx';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';
import { lessonsForTrack } from '../data/curriculum.js';
import { isTrackUnlocked } from '../utils/trackUnlock.js';
import { continueTarget, tierProgress, trackProgress } from '../utils/missionProgress.js';
import ProgressRing from './ProgressRing.jsx';

export default function MissionBoard({
  lang,
  TRACKS,
  completed,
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

      {cont ? (
        <article className="mission-continue ff-plate reg-marks pointer-glow mission-continue--hero">
          <HubHeroDither />
          <div className="mission-continue__meta">
            <p className="k">
              <span className="pn">OPS</span> {lang === 'en' ? 'Continue' : 'Continuar'}
            </p>
            <h3>{cont.lesson.title[lang]}</h3>
            <p className="mission-continue__track">
              {cont.track.title[lang]} · {contProgress.done}/{contProgress.total}{' '}
              {lang === 'en' ? 'lessons' : 'lecciones'}
            </p>
            <div className="mission-continue__bar bar" aria-hidden="true">
              <i style={{ width: `${contProgress.pct}%` }} />
            </div>
            <div className="mission-continue__secondary">
              {reviewDue > 0 ? (
                <button type="button" className="btn snap-focus" onClick={onStartReview}>
                  {lang === 'en'
                    ? `Review (${reviewDue})`
                    : `Repaso (${reviewDue})`}{' '}
                  →
                </button>
              ) : null}
              {secondaryCta}
            </div>
          </div>
          <div className="mission-continue__act">
            <ProgressRing pct={contProgress.pct} size={88} stroke={6} className="mission-continue__ring" />
            <button type="button" className="btn primary liquid-cta snap-focus" onClick={() => onContinue(cont)}>
              {lang === 'en' ? 'Resume mission' : 'Reanudar misión'} →
            </button>
          </div>
        </article>
      ) : (
        <article className="mission-continue ff-plate reg-marks mission-continue--clear mission-continue--hero">
          <HubHeroDither />
          <p className="dim-line">
            <span>{lang === 'en' ? 'Campaign clear' : 'Campaña completa'}</span>
            <strong>{hubProgressPct}%</strong>
          </p>
          <p className="mission-continue__track">{hubXpLine}</p>
          <div className="mission-continue__secondary">{secondaryCta}</div>
        </article>
      )}

      <div className="mission-tier-strip" role="tablist" aria-label={lang === 'en' ? 'Curriculum tier' : 'Nivel del currículo'}>
        {TRACK_TIER_DEFS.map((tier) => {
          const prog = tierProgress(tier, TRACKS, completed);
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={tierFilter === tier.id}
              className={`tier-plate ff-plate reg-marks snap-focus${tierFilter === tier.id ? ' active' : ''}`}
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
        <div className="mission-track-rail" id="mission-track-grid">
          {tierTracks.map((t) => {
            const tl = lessonsForTrack(t.id);
            const prog = trackProgress(tl, completed);
            const unlocked = isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone });
            const done = tl.length > 0 && tl.every((l) => completed.has(l.id));
            return (
              <button
                key={t.id}
                type="button"
                className={`track-plate track-plate--rail ff-plate reg-marks pointer-glow snap-focus${done ? ' done' : ''}${!unlocked ? ' locked' : ''}`}
                onClick={() => onSelectTrack(t.id)}
                aria-disabled={!unlocked}
              >
                <span className="track-plate__icon" aria-hidden="true">
                  {t.icon}
                </span>
                <ProgressRing pct={prog.pct} size={48} stroke={3} className="track-plate__ring" />
                <span className="track-plate__body">
                  <b>{t.title[lang]}</b>
                  <small>
                    {prog.done}/{prog.total}{' '}
                    {lang === 'en' ? 'lessons' : 'lecciones'}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}