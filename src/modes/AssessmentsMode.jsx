import { useMemo, useState } from 'react';
import { TRACKS } from '../data/curriculum.js';
import { bankQuestionsForTrack } from '../data/assessmentBanks.js';
import { CERTIFICATION_EXAM, CERTIFICATION_PASS_PCT } from '../data/certificationExam.js';
import { MODE_COPY } from '../data/modeCopy.js';
import { shuffledCheck } from '../utils/checkShuffle.js';
import ToolPageHeader from '../components/ToolPageHeader.jsx';
import RubberStamp from '../effects/RubberStamp.jsx';

export default function AssessmentsMode({ lang, scores, onSaveScore, onOpenLesson, onPass }) {
  const C = MODE_COPY.assessments;
  const [trackId, setTrackId] = useState(1);
  const [certMode, setCertMode] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [lastScore, setLastScore] = useState(null);
  const [stamp, setStamp] = useState({ show: false, text: '' });

  const questions = useMemo(
    () => (certMode ? CERTIFICATION_EXAM : bankQuestionsForTrack(trackId)),
    [trackId, certMode],
  );

  const checksById = useMemo(
    () =>
      Object.fromEntries(
        questions.map((q) => [
          q.certId || q.id,
          shuffledCheck(q.certId || q.id, {
            question: q.question,
            choices: q.choices,
            answer: q.answer,
            explain: q.explain,
          }),
        ]),
      ),
    [questions],
  );

  const saved = scores?.[trackId];

  function submit() {
    let right = 0;
    questions.forEach((q) => {
      const qid = q.certId || q.id;
      if (answers[qid] === checksById[qid].answer) right += 1;
    });
    const total = questions.length;
    const pct = total ? Math.round((right / total) * 100) : 0;
    setLastScore({ right, total, pct });
    setSubmitted(true);
    onSaveScore(trackId, { right, total, pct, at: Date.now() });
    const passBar = certMode ? CERTIFICATION_PASS_PCT : 80;
    if (pct >= passBar) {
      setStamp({
        show: true,
        text: lang === 'en' ? `PASS ${pct}%` : `APTO ${pct}%`,
      });
      onPass?.({ pct, right, total });
    }
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
    setLastScore(null);
    setStamp({ show: false, text: '' });
  }

  const missed = submitted
    ? questions.filter((q) => answers[q.certId || q.id] !== checksById[q.certId || q.id].answer)
    : [];

  return (
    <div className="mode-page mode-page--viewport certification-deck">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      <section className="ff-plate reg-marks certification-hero">
        <p className="k">
          <span className="pn">CERT</span> {lang === 'en' ? 'Operator certification' : 'Certificación operador'}
        </p>
        <h2>{lang === 'en' ? 'Prove the track, earn the stamp' : 'Demuestra el track, gana el sello'}</h2>
        <p className="certification-hero__sub">
          {lang === 'en'
            ? `Pass at ${CERTIFICATION_PASS_PCT}% on the full exam, or drill one track at a time.`
            : `Aprueba con ${CERTIFICATION_PASS_PCT}% el examen completo o practica track a track.`}
        </p>
      </section>
      <div className="project-picker certification-picker">
        <button
          type="button"
          className={`btn${certMode ? ' primary' : ''}`}
          onClick={() => {
            setCertMode(true);
            reset();
          }}
        >
          {lang === 'en' ? 'Certification exam' : 'Examen de certificación'}
        </button>
        {TRACKS.filter((t) => bankQuestionsForTrack(t.id).length > 0).map((t) => (
          <button
            key={t.id}
            type="button"
            className={`btn${!certMode && t.id === trackId ? ' primary' : ''}`}
            onClick={() => {
              setCertMode(false);
              setTrackId(t.id);
              reset();
            }}
          >
            {t.title[lang]}
          </button>
        ))}
      </div>
      {saved ? (
        <p className="dim-line">
          {C.saved[lang]}: {saved.pct}% ({saved.right}/{saved.total})
        </p>
      ) : null}
      <section className="ff-plate reg-marks mode-panel assessment-panel">
        {!submitted ? (
          <>
            {questions.map((q) => {
              const qid = q.certId || q.id;
              const display = checksById[qid];
              return (
                <article key={qid} className="assessment-q">
                  <h4>{qid}</h4>
                  <p>{q.question[lang]}</p>
                  <div className="choices">
                    {display.choices.map((c, idx) => (
                      <button
                        key={c.en}
                        type="button"
                        className={`choice${answers[qid] === idx ? ' picked' : ''}`}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qid]: idx }))}
                      >
                        {c[lang]}
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
            <button type="button" className="btn primary" onClick={submit} disabled={questions.some((q) => answers[q.certId || q.id] === undefined)}>
              {C.submit[lang]}
            </button>
          </>
        ) : (
          <div className="assessment-results">
            <RubberStamp
              embedded
              show={stamp.show}
              variant="pass"
              text={stamp.text}
              onDone={() => setStamp({ show: false, text: '' })}
            />
            <h3>
              {lastScore.right}/{lastScore.total} · {lastScore.pct}%
            </h3>
            {missed.length > 0 ? (
              <section className="assessment-review">
                <h4>{lang === 'en' ? 'Review missed questions' : 'Revisa preguntas fallidas'}</h4>
                <ul className="assessment-missed-list">
                  {missed.map((q) => {
                    const display = checksById[q.id];
                    const picked = answers[q.id];
                    const correctIdx = display.answer;
                    return (
                      <li key={q.id} className="assessment-missed-item">
                        <strong>{q.id}</strong>
                        <p>{q.question[lang]}</p>
                        {picked !== undefined ? (
                          <p className="dim-line">
                            {lang === 'en' ? 'Your answer:' : 'Tu respuesta:'}{' '}
                            <span className="assessment-wrong">{display.choices[picked]?.[lang]}</span>
                          </p>
                        ) : null}
                        <p>
                          {lang === 'en' ? 'Correct:' : 'Correcta:'}{' '}
                          <span className="assessment-right">{display.choices[correctIdx]?.[lang]}</span>
                        </p>
                        <button
                          type="button"
                          className="btn linkish"
                          onClick={() => onOpenLesson(q.lessonId || q.id, trackId)}
                        >
                          {lang === 'en' ? 'Open lesson' : 'Abrir lección'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : (
              <p>{lang === 'en' ? 'No missed questions — clean run.' : 'Sin preguntas fallidas — intento limpio.'}</p>
            )}
            <button type="button" className="btn" onClick={reset}>
              {C.retake[lang]}
            </button>
            <button type="button" className="btn" onClick={() => onOpenLesson(questions[0].id, trackId)}>
              {lang === 'en' ? 'Review first lesson' : 'Revisar primera lección'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}