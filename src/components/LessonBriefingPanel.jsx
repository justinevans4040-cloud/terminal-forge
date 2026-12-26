import { useState } from 'react';

export default function LessonBriefingPanel({
  lang,
  lesson,
  X,
  renderLinkedText,
  lessonSymbolId,
  openSymbol,
}) {
  const [tab, setTab] = useState('understand');

  return (
    <div className="briefing-plate flagship-surface lesson-learn lesson-briefing-cards">
      <div className="lesson-tab-pills" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'understand'}
          className={`lesson-tab-pill flagship-pill snap-focus${tab === 'understand' ? ' is-on' : ''}`}
          onClick={() => setTab('understand')}
        >
          {lang === 'en' ? 'Understand' : 'Entender'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'examples'}
          className={`lesson-tab-pill flagship-pill snap-focus${tab === 'examples' ? ' is-on' : ''}`}
          onClick={() => setTab('examples')}
        >
          {lang === 'en' ? 'Examples' : 'Ejemplos'}
        </button>
      </div>

      {tab === 'understand' ? (
        <article className="lesson-step card flagship-surface lesson-body-copy">
          <section>
            <h4 className="lesson-section-k">{X.what}</h4>
            <p>{renderLinkedText(lesson.what[lang], `${lesson.id}-what`)}</p>
          </section>
          <section>
            <h4 className="lesson-section-k">{X.why}</h4>
            <p>{renderLinkedText(lesson.why[lang], `${lesson.id}-why`)}</p>
          </section>
          <section>
            <h4 className="lesson-section-k">{X.where}</h4>
            <p>{renderLinkedText(lesson.where[lang], `${lesson.id}-where`)}</p>
          </section>
          <section>
            <h4 className="lesson-section-k">{X.platforms}</h4>
            <ul className="platform-list">
              <li>
                <strong>{X.windows}:</strong> {renderLinkedText(lesson.platforms.windows[lang], `${lesson.id}-windows`)}
              </li>
              <li>
                <strong>{X.linux}:</strong> {renderLinkedText(lesson.platforms.linux[lang], `${lesson.id}-linux`)}
              </li>
              <li>
                <strong>{X.termux}:</strong> {renderLinkedText(lesson.platforms.termux[lang], `${lesson.id}-termux`)}
              </li>
            </ul>
          </section>
        </article>
      ) : (
        <article className="lesson-step card flagship-surface lesson-body-copy">
          <section>
            <h4 className="lesson-section-k">{X.breakdown}</h4>
            <div className="breakdown">
              {lesson.breakdown.map((b) => (
                <div key={b.part} className="break-row">
                  <code className="cmd-chip">{b.part}</code>
                  <span>{renderLinkedText(b.meaning[lang], `${lesson.id}-break-${b.part}`)}</span>
                </div>
              ))}
            </div>
            <button type="button" className="btn flagship-pill snap-focus" onClick={() => openSymbol(lessonSymbolId)}>
              {X.openSymbols}
            </button>
            <p className="symbols-jump-hint">{X.openSymbolsHint}</p>
          </section>
          <section className="twin">
            <div>
              <h4 className="lesson-section-k">{X.example}</h4>
              <pre className="code flagship-code-well">{lesson.example}</pre>
            </div>
            <div>
              <h4 className="lesson-section-k">{X.expected}</h4>
              <pre className="code flagship-code-well">{lesson.expectedOutput}</pre>
            </div>
          </section>
          <section>
            <h4 className="lesson-section-k">{X.mistakes}</h4>
            <ul>
              {lesson.mistakes.map((m) => (
                <li key={m.en}>{renderLinkedText(m[lang], `${lesson.id}-mistake-${m.en}`)}</li>
              ))}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}