import { useEffect, useMemo, useRef, useState } from 'react';
import { createLabSession, runLabCommand } from '../lab/shell.js';
import PhosphorTrace from '../effects/PhosphorTrace.jsx';

/** Shared mission shell UI (Troubleshooting scenarios, project finales). */
export default function MissionLab({ mission, lang, onWin, compact = false }) {
  const [session, setSession] = useState(() => createLabSession(mission));
  const [lines, setLines] = useState(() => [
    {
      kind: 'sys',
      text:
        lang === 'en'
          ? 'Safe simulated machine · nothing here touches your real disk'
          : 'Máquina simulada segura · nada aquí toca tu disco real',
    },
  ]);
  const [input, setInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [won, setWon] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const prompt = useMemo(() => {
    const short = session.cwd === session.home ? '~' : session.cwd.replace(session.home, '~');
    return `justi@justinlenovo:${short}$`;
  }, [session.cwd, session.home]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [lines, won]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [mission.id]);

  function resetMission() {
    setSession(createLabSession(mission));
    setLines([
      {
        kind: 'sys',
        text: lang === 'en' ? 'Mission reset.' : 'Misión reiniciada.',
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
    const result = runLabCommand(session, mission, command, lang);
    setSession({
      ...session,
      cwd: session.cwd,
      flags: { ...session.flags },
    });
    if (result.output === '__CLEAR__') {
      setLines([{ kind: 'sys', text: lang === 'en' ? 'Screen cleared.' : 'Pantalla limpia.' }]);
      return;
    }
    if (result.output) {
      setLines((prev) => [...prev, { kind: result.ok ? 'out' : 'err', text: result.output }]);
    }
    if (result.won && !won) {
      setWon(true);
      setLines((prev) => [...prev, { kind: 'win', text: mission.success[lang] }]);
      onWin?.(mission);
    }
  }

  return (
    <div className={`mission-lab${compact ? ' compact' : ''}`}>
      <div className="mission-lab-side ff-plate reg-marks">
        <h4>{lang === 'en' ? 'Objectives' : 'Objetivos'}</h4>
        <ul className="mission-objectives">
          {mission.objectives.map((o) => {
            const done = session.flags[o.flag];
            return (
              <li key={o.id} className={done ? 'tab-shape done' : 'tab-shape current'}>
                {o[lang]}
              </li>
            );
          })}
        </ul>
      </div>
      <PhosphorTrace className="mission-lab-term-wrap">
      <div className="mission-lab-term ff-plate pointer-glow reg-marks" onClick={() => inputRef.current?.focus()}>
        <div className="mission-lab-toolbar">
          <button type="button" className="btn" onClick={revealHint} disabled={hintLevel >= mission.hints.length || won}>
            {lang === 'en' ? 'Hint' : 'Pista'}
          </button>
          <button type="button" className="btn" onClick={resetMission}>
            {lang === 'en' ? 'Reset' : 'Reiniciar'}
          </button>
        </div>
        <div className="terminal mission-terminal">
          <div className="termbody mission-body">
            {lines.map((line, idx) => (
              <pre key={`${idx}-${line.kind}`} className={`gym-line ${line.kind}`}>
                {line.text}
              </pre>
            ))}
            {!won && (
              <div className="prompt gym-prompt">
                <b>$</b>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submit();
                  }}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label={lang === 'en' ? 'Command' : 'Comando'}
                />
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
      </PhosphorTrace>
    </div>
  );
}