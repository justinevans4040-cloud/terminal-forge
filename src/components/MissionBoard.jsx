import { useMemo, useState } from 'react';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';
import { lessonsForTrack } from '../data/curriculum.js';
import { isTrackUnlocked } from '../utils/trackUnlock.js';
import { continueTarget, trackProgress } from '../utils/missionProgress.js';
import ProgressRing from './ProgressRing.jsx';

const TIER_LABEL = {
  all: { en: 'All tiers', es: 'Todos los niveles' },
};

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
  placementBlock,
  quickBlock,
  gymBlock,
}) {
  const [tierFilter, setTierFilter] = useState('all');
  const cont = useMemo(() => continueTarget(TRACKS, completed), [TRACKS, completed]);

  const visibleTracks = useMemo(() => {
    const tier =
      tierFilter === 'all' ? null : TRACK_TIER_DEFS.find((t) => t.id === tierFilter);
    return TRACKS.filter((t) => !tier || tier.trackIds.includes(t.id));
  }, [TRACKS, tierFilter]);

  const contProgress = cont ? trackProgress(lessonsForTrack(cont.track.id), completed) : null;

  const tiersToShow =
    tierFilter === 'all' ? TRACK_TIER_DEFS : TRACK_TIER_DEFS.filter((t) => t.id === tierFilter);

  return (
    <section className="mission-board" aria-label={lang === 'en' ? 'Mission board' : 'Tablero de misiones'}>
      {cont ? (
        <article className="mission-continue ff-plate reg-marks pointer-glow">
          <div className="mission-continue__meta">
            <p className="k">
              <span className="pn">OPS</span> {lang === 'en' ? 'Continue' : 'Continuar'}
            </p>
            <h2>{cont.lesson.title[lang]}</h2>
            <p className="mission-continue__track">
              {cont.track.title[lang]} · {contProgress.done}/{contProgress.total}{' '}
              {lang === 'en' ? 'lessons' : 'lecciones'}
            </p>
            <div className="mission-continue__bar bar" aria-hidden="true">
              <i style={{ width: `${contProgress.pct}%` }} />
            </div>
          </div>
          <div className="mission-continue__act">
            <ProgressRing pct={contProgress.pct} size={64} stroke={5} className="mission-continue__ring" />
            <button type="button" className="btn primary liquid-cta snap-focus" onClick={() => onContinue(cont)}>
              {lang === 'en' ? 'Resume mission' : 'Reanudar misión'} →
            </button>
          </div>
        </article>
      ) : (
        <article className="mission-continue ff-plate reg-marks mission-continue--clear">
          <p className="dim-line">
            <span>{lang === 'en' ? 'Campaign clear' : 'Campaña completa'}</span>
            <strong>{hubProgressPct}%</strong>
          </p>
          <p className="mission-continue__track">{hubXpLine}</p>
        </article>
      )}

      <div className="mission-status ff-plate reg-marks">
        {placementBlock}
        {reviewDue > 0 ? (
          <div className="hub-review" aria-live="polite">
            <p className="dim-line">
              {lang === 'en'
                ? `Review due: ${reviewDue} check${reviewDue === 1 ? '' : 's'}`
                : `Repaso: ${reviewDue} comprobación${reviewDue === 1 ? '' : 'es'}`}
            </p>
            <button type="button" className="btn primary snap-focus" onClick={onStartReview}>
              {lang === 'en' ? 'Start review' : 'Empezar repaso'} →
            </button>
          </div>
        ) : null}
        {quickBlock}
        {gymBlock}
      </div>

      <header className="mission-tier-head">
        <h3>{lang === 'en' ? 'Track campaigns' : 'Campañas por track'}</h3>
        <div className="mission-tier-filters" role="tablist" aria-label={lang === 'en' ? 'Tier filter' : 'Filtro de nivel'}>
          <button
            type="button"
            role="tab"
            aria-selected={tierFilter === 'all'}
            className={`chip tier-chip${tierFilter === 'all' ? ' active' : ''}`}
            onClick={() => setTierFilter('all')}
          >
            {TIER_LABEL.all[lang]}
          </button>
          {TRACK_TIER_DEFS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={tierFilter === tier.id}
              className={`chip tier-chip${tierFilter === tier.id ? ' active' : ''}`}
              onClick={() => setTierFilter(tier.id)}
            >
              {tier.label[lang]}
            </button>
          ))}
        </div>
      </header>

      {tiersToShow.map((tier, ti) => (
        <div key={tier.id} className="mission-tier-group" id={ti === 0 ? 'mission-track-grid' : undefined}>
          <header className="mission-tier-label dim-line">
            <span>{tier.label[lang]}</span>
            <strong>
              {tier.trackIds.filter((id) => TRACKS.some((t) => t.id === id)).length}{' '}
              {lang === 'en' ? 'tracks' : 'tracks'}
            </strong>
          </header>
          <div className="mission-track-grid">
            {visibleTracks
              .filter((t) => tier.trackIds.includes(t.id))
              .map((t) => {
                const tl = lessonsForTrack(t.id);
                const prog = trackProgress(tl, completed);
                const unlocked = isTrackUnlocked(t.id, { assessmentScores, placementResult: placementDone });
                const done = tl.length > 0 && tl.every((l) => completed.has(l.id));
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`track-plate ff-plate reg-marks pointer-glow snap-focus${done ? ' done' : ''}${!unlocked ? ' locked' : ''}`}
                    onClick={() => onSelectTrack(t.id)}
                    aria-disabled={!unlocked}
                  >
                    <span className="track-plate__icon" aria-hidden="true">
                      {t.icon}
                    </span>
                    <ProgressRing pct={prog.pct} className="track-plate__ring" />
                    <span className="track-plate__body">
                      <b>{t.title[lang]}</b>
                      <small>{t.desc[lang]}</small>
                      <em>
                        {tl.length > 0
                          ? `${prog.done}/${prog.total} · ${tier.label[lang]}`
                          : lang === 'en'
                            ? 'Blueprint'
                            : 'Plano'}
                      </em>
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      ))}
    </section>
  );
}