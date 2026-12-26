import { lessonNodeState } from '../utils/missionProgress.js';
import { getLessonLab } from '../data/lessonLabs.js';

const STATE_LABEL = {
  locked: { en: 'Locked', es: 'Bloqueado' },
  next: { en: 'Next', es: 'Siguiente' },
  active: { en: 'In progress', es: 'En curso' },
  done: { en: 'Done', es: 'Hecho' },
  mastered: { en: 'Mastered', es: 'Dominado' },
};

const ROUTE_COLS = 5;

function gridSlot(index) {
  const row = Math.floor(index / ROUTE_COLS);
  const posInRow = index % ROUTE_COLS;
  const col = row % 2 === 0 ? posInRow : ROUTE_COLS - 1 - posInRow;
  return { row: row + 1, col: col + 1 };
}

function connectorKind(from, to) {
  if (to.row > from.row) return 'bend-down';
  if (to.col > from.col) return 'east';
  if (to.col < from.col) return 'west';
  return 'east';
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
  if (!trackLessons.length) {
    return blueprintBlock;
  }

  const bossId = trackLessons[trackLessons.length - 1]?.id;
  const rows = Math.ceil(trackLessons.length / ROUTE_COLS);

  return (
    <div className="campaign-path campaign-path--fill" data-track={trackMeta.id}>
      <header className="campaign-path__head ff-plate reg-marks compact">
        <p className="k">
          <span className="pn">{trackMeta.icon}</span> {lang === 'en' ? 'Campaign map' : 'Mapa de campaña'}
        </p>
        <h2>{trackMeta.title[lang]}</h2>
        <p className="campaign-path__desc">{trackMeta.desc[lang]}</p>
        <details className="campaign-blueprint">
          <summary>{X.blueprintModules}</summary>
          <ol className="blueprint-modules">
            {(trackMeta.modules || []).map((m) => (
              <li key={m.en}>{m[lang]}</li>
            ))}
          </ol>
        </details>
      </header>

      <div
        className="campaign-route-canvas ff-plate reg-marks"
        role="list"
        aria-label={lang === 'en' ? 'Lesson path' : 'Ruta de lecciones'}
        style={{ '--route-rows': rows, '--route-cols': ROUTE_COLS }}
      >
        <div className="campaign-route-grid campaign-grid">
          {trackLessons.map((l, i) => {
            const state = lessonNodeState(l, trackLessons, completed, checks, activeLessonId);
            const isBoss = l.id === bossId;
            const lab = getLessonLab(l.id);
            const isCapstone = isBoss && lab?.steps?.length;
            const slot = gridSlot(i);
            const prevSlot = i > 0 ? gridSlot(i - 1) : null;
            const bend = prevSlot ? connectorKind(prevSlot, slot) : null;
            return (
              <div
                key={l.id}
                className={`campaign-node-wrap${bend ? ` campaign-node-wrap--${bend}` : ''}${isBoss ? ' campaign-node-wrap--boss' : ''}`}
                style={{
                  gridRow: slot.row,
                  gridColumn: isBoss ? `${slot.col} / span 2` : slot.col,
                }}
                role="listitem"
              >
                <button
                  type="button"
                  className={`campaign-node ff-plate reg-marks state-${state}${isBoss ? ' campaign-node--boss' : ''}${isCapstone ? ' campaign-node--capstone' : ''}`}
                  disabled={state === 'locked'}
                  onClick={() => onOpenLesson(l.id)}
                  aria-current={state === 'active' ? 'step' : undefined}
                >
                  <span className="campaign-node__idx">{String(i + 1).padStart(2, '0')}</span>
                  <span className="campaign-node__title">{l.title[lang]}</span>
                  <span className="campaign-node__state">{STATE_LABEL[state][lang]}</span>
                  {state === 'mastered' ? <span className="campaign-node__mark" aria-hidden="true">✓</span> : null}
                  {isCapstone ? (
                    <span className="campaign-node__boss">{lang === 'en' ? 'Boss capstone' : 'Capstone jefe'}</span>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}