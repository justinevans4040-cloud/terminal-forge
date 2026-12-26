import { useMemo } from 'react';
import { lessonNodeState } from '../utils/missionProgress.js';
import { getLessonLab } from '../data/lessonLabs.js';

const ROUTE_COLS = 6;
const STEP_X = 118;
const STEP_Y = 88;
const PAD_X = 56;
const PAD_Y = 36;

function routePoint(index) {
  const row = Math.floor(index / ROUTE_COLS);
  const posInRow = index % ROUTE_COLS;
  const col = row % 2 === 0 ? posInRow : ROUTE_COLS - 1 - posInRow;
  return {
    x: PAD_X + col * STEP_X,
    y: PAD_Y + row * STEP_Y,
    row,
    col,
  };
}

function polylinePoints(count) {
  const pts = [];
  for (let i = 0; i < count; i += 1) {
    const p = routePoint(i);
    pts.push(`${p.x},${p.y}`);
  }
  return pts.join(' ');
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

  const layout = useMemo(() => {
    const n = Math.max(1, regularLessons.length);
    const last = routePoint(n - 1);
    const bossX = last.x + STEP_X * 0.85;
    const bossY = last.y;
    const rows = Math.max(1, Math.ceil(n / ROUTE_COLS));
    return { bossX, bossY, width: bossX + 220, height: PAD_Y + rows * STEP_Y + 100 };
  }, [regularLessons.length]);

  if (!trackLessons.length) {
    return blueprintBlock;
  }

  const bossState = lessonNodeState(bossLesson, trackLessons, completed, checks, activeLessonId);

  return (
    <div className="campaign-path campaign-path--route" data-track={trackMeta.id}>
      <header className="campaign-path__head ff-plate reg-marks compact">
        <p className="k">
          <span className="pn">{trackMeta.icon}</span> {lang === 'en' ? 'Campaign map' : 'Mapa de campaña'}
        </p>
        <h2>{trackMeta.title[lang]}</h2>
        <p className="campaign-path__desc">{trackMeta.desc[lang]}</p>
      </header>

      <div
        className="campaign-route-canvas ff-plate reg-marks campaign-route-canvas--path"
        role="list"
        aria-label={lang === 'en' ? 'Lesson path' : 'Ruta de lecciones'}
        style={{ '--route-h': `${layout.height}px` }}
      >
        <svg className="campaign-route-svg" viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
          <defs>
            <pattern id="route-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(232,134,58,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#route-grid)" />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={`tick-${i}`}
              x1={PAD_X - 12 + i * (layout.width / 4)}
              y1={8}
              x2={PAD_X - 12 + i * (layout.width / 4)}
              y2={18}
              stroke="rgba(232,134,58,0.35)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          ))}
          {regularLessons.length > 1 ? (
            <polyline
              className="campaign-route-line"
              points={polylinePoints(regularLessons.length)}
              fill="none"
              stroke="rgba(232, 134, 58, 0.55)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
          ) : null}
          <line
            x1={routePoint(Math.max(0, regularLessons.length - 1)).x}
            y1={routePoint(Math.max(0, regularLessons.length - 1)).y}
            x2={layout.bossX}
            y2={layout.bossY}
            stroke="rgba(255, 155, 74, 0.7)"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        </svg>

        {regularLessons.map((l, i) => {
          const state = lessonNodeState(l, trackLessons, completed, checks, activeLessonId);
          const p = routePoint(i);
          const labelSide = p.col < ROUTE_COLS / 2 ? 'right' : 'left';
          return (
            <div
              key={l.id}
              className={`route-node route-node--${labelSide}`}
              style={{ left: `${p.x}px`, top: `${p.y}px` }}
              role="listitem"
            >
              <button
                type="button"
                className={`route-marker ff-plate state-${state}`}
                disabled={state === 'locked'}
                onClick={() => onOpenLesson(l.id)}
                aria-current={state === 'active' ? 'step' : undefined}
                aria-label={l.title[lang]}
              >
                <span className="route-marker__num">{i + 1}</span>
                {state === 'mastered' ? <span className="route-marker__mark">✓</span> : null}
              </button>
              <span className={`route-node__title state-${state}`}>
                {state === 'locked' ? <span className="route-node__lock-glyph" aria-hidden="true">⛉</span> : null}
                {l.title[lang]}
              </span>
            </div>
          );
        })}

        <div
          className="route-boss-wrap"
          style={{ left: `${layout.bossX}px`, top: `${layout.bossY}px` }}
          role="listitem"
        >
          <article className={`route-boss-plate ff-plate reg-marks state-${bossState} campaign-node--boss campaign-node--capstone`}>
            <p className="k">
              {lang === 'en' ? 'Boss capstone' : 'Capstone jefe'}
            </p>
            <h3>{bossLesson.title[lang]}</h3>
            <p className="route-boss-plate__req">
              {isCapstone
                ? lang === 'en'
                  ? `Complete ${bossLab.steps.length} capstone steps`
                  : `${bossLab.steps.length} pasos capstone`
                : lang === 'en'
                  ? 'Clear prior nodes to unlock'
                  : 'Completa nodos previos'}
            </p>
            <p className="route-boss-plate__reward">
              +{bossLesson.xp || 0} XP · {lang === 'en' ? 'mastery badge' : 'insignia maestría'}
            </p>
            <button
              type="button"
              className="btn primary snap-focus"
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
      </div>
    </div>
  );
}