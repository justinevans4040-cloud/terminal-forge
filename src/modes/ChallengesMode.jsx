import { useMemo, useState } from 'react';
import { LESSONS } from '../data/curriculum.js';
import { MODE_COPY } from '../data/modeCopy.js';
import { matchCommand } from '../utils/commands.js';
import ToolPageHeader from '../components/ToolPageHeader.jsx';

const DECK = LESSONS.filter((l) => l.practice?.accept?.length);

function pickDeck(size = 8) {
  const copy = [...DECK];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, size);
}

export default function ChallengesMode({ lang, onScored }) {
  const C = MODE_COPY.challenges;
  const [round, setRound] = useState(null);
  const [idx, setIdx] = useState(0);
  const [command, setCommand] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState('');
  const timerRef = useMemo(() => ({ id: null }), []);

  const current = round?.[idx];

  function clearTimer() {
    if (timerRef.id) {
      window.clearInterval(timerRef.id);
      timerRef.id = null;
    }
  }

  function startRound() {
    clearTimer();
    const deck = pickDeck();
    setRound(deck);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setCommand('');
    setStatus('');
    const seconds = Math.max(50, (deck[0]?.minutes || 5) * 10);
    setTimeLeft(seconds);
    timerRef.id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearTimer();
          setStatus(lang === 'en' ? 'Time.' : 'Tiempo.');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function submit() {
    if (!current || timeLeft === 0) return;
    const result = matchCommand(command, current.practice.accept, lang);
    if (result.ok) {
      const bonus = Math.min(15, Math.floor(timeLeft / 5));
      const nextScore = score + 10 + bonus;
      setScore(nextScore);
      setStreak((s) => s + 1);
      onScored?.({ score: nextScore });
      setStatus(lang === 'en' ? 'Correct — next.' : 'Correcto — siguiente.');
      const next = idx + 1;
      if (next >= round.length) {
        clearTimer();
        setIdx(next);
        return;
      }
      setIdx(next);
      setCommand('');
      setTimeLeft((t) => t + 20);
    } else {
      setStreak(0);
      setStatus(result.note || (lang === 'en' ? 'Not quite.' : 'Todavía no.'));
    }
  }

  const finished = round && idx >= round.length;

  return (
    <div className="mode-page">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      {!round ? (
        <section className="ff-plate reg-marks mode-panel">
          <p>{lang === 'en' ? `${DECK.length} lesson drills available.` : `${DECK.length} ejercicios disponibles.`}</p>
          <button type="button" className="btn primary" onClick={startRound}>
            {C.start[lang]} →
          </button>
        </section>
      ) : finished ? (
        <section className="ff-plate reg-marks mode-panel">
          <h3>{C.done[lang]}</h3>
          <p className="dim-line">
            {C.score[lang]}: <strong>{score}</strong> · {C.streak[lang]}: {streak}
          </p>
          <button type="button" className="btn primary" onClick={startRound}>
            {C.start[lang]} →
          </button>
        </section>
      ) : (
        <section className="ff-plate reg-marks mode-panel challenge-active">
          <div className="challenge-hud dim-line">
            <span>
              {C.timeLeft[lang]}: <strong>{timeLeft}s</strong>
            </span>
            <span>
              {C.score[lang]}: <strong>{score}</strong>
            </span>
            <span>
              {idx + 1}/{round.length}
            </span>
          </div>
          <h3>{current.title[lang]}</h3>
          <p>{current.practice.prompt[lang]}</p>
          <div className="terminal compact-term">
            <div className="prompt">
              <b>$</b>
              <input
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
                spellCheck={false}
                autoComplete="off"
                aria-label={lang === 'en' ? 'Challenge command' : 'Comando del desafío'}
              />
            </div>
          </div>
          <div className="actions">
            <button type="button" className="btn primary" onClick={submit} disabled={timeLeft === 0}>
              {lang === 'en' ? 'Run' : 'Ejecutar'}
            </button>
            <span className="status">{status}</span>
          </div>
        </section>
      )}
    </div>
  );
}
