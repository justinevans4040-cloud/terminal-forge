import { useMemo } from 'react';
import { lessonNodeState } from '../utils/missionProgress.js';
import { getLessonLab } from '../data/lessonLabs.js';
import { campaignRouteLayout } from '../utils/campaignRouteLayout.js';

function LockGlyph() {
  return (
    <svg className="route-lock-glyph" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 5V4a3 3 0 1 1 6 0v1h1v5H2V5h1Zm1 0h4V4a2 2 0 1 0-4 0v1Z"
      />
    </svg>
  );
}

export default function TrackCampaign({
  lang,
  trackMeta,
  trackLessons,
  completed,
  checks,
  activeLessonId,
  onOpenLesson,
  blueprintBlock,
  X,
}) {
  const bossLesson = trackLessons[trackLessons.length - 1];
  const regularLessons = trackLessons.slice(0, -1);
  const bossLab = bossLesson ? getLessonLab(bossLesson.id) : null;
  const isCapstone = bossLab?.steps?.length;

  const layout = useMemo(
    () => campaignRouteLayout(regularLessons.length, { hasBoss: Boolean(bossLesson) }),
    [regularLessons.length, bossLesson],
  );

  if (!trackLessons.length) {
    return blueprintBlock;
  }

  const bossState = lessonNodeState(bossLesson, trackLessons, completed, checks, activeLessonId);

  return (
    <div className="campaign-path campaign-path--route campaign-map--flagship" data-track={trackMeta.id}>
      <header className="campaign-path__head flagship-surface compact">
        <p className="k">
          <span className="pn">{trackMeta.icon}</span> {lang === 'en' ? 'Campaign map' : 'Mapa de campaña'}
        </p>
        <h2>{trackMeta.title[lang]}</h2>
        <p className="campaign-path__desc">{trackMeta.desc[lang]}</p>
      </header>

      <div
        className="campaign-route-canvas flagship-surface campaign-route-canvas--path campaign-route-canvas--flagship"
        role="list"
        aria-label={lang === 'en' ? 'Lesson path' : 'Ruta de lecciones'}
        style={{ '--route-h': `${layout.height}px` }}
      >
        <svg
          className="campaign-route-svg"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="rgba(14, 16, 20, 0.35)" />
          {layout.pathD ? (
            <>
              <path className="campaign-route-glow" d={layout.pathD} fill="none" stroke="rgba(255, 91, 31, 0.25)" strokeWidth="12" />
              <path className="campaign-route-line" id="campaign-route-main" d={layout.pathD} fill="none" stroke="rgba(255, 91, 31, 0.85)" strokeWidth="4" strokeLinecap="round" />
              <circle className="campaign-route-packet" r="5" fill="#ff8a4c">
                <animateMotion dur="10s" repeatCount="indefinite" path={layout.pathD} />
              </circle>
            </>
          ) : null}
        </svg>

        {regularLessons.map((l, idx) => {
          const state = lessonNodeState(l, trackLessons, completed, checks, activeLessonId);
          const p = layout.points[idx];
          if (!p) return null;
          const leftPct = (p.x / layout.width) * 100;
          const topPct = (p.y / layout.height) * 100;
          return (
            <div
              key={l.id}
              className="route-node route-node--stack"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              role="listitem"
            >
              <button
                type="button"
                className={`route-marker route-medallion state-${state}`}
                disabled={state === 'locked'}
                onClick={() => onOpenLesson(l.id)}
                aria-current={state === 'active' ? 'step' : undefined}
                aria-label={l.title[lang]}
              >
                {state === 'locked' ? (
                  <span className="route-marker__lock">
                    <LockGlyph />
                  </span>
                ) : (
                  <span className="route-marker__num">{idx + 1}</span>
                )}
                {state === 'mastered' ? <span className="route-marker__mark">✓</span> : null}
              </button>
              <span className={`route-node__label-pill state-${state}`}>{l.title[lang]}</span>
            </div>
          );
        })}

        {bossLesson ? (
          <div
            className="route-boss-wrap"
            style={{
              left: `${(layout.boss.x / layout.width) * 100}%`,
              top: `${(layout.boss.y / layout.height) * 100}%`,
            }}
            role="listitem"
          >
            <article className={`route-boss-plate route-boss-medallion state-${bossState} campaign-node--boss campaign-node--capstone`}>
              <p className="k">{lang === 'en' ? 'Boss capstone' : 'Capstone jefe'}</p>
              <h3>{bossLesson.title[lang]}</h3>
              <p className="route-boss-plate__req">
                {isCapstone
                  ? lang === 'en'
                    ? `${bossLab.steps.length} capstone steps`
                    : `${bossLab.steps.length} pasos capstone`
                  : lang === 'en'
                    ? 'Clear prior nodes'
                    : 'Completa nodos previos'}
              </p>
              <button
                type="button"
                className="btn flagship-pill flagship-pill--accent snap-focus"
                disabled={bossState === 'locked'}
                onClick={() => onOpenLesson(bossLesson.id)}
              >
                {bossState === 'locked'
                  ? lang === 'en'
                    ? 'Locked'
                    : 'Bloqueado'
                  : lang === 'en'
                    ? 'Enter capstone'
                    : 'Entrar capstone'}{' '}
                →
              </button>
            </article>
          </div>
        ) : null}
      </div>
    </div>
  );
}