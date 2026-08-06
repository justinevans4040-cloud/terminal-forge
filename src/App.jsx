import { useEffect, useMemo, useState } from 'react';
import { TRACKS, STR, LESSONS, lessonsForTrack, allLessons } from './data/curriculum.js';
import { loadState, saveState } from './utils/storage.js';
import { matchCommand } from './utils/commands.js';
import SymbolIndex from './SymbolIndex.jsx';
import { SYMBOLS, TERM_LINKS } from './data/symbols.js';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const QUICK_PATH_IDS = ['t1-prompt', 't1-pwd', 't2-cd', 't2-ls'];

export default function App() {
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState('en');
  const [completed, setCompleted] = useState(() => new Set());
  const [checks, setChecks] = useState(() => new Set());
  const [onboarded, setOnboarded] = useState(false);
  const [userName, setUserName] = useState('');
  const [mode, setMode] = useState('lessons');
  const [definitionMode, setDefinitionMode] = useState('full');
  const [symbolFocus, setSymbolFocus] = useState(null);
  const [trackId, setTrackId] = useState(1);
  const [lessonId, setLessonId] = useState(LESSONS[0].id);
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const [showTarget, setShowTarget] = useState(false);
  const [practiceOk, setPracticeOk] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [onboardLang, setOnboardLang] = useState('en');
  const [checkChoice, setCheckChoice] = useState(null);
  const [checkMsg, setCheckMsg] = useState('');
  const [openTermKey, setOpenTermKey] = useState(null);

  const X = STR[lang];
  const trackLessons = useMemo(() => lessonsForTrack(trackId), [trackId]);
  const lesson = LESSONS.find((l) => l.id === lessonId) || trackLessons[0];
  const trackMeta = TRACKS.find((t) => t.id === trackId) || TRACKS[0];
  const total = allLessons().length;
  const pct = Math.round((completed.size / total) * 100);
  const li = Math.max(0, trackLessons.findIndex((l) => l.id === lesson.id));
  const quickLessons = useMemo(
    () => QUICK_PATH_IDS.map((id) => LESSONS.find((l) => l.id === id)).filter(Boolean),
    [],
  );
  const nextQuickIndex = quickLessons.findIndex((x) => !completed.has(x.id));
  const nextQuickLesson = nextQuickIndex >= 0 ? quickLessons[nextQuickIndex] : null;
  const quickDone = nextQuickIndex === -1;
  const trackDone = useMemo(() => {
    const out = new Map();
    TRACKS.forEach((t) => {
      const tl = lessonsForTrack(t.id);
      out.set(
        t.id,
        tl.length > 0 && tl.every((l) => completed.has(l.id)),
      );
    });
    return out;
  }, [completed]);
  const levels = [
    { id: 'brave', label: 'The Brave', earned: !!trackDone.get(1) },
    { id: 'strong', label: 'The Strong', earned: !!trackDone.get(2) },
    { id: 'proud', label: 'The Proud', earned: !!trackDone.get(3) },
  ];

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setLang(saved.lang);
      setCompleted(new Set(saved.completed));
      setChecks(new Set(saved.checks || []));
      setOnboarded(saved.onboarded);
      setUserName(saved.userName);
      if (saved.mode === 'symbols' || saved.mode === 'lessons') setMode(saved.mode);
      if (saved.definitionMode) setDefinitionMode(saved.definitionMode);
      if (saved.trackId) setTrackId(saved.trackId);
      if (saved.lessonId && LESSONS.some((l) => l.id === saved.lessonId)) {
        setLessonId(saved.lessonId);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveState({
      lang,
      completed: [...completed],
      checks: [...checks],
      onboarded,
      userName,
      mode,
      definitionMode,
      trackId,
      lessonId: lesson.id,
    });
  }, [ready, lang, completed, checks, onboarded, userName, mode, definitionMode, trackId, lesson.id]);

  useEffect(() => {
    if (!ready || !onboarded || !lesson) return;
    setCommand('');
    setOutput(
      lang === 'en'
        ? 'Type your answer in the lab, then Run command.'
        : 'Escribe tu respuesta en el laboratorio y pulsa Ejecutar.',
    );
    setStatus(completed.has(lesson.id) ? X.completed : '');
    setHintOpen(false);
    setShowTarget(false);
    setPracticeOk(completed.has(lesson.id));
    setCheckChoice(null);
    setCheckMsg(checks.has(lesson.id) ? (lang === 'en' ? 'Check passed.' : 'Comprobación superada.') : '');
    setOpenTermKey(null);
  }, [ready, onboarded, lesson?.id, lang, completed, checks, X.completed]);

  useEffect(() => {
    function closeOnOutsideClick() {
      setOpenTermKey(null);
    }
    function closeOnEsc(event) {
      if (event.key === 'Escape') {
        setOpenTermKey(null);
      }
    }
    window.addEventListener('click', closeOnOutsideClick);
    window.addEventListener('keydown', closeOnEsc);
    return () => {
      window.removeEventListener('click', closeOnOutsideClick);
      window.removeEventListener('keydown', closeOnEsc);
    };
  }, []);

  const greeting = useMemo(() => {
    if (!userName.trim()) return null;
    return lang === 'en' ? `Welcome back, ${userName.trim()}.` : `Bienvenido de nuevo, ${userName.trim()}.`;
  }, [userName, lang]);

  const symbolById = useMemo(() => new Map(SYMBOLS.map((s) => [s.id, s])), []);

  const termEngine = useMemo(() => {
    const lookup = new Map();
    const terms = [];
    TERM_LINKS.forEach((link) => {
      (link.terms[lang] || []).forEach((term) => {
        const key = term.toLowerCase();
        if (!lookup.has(key)) {
          lookup.set(key, link);
          terms.push(term);
        }
      });
    });
    terms.sort((a, b) => b.length - a.length);
    const pattern = terms.map((term) => escapeRegExp(term)).join('|');
    const regex = pattern ? new RegExp(`\\b(${pattern})\\b`, 'gi') : null;
    return { regex, lookup };
  }, [lang]);

  function openSymbol(symbolId) {
    setSymbolFocus(symbolId);
    setMode('symbols');
    setOpenTermKey(null);
  }

  function jumpToQuickStep() {
    if (!nextQuickLesson) return;
    setOpenTermKey(null);
    setMode('lessons');
    setTrackId(nextQuickLesson.track);
    setLessonId(nextQuickLesson.id);
  }

  function renderLinkedText(text, blockKey, interactive = true) {
    if (definitionMode === 'off' || !termEngine.regex) return text;
    const source = String(text || '');
    const parts = [];
    const re = new RegExp(termEngine.regex.source, 'gi');
    let lastIndex = 0;
    let hit = null;
    while ((hit = re.exec(source)) !== null) {
      const found = hit[0];
      const link = termEngine.lookup.get(found.toLowerCase());
      const start = hit.index;
      const end = start + found.length;
      if (start > lastIndex) {
        parts.push(source.slice(lastIndex, start));
      }
      if (!link || !interactive) {
        parts.push(found);
      } else {
        const symbol = symbolById.get(link.symbolId);
        if (!symbol) {
          // Broken link — never invent a destination; show plain text only.
          parts.push(found);
          lastIndex = end;
          continue;
        }
        const termKey = `${blockKey}-${start}-${found.toLowerCase()}`;
        const title = symbol.name?.[lang] || found;
        const plain = symbol.plain?.[lang] || link.short?.[lang] || found;
        const why = symbol.why?.[lang] || '';
        const shortHint = link.short?.[lang] || plain;
        parts.push(
          <span key={termKey} className="term-wrap">
            <button
              type="button"
              className="term-link"
              onClick={(e) => {
                e.stopPropagation();
                setOpenTermKey((prev) => (prev === termKey ? null : termKey));
              }}
            >
              {found}
              <sup className="term-cue" aria-hidden="true">
                ?
              </sup>
            </button>
            {openTermKey === termKey && (
              <span className={`term-bubble term-bubble-${definitionMode}`}>
                {definitionMode === 'full' ? (
                  <>
                    <strong className="term-bubble-title">{title}</strong>
                    <span className="term-bubble-plain">{plain}</span>
                    {why ? (
                      <span className="term-bubble-why">
                        <small>{X.termWhyLabel}</small>
                        {why}
                      </span>
                    ) : null}
                  </>
                ) : (
                  <span className="term-bubble-plain">{shortHint}</span>
                )}
                <button
                  type="button"
                  className="term-open-index"
                  onClick={(e) => {
                    e.stopPropagation();
                    openSymbol(symbol.id);
                  }}
                >
                  {X.termOpenIndex}
                </button>
              </span>
            )}
          </span>,
        );
      }
      lastIndex = end;
    }
    if (lastIndex < source.length) {
      parts.push(source.slice(lastIndex));
    }
    return parts;
  }

  function selectTrack(id) {
    setTrackId(id);
    const first = lessonsForTrack(id)[0];
    if (first) setLessonId(first.id);
  }

  function runCommand() {
    const result = matchCommand(command, lesson.practice.accept, lang);
    if (result.ok) {
      setOutput(lesson.practice.output + (result.note ? `\n\n${result.note}` : ''));
      setStatus(result.exact ? X.correct : X.altOk);
      setPracticeOk(true);
    } else {
      setOutput(result.note || X.try);
      setStatus(X.try);
      setPracticeOk(false);
    }
  }

  function submitCheck(idx) {
    setCheckChoice(idx);
    if (idx === lesson.check.answer) {
      setChecks((prev) => new Set(prev).add(lesson.id));
      setCheckMsg(lang === 'en' ? 'Correct — knowledge check passed.' : 'Correcto — comprobación superada.');
    } else {
      setCheckMsg(lang === 'en' ? 'Not yet — re-read the lesson and try again.' : 'Todavía no — relee la lección e inténtalo.');
    }
  }

  function markDone() {
    if (!practiceOk) {
      setStatus(lang === 'en' ? 'Complete the practice lab first.' : 'Completa primero el laboratorio.');
      return;
    }
    if (!checks.has(lesson.id)) {
      setStatus(lang === 'en' ? 'Pass the knowledge check first.' : 'Supera primero la comprobación.');
      return;
    }
    setCompleted((prev) => new Set(prev).add(lesson.id));
    setStatus(X.completed);
  }

  function goNext() {
    const idx = trackLessons.findIndex((l) => l.id === lesson.id);
    if (idx >= 0 && idx < trackLessons.length - 1) {
      setLessonId(trackLessons[idx + 1].id);
      return;
    }
    const tIdx = TRACKS.findIndex((t) => t.id === trackId);
    if (tIdx >= 0 && tIdx < TRACKS.length - 1) {
      selectTrack(TRACKS[tIdx + 1].id);
    }
  }

  function finishOnboard() {
    setLang(onboardLang);
    setUserName(nameInput.trim());
    setOnboarded(true);
  }

  if (!ready || !lesson) {
    return <div className="boot">Terminal Forge</div>;
  }

  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <div className="mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M10 13h44v38H10z" stroke="#67f52f" strokeWidth="3" />
              <path d="M18 23l10 9-10 9" stroke="#d9e2dc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M34 42h12" stroke="#67f52f" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <span className="eyebrow">ForgeFront Systems</span>
            <h1>Terminal Forge</h1>
          </div>
        </div>

        <p className="tag">{X.tag}</p>
        {greeting && <p className="greeting">{greeting}</p>}

        <button type="button" className="lang" onClick={() => setLang((l) => (l === 'en' ? 'es' : 'en'))}>
          {lang === 'en' ? 'Español' : 'English'}
        </button>
        <label className="defs-label">
          {X.defsLabel}
          <select
            className="defs"
            value={definitionMode}
            onChange={(e) => {
              setDefinitionMode(e.target.value);
              setOpenTermKey(null);
            }}
          >
            <option value="full">{X.defsFull}</option>
            <option value="light">{X.defsLight}</option>
            <option value="off">{X.defsOff}</option>
          </select>
        </label>

        <div className="mode-switch" role="tablist" aria-label="Main mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'lessons'}
            className={mode === 'lessons' ? 'active' : ''}
            onClick={() => {
              setOpenTermKey(null);
              setMode('lessons');
            }}
          >
            {X.modeLessons}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'symbols'}
            className={mode === 'symbols' ? 'active' : ''}
            onClick={() => {
              setSymbolFocus(null);
              setMode('symbols');
            }}
          >
            {X.modeSymbols}
          </button>
        </div>

        <div className="progress">
          <div className="row">
            <span>{X.progress}</span>
            <strong>{pct}%</strong>
          </div>
          <div className="bar" aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </div>
          <div className="row">
            <span>{X.complete}</span>
            <strong>
              {completed.size} / {total}
            </strong>
          </div>
        </div>

        <div className="quick-path">
          <div className="quick-path-head">
            <strong>{X.quickTitle}</strong>
            <small>{X.quickSub}</small>
          </div>
          {!quickDone && nextQuickLesson && (
            <>
              <p className="quick-path-step">
                {X.quickStep} {nextQuickIndex + 1}/{quickLessons.length} · {nextQuickLesson.title[lang]}
              </p>
              <button type="button" className="btn quick-path-btn" onClick={jumpToQuickStep}>
                {nextQuickIndex === 0 ? X.quickStart : X.quickContinue}
              </button>
            </>
          )}
          {quickDone && <p className="quick-path-step">{X.quickDone}</p>}
          <p className="quick-path-safety">{X.quickSafety}</p>
        </div>

        <div className="level-strip">
          <div className="level-strip-head">{X.levelsTitle}</div>
          {levels.map((lv) => (
            <div key={lv.id} className={`level-row${lv.earned ? ' earned' : ''}`}>
              <span>{lv.label}</span>
              <b>{lv.earned ? X.levelEarned : X.levelLocked}</b>
            </div>
          ))}
        </div>

        <div className="hint-box">{X.safe}</div>
      </aside>

      <main>
        <section className="hero">
          <div>
            <span className="eyebrow">{X.training}</span>
            <h2>{mode === 'symbols' ? X.symbolsTitle : X.headline}</h2>
            <p>{mode === 'symbols' ? X.symbolsSub : X.sub}</p>
          </div>
          <div className="seal" aria-hidden="true">
            TF
          </div>
        </section>

        {mode === 'symbols' ? (
          <SymbolIndex lang={lang} X={X} focusId={symbolFocus} />
        ) : (
        <section className="grid">
          <div className="panel">
            <div className="panel-head">
              <h3>{X.paths}</h3>
              <span>{TRACKS.length}</span>
            </div>
            <div className="modules">
              {TRACKS.map((t) => {
                const tl = lessonsForTrack(t.id);
                const done = tl.every((l) => completed.has(l.id));
                const doneCount = tl.filter((l) => completed.has(l.id)).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`module${t.id === trackId ? ' active' : ''}${done ? ' done' : ''}`}
                    onClick={() => selectTrack(t.id)}
                  >
                    <span className="ico">{t.icon}</span>
                    <span>
                      <b>{t.title[lang]}</b>
                      <small>
                        {t.desc[lang]} · {doneCount}/{tl.length}
                      </small>
                    </span>
                    <span aria-hidden="true">{done ? '✓' : '›'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel lesson-panel">
            <div className="panel-head">
              <h3>{trackMeta.title[lang]}</h3>
              <span>
                {trackLessons.length} {X.lessons}
              </span>
            </div>
            <div className="lesson-wrap">
              <div className="tabs" role="tablist">
                {trackLessons.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    role="tab"
                    aria-selected={x.id === lesson.id}
                    className={`tab${x.id === lesson.id ? ' active' : ''}`}
                    onClick={() => setLessonId(x.id)}
                  >
                    {(completed.has(x.id) ? '✓ ' : '') + x.title[lang]}
                  </button>
                ))}
              </div>

              <article className="lesson">
                <span className="eyebrow">{X.teach}</span>
                <h3>{lesson.title[lang]}</h3>
                <p className="subtitle">{lesson.subtitle[lang]}</p>
                <div className="meta-pills">
                  <span>{lesson.minutes} min</span>
                  <span>+{lesson.xp} XP</span>
                  <span>
                    {li + 1}/{trackLessons.length}
                  </span>
                </div>

                <section className="card">
                  <h4>{X.what}</h4>
                  <p>{renderLinkedText(lesson.what[lang], `${lesson.id}-what`)}</p>
                </section>
                <section className="card">
                  <h4>{X.why}</h4>
                  <p>{renderLinkedText(lesson.why[lang], `${lesson.id}-why`)}</p>
                </section>
                <section className="card">
                  <h4>{X.where}</h4>
                  <p>{renderLinkedText(lesson.where[lang], `${lesson.id}-where`)}</p>
                </section>

                <section className="card">
                  <h4>{X.platforms}</h4>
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

                <section className="card">
                  <h4>{X.breakdown}</h4>
                  <div className="breakdown">
                    {lesson.breakdown.map((b) => (
                      <div key={b.part} className="break-row">
                        <code>{b.part}</code>
                        <span>{renderLinkedText(b.meaning[lang], `${lesson.id}-break-${b.part}`)}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn symbols-jump"
                    onClick={() => {
                      setSymbolFocus('dollar-prompt');
                      setMode('symbols');
                    }}
                  >
                    {X.openSymbols}
                  </button>
                  <p className="symbols-jump-hint">{X.openSymbolsHint}</p>
                </section>

                <section className="card twin">
                  <div>
                    <h4>{X.example}</h4>
                    <pre className="code">{lesson.example}</pre>
                  </div>
                  <div>
                    <h4>{X.expected}</h4>
                    <pre className="code">{lesson.expectedOutput}</pre>
                  </div>
                </section>

                <section className="card">
                  <h4>{X.mistakes}</h4>
                  <ul>
                    {lesson.mistakes.map((m) => (
                      <li key={m.en}>{renderLinkedText(m[lang], `${lesson.id}-mistake-${m.en}`)}</li>
                    ))}
                  </ul>
                </section>

                <section className="card practice-card">
                  <h4>{X.practice}</h4>
                  <p>{renderLinkedText(lesson.practice.prompt[lang], `${lesson.id}-practice-prompt`)}</p>
                  <p className="target-line">
                    <strong>{X.target}:</strong>{' '}
                    {showTarget ? <code>{lesson.example}</code> : <em>•••••</em>}
                    <button type="button" className="linkish" onClick={() => setShowTarget((v) => !v)}>
                      {showTarget ? X.hide : X.reveal}
                    </button>
                  </p>

                  <div className="terminal">
                    <div className="termbar">
                      <span className="dot" />
                      <span className="dot" />
                      <span className="dot" />
                      <span className="host">forge@lab:~</span>
                    </div>
                    <div className="termbody">
                      <div className="prompt">
                        <b>$</b>
                        <input
                          value={command}
                          onChange={(e) => setCommand(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') runCommand();
                          }}
                          spellCheck={false}
                          autoComplete="off"
                          aria-label={X.run}
                          placeholder={lang === 'en' ? 'Type command…' : 'Escribe el comando…'}
                        />
                      </div>
                      <pre>{output}</pre>
                    </div>
                  </div>

                  <div className="actions">
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        setCommand('');
                        setOutput('');
                        setStatus('');
                        setPracticeOk(false);
                      }}
                    >
                      {X.reset}
                    </button>
                    <button type="button" className="btn" onClick={() => setHintOpen((v) => !v)}>
                      {X.hint}
                    </button>
                    <button type="button" className="btn" onClick={runCommand}>
                      {X.run}
                    </button>
                    <button type="button" className="btn primary" onClick={markDone}>
                      {X.done}
                    </button>
                    <span className="status">{status}</span>
                  </div>
                  {hintOpen && <p className="hint-text">{renderLinkedText(lesson.practice.hint[lang], `${lesson.id}-practice-hint`)}</p>}
                </section>

                <section className="card">
                  <h4>{X.check}</h4>
                  <p>{renderLinkedText(lesson.check.question[lang], `${lesson.id}-check-question`)}</p>
                  <div className="choices">
                    {lesson.check.choices.map((c, idx) => (
                      <button
                        key={c.en}
                        type="button"
                        className={`choice${checkChoice === idx ? ' picked' : ''}`}
                        onClick={() => submitCheck(idx)}
                      >
                        {renderLinkedText(c[lang], `${lesson.id}-choice-${idx}`, false)}
                      </button>
                    ))}
                  </div>
                  {checkMsg && <p className="check-msg">{checkMsg}</p>}
                </section>

                <div className="actions bottom">
                  <button type="button" className="btn primary" onClick={goNext}>
                    {X.next} →
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>
        )}

        <footer className="ff-footer">
          <a className="ff-footer-btn" href="https://justinevans4040-cloud.github.io/wakecodex/forgefront-systems/terminal-forge.html" target="_blank" rel="noreferrer">
            <span>{X.forgeBy}</span>
          </a>
        </footer>
      </main>

      {!onboarded && (
        <div className="onboarding">
          <div className="onboard-card">
            <div className="onboard-logo" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M10 13h44v38H10z" stroke="#67f52f" strokeWidth="3" />
                <path d="M18 23l10 9-10 9" stroke="#d9e2dc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M34 42h12" stroke="#67f52f" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="eyebrow">ENGLISH · ESPAÑOL</span>
            <h1>{STR[onboardLang].welcome}</h1>
            <p>{STR[onboardLang].welcomeSub}</p>
            <label htmlFor="name">{STR[onboardLang].namePrompt}</label>
            <input
              id="name"
              className="name-input"
              placeholder={STR[onboardLang].namePlaceholder}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <label style={{ marginTop: 16 }}>{STR[onboardLang].choose}</label>
            <div className="language-choice">
              {['en', 'es'].map((l) => (
                <button
                  key={l}
                  type="button"
                  className={onboardLang === l ? 'active' : ''}
                  onClick={() => setOnboardLang(l)}
                >
                  {l === 'en' ? 'English' : 'Español'}
                </button>
              ))}
            </div>
            <button type="button" className="btn primary start" onClick={finishOnboard}>
              {STR[onboardLang].start} →
            </button>
            <small className="privacy-line">✓ {STR[onboardLang].noAccount}</small>
          </div>
        </div>
      )}
    </div>
  );
}
