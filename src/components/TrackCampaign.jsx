import { lessonNodeState } from '../utils/missionProgress.js';
import { getLessonLab } from '../data/lessonLabs.js';

const STATE_LABEL = {
  locked: { en: 'Locked', es: 'Bloqueado' },
  next: { en: 'Next', es: 'Siguiente' },
  active: { en: 'In progress', es: 'En curso' },
  done: { en: 'Done', es: 'Hecho' },
  mastered: { en: 'Mastered', es: 'Dominado' },
};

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

  return (
    <div className="campaign-path" data-track={trackMeta.id}>
      <header className="campaign-path__head ff-plate reg-marks">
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

      <div className="campaign-grid" role="list" aria-label={lang === 'en' ? 'Lesson path' : 'Ruta de lecciones'}>
        {trackLessons.map((l, i) => {
          const state = lessonNodeState(l, trackLessons, completed, checks, activeLessonId);
          const isBoss = l.id === bossId;
          const lab = getLessonLab(l.id);
          const isCapstone = isBoss && lab?.steps?.length;
          return (
            <div
              key={l.id}
              className={`campaign-node-wrap${i % 4 === 3 ? ' campaign-node-wrap--bend' : ''}`}
              role="listitem"
            >
              {i > 0 ? <span className="campaign-connector" aria-hidden="true" /> : null}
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
                {isCapstone ? (
                  <span className="campaign-node__boss">{lang === 'en' ? 'Capstone' : 'Capstone'}</span>
                ) : null}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}