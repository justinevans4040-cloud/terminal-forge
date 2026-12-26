import ToolpathSparks from '../effects/ToolpathSparks.jsx';
import ProgressRing from './ProgressRing.jsx';
import { lessonNodeState } from '../utils/missionProgress.js';

export default function MissionContinueHero({
  lang,
  cont,
  contProgress,
  trackLessons,
  completed,
  checks,
  onContinue,
  reviewDue,
  onStartReview,
  secondaryCta,
  hubProgressPct,
  hubXpLine,
}) {
  if (!cont) {
    return (
      <article className="mission-continue ff-plate reg-marks mission-continue--hero mission-continue--compact">
        <ToolpathSparks />
        <div className="mission-continue__body">
          <p className="dim-line">
            <span>{lang === 'en' ? 'Campaign clear' : 'Campaña completa'}</span>
            <strong>{hubProgressPct}%</strong>
          </p>
          <p className="mission-continue__track">{hubXpLine}</p>
          <div className="mission-continue__actions">{secondaryCta}</div>
        </div>
      </article>
    );
  }

  const startIdx = trackLessons.findIndex((l) => l.id === cont.lesson.id);
  const preview = trackLessons.slice(Math.max(0, startIdx), startIdx + 3);

  return (
    <article className="mission-continue ff-plate reg-marks pointer-glow mission-continue--hero mission-continue--compact">
      <ToolpathSparks />
      <div className="mission-continue__body">
        <p className="k">
          <span className="pn">OPS</span> {lang === 'en' ? 'Continue' : 'Continuar'}
        </p>
        <h3 className="mission-continue__title">{cont.lesson.title[lang]}</h3>
        <p className="mission-continue__track">
          {cont.track.title[lang]}
        </p>
        <div className="mission-continue__progress-row">
          <div className="mission-continue__bar bar" aria-hidden="true">
            <i style={{ width: `${contProgress.pct}%` }} />
          </div>
          <span className="mission-continue__pct">{contProgress.pct}%</span>
          <span className="mission-continue__count">
            {contProgress.done}/{contProgress.total}
          </span>
        </div>
        <ol className="mission-mini-path" aria-label={lang === 'en' ? 'Up next' : 'Siguiente'}>
          {preview.map((l, i) => {
            const state = lessonNodeState(l, trackLessons, completed, checks, cont.lesson.id);
            return (
              <li key={l.id} className={`mission-mini-path__node state-${state}`}>
                <span className="mission-mini-path__dot">{String(startIdx + i + 1).padStart(2, '0')}</span>
                <span className="mission-mini-path__label">{l.title[lang]}</span>
              </li>
            );
          })}
        </ol>
        <div className="mission-continue__actions">
          {reviewDue > 0 ? (
            <button type="button" className="btn secondary snap-focus" onClick={onStartReview}>
              {lang === 'en' ? `Review (${reviewDue})` : `Repaso (${reviewDue})`}
            </button>
          ) : null}
          {secondaryCta}
        </div>
      </div>
      <div className="mission-continue__act">
        <div className="mission-continue__ring-wrap">
          <ProgressRing pct={contProgress.pct} size={72} stroke={5} className="mission-continue__ring" />
          <span className="mission-continue__ring-pct">{contProgress.pct}%</span>
        </div>
        <button type="button" className="btn primary liquid-cta snap-focus mission-continue__resume" onClick={() => onContinue(cont)}>
          {lang === 'en' ? 'Resume mission' : 'Reanudar misión'} →
        </button>
      </div>
    </article>
  );
}