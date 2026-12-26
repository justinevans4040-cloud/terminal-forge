import { useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../data/curriculum.js';
import { BANDIT_LADDER } from '../data/banditLadder.js';
import { MODE_COPY } from '../data/modeCopy.js';
import { matchCommand } from '../utils/commands.js';
import { createLessonLabSession, runLessonLabCommand } from '../lab/shell.js';
import { getBanditLab, gradeBandit } from '../data/banditLabs.js';
import ToolPageHeader from '../components/ToolPageHeader.jsx';

const DECK = LESSONS.filter((l) => l.practice?.accept?.length);

function pickDeck(size = 8, dueIds = []) {
  const dueSet = new Set(dueIds || []);
  const dueLessons = DECK.filter((l) => dueSet.has(l.id));
  const rest = DECK.filter((l) => !dueSet.has(l.id));
  const copy = [...dueLessons, ...rest];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, size);
}

export default function ChallengesMode({
  lang,
  onScored,
  untimed,
  onUntimedChange,
  banditLevel,
  onBanditLevelChange,
  reviewDueIds = [],
}) {
  const C = MODE_COPY.challenges;
  const [challengeKind, setChallengeKind] = useState('drills');
  const [round, setRound] = useState(null);
  const [idx, setIdx] = useState(0);
  const [command, setCommand] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState('');
  const timerRef = useMemo(() => ({ id: null }), []);

  const bandit = BANDIT_LADDER.find((l) => l.level === banditLevel) || BANDIT_LADDER[0];
  const current = challengeKind === 'bandit' ? bandit : round?.[idx];

  function clearTimer() {
    if (timerRef.id) {
      window.clearInterval(timerRef.id);
      timerRef.id = null;
    }
  }

  useEffect(() => () => clearTimer(), []);

  function startRound() {
    clearTimer();
    const deck = pickDeck(8, reviewDueIds);
    setChallengeKind('drills');
    setRound(deck);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setCommand('');
    setStatus('');
    if (untimed) {
      setTimeLeft(0);
      return;
    }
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

  function startBandit() {
    clearTimer();
    setChallengeKind('bandit');
    setRound(null);
    setIdx(0);
    setCommand('');
    setStatus('');
    setTimeLeft(untimed ? 0 : 120);
    if (!untimed) {
      timerRef.id = window.setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearTimer();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
  }

  function submit() {
    if (!current) return;
    if (!untimed && timeLeft === 0) return;
    if (challengeKind === 'bandit') {
      const lab = getBanditLab(banditLevel);
      const session = createLessonLabSession({ fs: lab.fs, cwd: lab.cwd, home: lab.home });
      const shellResult = runLessonLabCommand(session, command, lang);
      if (!gradeBandit(shellResult.stdout, shellResult.stderr, banditLevel)) {
        setStreak(0);
        setStatus(
          lang === 'en'
            ? 'Password not in output yet — explore with ls, cat, grep, find…'
            : 'La contraseña aún no está en la salida — explora con ls, cat, grep, find…',
        );
        return;
      }
      const bonus = untimed ? 0 : Math.min(15, Math.floor(timeLeft / 5));
      const nextScore = score + 10 + bonus;
      setScore(nextScore);
      setStreak((s) => s + 1);
      onScored?.({ score: nextScore });
      const nextLevel = Math.min(BANDIT_LADDER.length, banditLevel + 1);
      onBanditLevelChange?.(nextLevel);
      setStatus(
        lang === 'en'
          ? `Level ${banditLevel} clear — password found. Try level ${nextLevel}.`
          : `Nivel ${banditLevel} listo — contraseña encontrada. Prueba nivel ${nextLevel}.`,
      );
      setCommand('');
      return;
    }
    const practice = current.practice;
    const result = matchCommand(command, practice.accept, lang);
    if (result.ok) {
      const bonus = untimed ? 0 : Math.min(15, Math.floor(timeLeft / 5));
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
      if (!untimed) setTimeLeft((t) => t + 20);
    } else {
      setStreak(0);
      setStatus(result.note || (lang === 'en' ? 'Not quite.' : 'Todavía no.'));
    }
  }

  const finished = challengeKind === 'drills' && round && idx >= round.length;

  return (
    <div className="mode-page mode-page--viewport challenge-deck">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      <section className="ff-plate reg-marks mode-panel challenge-options challenge-ladder-plate">
        <label className="dim-line challenge-toggle">
          <input
            type="checkbox"
            checked={!!untimed}
            onChange={(e) => {
              onUntimedChange?.(e.target.checked);
              clearTimer();
              setTimeLeft(0);
            }}
          />
          {lang === 'en' ? 'Untimed practice (no countdown)' : 'Práctica sin tiempo (sin cuenta atrás)'}
        </label>
        <p className="dim-line" aria-live="polite">
          {lang === 'en'
            ? `Bandit ladder: level ${banditLevel}/${BANDIT_LADDER.length}`
            : `Escalera Bandit: nivel ${banditLevel}/${BANDIT_LADDER.length}`}
        </p>
        <div className="challenge-ladder-grid">
          {BANDIT_LADDER.slice(0, 12).map((lv) => (
            <button
              key={lv.level}
              type="button"
              className={`btn btn--sm${lv.level === banditLevel ? ' primary' : ''}`}
              onClick={() => onBanditLevelChange?.(lv.level)}
            >
              {lang === 'en' ? `Lv ${lv.level}` : `Nv ${lv.level}`}
            </button>
          ))}
        </div>
      </section>
      {!round && challengeKind !== 'bandit' ? (
        <section className="ff-plate reg-marks mode-panel">
          <p>{lang === 'en' ? `${DECK.length} lesson drills available.` : `${DECK.length} ejercicios disponibles.`}</p>
          <div className="actions">
            <button type="button" className="btn primary" onClick={startRound}>
              {C.start[lang]} →
            </button>
            <button type="button" className="btn" onClick={startBandit}>
              {lang === 'en' ? 'Bandit ladder' : 'Escalera Bandit'} →
            </button>
          </div>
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
        <section
          className="ff-plate reg-marks mode-panel challenge-active"
          data-lesson-id={challengeKind === 'bandit' ? `bandit-${banditLevel}` : current.id}
          data-challenge-kind={challengeKind}
        >
          <div className="challenge-hud dim-line">
            {!untimed ? (
              <span>
                {C.timeLeft[lang]}: <strong>{timeLeft}s</strong>
              </span>
            ) : (
              <span>{lang === 'en' ? 'Untimed' : 'Sin tiempo'}</span>
            )}
            <span>
              {C.score[lang]}: <strong>{score}</strong>
            </span>
            {challengeKind === 'drills' ? (
              <span>
                {idx + 1}/{round.length}
              </span>
            ) : (
              <span>
                {lang === 'en' ? 'Bandit' : 'Bandit'} {banditLevel}
              </span>
            )}
          </div>
          <h3>{challengeKind === 'bandit' ? bandit.title[lang] : current.title[lang]}</h3>
          <p>{challengeKind === 'bandit' ? bandit.story[lang] : current.practice.prompt[lang]}</p>
          {challengeKind === 'bandit' ? (
            <p className="dim-line">
              {lang === 'en'
                ? 'Type shell commands here — when the password appears in output, you advance.'
                : 'Escribe comandos shell aquí — cuando la contraseña salga en la salida, avanzas.'}
            </p>
          ) : null}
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
            <button
              type="button"
              className="btn primary"
              onClick={submit}
              disabled={!untimed && timeLeft === 0}
            >
              {lang === 'en' ? 'Run' : 'Ejecutar'}
            </button>
            <span className="status" aria-live="polite">
              {status}
            </span>
          </div>
        </section>
      )}
    </div>
  );
}