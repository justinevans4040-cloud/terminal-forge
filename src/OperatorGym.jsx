import { useEffect, useMemo, useRef, useState } from 'react';
import { LOST_BRIEF } from './data/missions/lostBrief.js';
import { createLabSession, runLabCommand } from './lab/shell.js';

/**
 * Operator Gym — one mission owns the screen.
 * Real simulated filesystem. Win = machine state fixed + verified.
 */
export default function OperatorGym({ lang, onExit }) {
  const mission = LOST_BRIEF;
  const [session, setSession] = useState(() => createLabSession(mission));
  const [lines, setLines] = useState(() => [
    {
      kind: 'sys',
      text:
        lang === 'en'
          ? 'Operator Gym · safe simulated machine · nothing here touches your real disk'
          : 'Operator Gym · máquina simulada segura · nada aquí toca tu disco real',
    },
  ]);
  const [input, setInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [won, setWon] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const prompt = useMemo(() => {
    const short =
      session.cwd === session.home ? '~' : session.cwd.replace(session.home, '~');
    return `justi@justinlenovo:${short}$`;
  }, [session.cwd, session.home]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [lines, won]);

  useEffect(() => {
    if (started) inputRef.current?.focus();
  }, [started]);

  function resetMission() {
    setSession(createLabSession(mission));
    setLines([
      {
        kind: 'sys',
        text:
          lang === 'en'
            ? 'Mission reset. Same mess. Same stakes.'
            : 'Misión reiniciada. El mismo lío. Lo mismo en juego.',
      },
    ]);
    setInput('');
    setHintLevel(0);
    setWon(false);
  }

  function revealHint() {
    if (hintLevel >= mission.hints.length) return;
    const next = hintLevel + 1;
    setHintLevel(next);
    setLines((prev) => [
      ...prev,
      {
        kind: 'hint',
        text: `${lang === 'en' ? 'Hint' : 'Pista'} ${next}/${mission.hints.length}: ${mission.hints[hintLevel][lang]}`,
      },
    ]);
  }

  function submit() {
    if (won) return;
    const command = input;
    setInput('');
    setLines((prev) => [...prev, { kind: 'in', text: `${prompt} ${command}` }]);

    // mutate session in place then clone flags into new state object
    const result = runLabCommand(session, mission, command, lang);
    setSession({
      ...session,
      cwd: session.cwd,
      oldpwd: session.oldpwd,
      root: session.root,
      flags: { ...session.flags },
      commandCount: session.commandCount,
    });

    if (result.output === '__CLEAR__') {
      setLines([{ kind: 'sys', text: lang === 'en' ? 'Screen cleared.' : 'Pantalla limpia.' }]);
      return;
    }

    if (result.output) {
      setLines((prev) => [...prev, { kind: result.ok ? 'out' : 'err', text: result.output }]);
    }

    if (result.won) {
      setWon(true);
      setLines((prev) => [
        ...prev,
        { kind: 'win', text: mission.success[lang] },
        {
          kind: 'sys',
          text:
            lang === 'en'
              ? `Cleared in ${session.commandCount} command${session.commandCount === 1 ? '' : 's'}. Skills used: orient · search · move · verify (Tracks 1–4 material, under pressure).`
              : `Resuelto en ${session.commandCount} comando${session.commandCount === 1 ? '' : 's'}. Skills: orientar · buscar · mover · verificar (material Tracks 1–4, bajo presión).`,
        },
      ]);
    }
  }

  if (!started) {
    return (
      <div className="gym gym-briefing">
        <header className="gym-top">
          <button type="button" className="back-btn" onClick={onExit}>
            ← {lang === 'en' ? 'Hub' : 'Inicio'}
          </button>
          <div className="gym-brand">
            <span className="eyebrow">Operator Gym</span>
            <h1>{mission.title[lang]}</h1>
          </div>
        </header>

        <main className="gym-brief-main">
          <p className="gym-stakes">{mission.stakes[lang]}</p>
          <pre className="gym-brief-body">{mission.briefing[lang]}</pre>
          <ul className="gym-obj-preview">
            {mission.objectives.map((o) => (
              <li key={o.id}>{o[lang]}</li>
            ))}
          </ul>
          <div className="gym-brief-actions">
            <button type="button" className="btn primary gym-start" onClick={() => setStarted(true)}>
              {lang === 'en' ? 'Enter the machine' : 'Entrar a la máquina'} →
            </button>
            <p className="gym-safe">
              {lang === 'en'
                ? 'Safe simulation. Your real files are untouched.'
                : 'Simulación segura. Tus archivos reales no se tocan.'}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="gym gym-live">
      <header className="gym-top">
        <button type="button" className="back-btn" onClick={onExit}>
          ← {lang === 'en' ? 'Hub' : 'Inicio'}
        </button>
        <div className="gym-brand">
          <span className="eyebrow">Operator Gym</span>
          <h1>{mission.title[lang]}</h1>
        </div>
        <div className="gym-top-actions">
          <button type="button" className="btn" onClick={revealHint} disabled={hintLevel >= mission.hints.length || won}>
            {lang === 'en' ? 'Hint' : 'Pista'}
          </button>
          <button type="button" className="btn" onClick={resetMission}>
            {lang === 'en' ? 'Reset' : 'Reiniciar'}
          </button>
        </div>
      </header>

      <div className="gym-layout">
        <aside className="gym-rail">
          <h2>{lang === 'en' ? 'Objectives' : 'Objetivos'}</h2>
          <ul className="gym-objectives">
            {mission.objectives.map((o) => {
              const done = !!session.flags[o.flag];
              return (
                <li key={o.id} className={done ? 'done' : ''}>
                  <span aria-hidden="true">{done ? '✓' : '○'}</span>
                  {o[lang]}
                </li>
              );
            })}
          </ul>
          <p className="gym-rail-note">
            {lang === 'en'
              ? 'Win condition: file restored to Desktop/client-alpha/ AND you read it there. Typing alone is not enough.'
              : 'Condición de victoria: archivo restaurado en Desktop/client-alpha/ Y lo lees ahí. Solo teclear no basta.'}
          </p>
        </aside>

        <section className="gym-term" onClick={() => inputRef.current?.focus()}>
          <div className="gym-term-scroll">
            {lines.map((line, idx) => (
              <pre key={`${idx}-${line.kind}`} className={`gym-line ${line.kind}`}>
                {line.text}
              </pre>
            ))}
            <div ref={bottomRef} />
          </div>

          {!won && (
            <form
              className="gym-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <span className="gym-prompt">{prompt}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-label={lang === 'en' ? 'Command' : 'Comando'}
              />
            </form>
          )}

          {won && (
            <div className="gym-win-bar">
              <strong>{lang === 'en' ? 'Mission complete' : 'Misión completa'}</strong>
              <button type="button" className="btn" onClick={resetMission}>
                {lang === 'en' ? 'Run it again' : 'Repetir'}
              </button>
              <button type="button" className="btn primary" onClick={onExit}>
                {lang === 'en' ? 'Back to hub' : 'Volver al inicio'}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
