import { useMemo } from 'react';
import { lessonNodeState, trackProgress } from '../utils/missionProgress.js';
import { getLessonLab } from '../data/lessonLabs.js';
import { campaignRouteLayout } from '../utils/campaignRouteLayout.js';
import ProgressRing from './ProgressRing.jsx';

function LockGlyph() {
  return (
    <svg className="route-lock-glyph" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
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

  const prog = useMemo(() => trackProgress(trackLessons, completed), [trackLessons, completed]);

  const continueLesson = useMemo(
    () => trackLessons.find((l) => !completed.has(l.id)) || trackLessons[0],
    [trackLessons, completed],
  );

  const xpLeft = useMemo(
    () => trackLessons.filter((l) => !completed.has(l.id)).reduce((s, l) => s + (l.xp || 0), 0),
    [trackLessons, completed],
  );

  if (!trackLessons.length) {
    return blueprintBlock;
  }

  const bossState = lessonNodeState(bossLesson, trackLessons, completed, checks, activeLessonId);

  return (
    <div className="campaign-path campaign-path--route campaign-map--flagship" data-track={trackMeta.id}>
      <header className="campaign-map-hero flagship-surface">
        <div className="campaign-map-hero__ring">
          <ProgressRing pct={prog.pct} size={72} stroke={6} />
          <span className="campaign-map-hero__pct">{prog.pct}%</span>
        </div>
        <div className="campaign-map-hero__copy">
          <p className="k">
            <span className="pn">{trackMeta.icon}</span> {lang === 'en' ? 'Campaign map' : 'Mapa de campaña'}
          </p>
          <h2>{trackMeta.title[lang]}</h2>
          <div className="campaign-map-hero__stats">
            <span className="flagship-chip">
              {prog.done}/{prog.total} {lang === 'en' ? 'cleared' : 'listas'}
            </span>
            <span className="flagship-chip">
              {xpLeft} {lang === 'en' ? 'XP left' : 'XP restante'}
            </span>
          </div>
          {continueLesson ? (
            <button
              type="button"
              className="btn flagship-pill flagship-pill--accent snap-focus campaign-map-hero__continue"
              onClick={() => onOpenLesson(continueLesson.id)}
            >
              {lang === 'en' ? 'Continue' : 'Continuar'}: {continueLesson.title[lang]} →
            </button>
          ) : null}
        </div>
      </header>

      <div
        className="campaign-route-canvas flagship-surface campaign-route-canvas--path campaign-route-canvas--flagship"
        role="list"
        aria-label={lang === 'en' ? 'Lesson path' : 'Ruta de lecciones'}
        style={{ '--route-h': `${layout.height}px` }}
      >
        {layout.zones?.map((z, zi) => (
          <div
            key={zi}
            className={`campaign-zone-tint campaign-zone-tint--${z.zone}`}
            style={{
              top: `${(z.y / layout.height) * 100}%`,
              height: `${(z.height / layout.height) * 100}%`,
            }}
            aria-hidden="true"
          />
        ))}

        <svg
          className="campaign-route-svg"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          {layout.pathD ? (
            <>
              <path
                className="campaign-route-glow"
                d={layout.pathD}
                fill="none"
                stroke="rgba(255, 91, 31, 0.22)"
                strokeWidth="14"
              />
              <path
                className="campaign-route-line"
                id="campaign-route-main"
                d={layout.pathD}
                fill="none"
                stroke="rgba(255, 91, 31, 0.9)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {layout.pathEnd ? (
                <path
                  className="campaign-route-end-cap"
                  d={layout.pathEnd}
                  fill="none"
                  stroke="rgba(255, 91, 31, 0.35)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ) : null}
              <circle className="campaign-route-packet" r="6" fill="#ff8a4c">
                <animateMotion dur="12s" repeatCount="indefinite" path={layout.pathD} />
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
                {(state === 'mastered' || state === 'done') && state !== 'locked' ? (
                  <span className="route-marker__mark">✓</span>
                ) : null}
              </button>
              <span className={`route-node__label-pill state-${state}`}>{l.title[lang]}</span>
            </div>
          );
        })}

        {bossLesson && layout.boss ? (
          <div
            className="route-boss-wrap route-boss-wrap--end"
            style={{
              left: `${(layout.boss.x / layout.width) * 100}%`,
              top: `${(layout.boss.y / layout.height) * 100}%`,
            }}
            role="listitem"
          >
            <article
              className={`route-boss-plate route-boss-medallion state-${bossState} campaign-node--boss campaign-node--capstone`}
              data-flagship="boss-card"
            >
              <span className="route-boss-emblem" aria-hidden="true">
                ★
              </span>
              <p className="k">{lang === 'en' ? 'Boss capstone' : 'Capstone jefe'}</p>
              <h3>{bossLesson.title[lang]}</h3>
              <p className="route-boss-plate__req">
                {isCapstone
                  ? lang === 'en'
                    ? `${bossLab.steps.length} capstone steps`
                    : `${bossLab.steps.length} pasos capstone`
                  : lang === 'en'
                    ? 'Clear the path above first'
                    : 'Completa el camino arriba'}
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