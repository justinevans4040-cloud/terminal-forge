import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { TOOL_SURFACE_MODES } from './utils/toolReturn.js';
import { TRACKS, STR, LESSONS, lessonsForTrack, allLessons, LEARNING_MODES } from './data/curriculum.js';
import { loadState, saveState, STATE_SCHEMA_VERSION } from './utils/storage.js';
import { countDueReviews, dueLessonIds, scheduleCard, defaultCard } from './utils/spacedRepetition.js';
import { PLACEMENT_QUESTIONS, PLACEMENT_PASS_PCT } from './data/placement.js';
import { matchCommand } from './utils/commands.js';
import { createLessonLabSession, runLessonLabCommand } from './lab/shell.js';
import { getLessonLab } from './data/lessonLabs.js';
import { gradeLessonPractice } from './utils/lessonLabGrade.js';
import { shuffledCheck } from './utils/checkShuffle.js';
import SymbolIndex from './SymbolIndex.jsx';
import CommandReference from './CommandReference.jsx';
import OperatorGym from './OperatorGym.jsx';
import ChallengesMode from './modes/ChallengesMode.jsx';
import TroubleshootingMode from './modes/TroubleshootingMode.jsx';
import ProjectsMode from './modes/ProjectsMode.jsx';
import AssessmentsMode from './modes/AssessmentsMode.jsx';
import RecoveryMode from './modes/RecoveryMode.jsx';
import { SYMBOLS, TERM_LINKS, LEVEL_LABELS } from './data/symbols.js';
import { symbolIdForLesson, totalXpEarned } from './utils/lessonSymbol.js';
import BootSequence from './effects/BootSequence.jsx';
import ShutterTransition from './effects/ShutterTransition.jsx';
import PhosphorTrace from './effects/PhosphorTrace.jsx';
import MagneticReticle from './effects/MagneticReticle.jsx';
import ScanlineOverlay from './effects/ScanlineOverlay.jsx';
import NavRail from './effects/NavRail.jsx';
import TicketToast from './effects/TicketToast.jsx';
import RubberStamp from './effects/RubberStamp.jsx';
import { bootSeenThisSession } from './effects/motion.js';
import { isTrackUnlocked, unlockHint } from './utils/trackUnlock.js';
import MissionBoard from './components/MissionBoard.jsx';
import TrackCampaign from './components/TrackCampaign.jsx';
import FlagshipChrome from './components/FlagshipChrome.jsx';
import XpBurst from './components/XpBurst.jsx';

const MODE_LABEL_KEY = {
  lessons: 'modeLessons',
  symbols: 'modeSymbols',
  reference: 'modeReference',
  challenges: 'modeChallenges',
  troubleshoot: 'modeTroubleshoot',
  projects: 'modeProjects',
  scenarios: 'modeScenarios',
  assessments: 'modeAssessments',
  recovery: 'modeRecovery',
};

const NAV_SHORT = {
  en: {
    hub: 'HUB',
    track: 'LEARN',
    symbols: 'SYMBOLS',
    reference: 'REF',
    challenges: 'DRILLS',
    troubleshoot: 'DIAG',
    projects: 'BUILD',
    scenarios: 'SCENES',
    assessments: 'ASSESS',
    recovery: 'RECOVER',
    gym: 'GYM',
    kit: 'KIT',
  },
  es: {
    hub: 'INICIO',
    track: 'APRENDER',
    symbols: 'SÍMBOLOS',
    reference: 'REF',
    challenges: 'RETOS',
    troubleshoot: 'DIAG',
    projects: 'PROY',
    scenarios: 'ESCENA',
    assessments: 'EVAL',
    recovery: 'RECUP',
    gym: 'GYM',
    kit: 'KIT',
  },
};

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const QUICK_PATH_IDS = ['t1-prompt', 't1-pwd', 't2-cd', 't2-ls'];

export default function App() {
  const [ready, setReady] = useState(false);
  const [bootSaved] = useState(() => (typeof window !== 'undefined' ? loadState() : null));
  const [completed, setCompleted] = useState(() => new Set());
  const [checks, setChecks] = useState(() => new Set());
  const [checkMisses, setCheckMisses] = useState(() => new Set());
  const [assessmentScores, setAssessmentScores] = useState({});
  const [srCards, setSrCards] = useState({});
  const [challengesUntimed, setChallengesUntimed] = useState(false);
  const [banditLevel, setBanditLevel] = useState(1);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [placementAnswers, setPlacementAnswers] = useState({});
  const [placementDone, setPlacementDone] = useState(null);
  const [capstoneStep, setCapstoneStep] = useState(0);
  const [onboarded, setOnboarded] = useState(() => !!bootSaved?.onboarded);
  const [userName, setUserName] = useState(() => bootSaved?.userName || '');
  const [mode, setMode] = useState(() =>
    bootSaved?.mode && MODE_LABEL_KEY[bootSaved.mode] ? bootSaved.mode : 'lessons',
  );
  /** @type {['hub'|'kit'|'track'|'tool'|'gym', Function]} */
  const [surface, setSurface] = useState(() => {
    const s = bootSaved;
    if (
      s?.surface === 'hub' ||
      s?.surface === 'kit' ||
      s?.surface === 'track' ||
      s?.surface === 'tool' ||
      s?.surface === 'gym'
    ) {
      return s.surface;
    }
    if (s?.mode === 'scenarios') return 'gym';
    if (s?.mode && s.mode !== 'lessons') return 'tool';
    if (s?.lessonId) return 'track';
    return 'hub';
  });
  const [toolReturn, setToolReturn] = useState('hub');
  const [definitionMode, setDefinitionMode] = useState('full');
  const [symbolFocus, setSymbolFocus] = useState(null);
  const [trackId, setTrackId] = useState(() => bootSaved?.trackId || 1);
  const [lessonId, setLessonId] = useState(() => {
    if (bootSaved?.lessonId && LESSONS.some((l) => l.id === bootSaved.lessonId)) return bootSaved.lessonId;
    return null;
  });
  const [lang, setLang] = useState(() => bootSaved?.lang || 'en');
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [fadedStage, setFadedStage] = useState(0);
  const [reviewSession, setReviewSession] = useState(null);
  const [nanoOpen, setNanoOpen] = useState(false);
  const [nanoDraft, setNanoDraft] = useState('');
  const importRef = useRef(null);
  const [practiceOk, setPracticeOk] = useState(false);
  const lessonLabRef = useRef(null);
  const labSessionStamp = useRef('');
  const [nameInput, setNameInput] = useState('');
  const [onboardLang, setOnboardLang] = useState('en');
  const [checkChoice, setCheckChoice] = useState(null);
  const [checkMsg, setCheckMsg] = useState('');
  const [openTermKey, setOpenTermKey] = useState(null);
  const appShellRef = useRef(null);
  const onboardCardRef = useRef(null);
  const preOnboardFocusRef = useRef(null);
  const [booting, setBooting] = useState(
    () => !(bootSeenThisSession() || (typeof window !== 'undefined' && window.__TF_SMOKE__)),
  );
  const [tickets, setTickets] = useState([]);
  const [stamp, setStamp] = useState({ show: false, text: '', variant: 'mission' });

  const X = STR[lang];
  const trackLessons = useMemo(() => lessonsForTrack(trackId), [trackId]);
  const trackMeta = TRACKS.find((t) => t.id === trackId) || TRACKS[0];
  const lesson =
    lessonId && trackLessons.length > 0 && trackLessons.some((l) => l.id === lessonId)
      ? trackLessons.find((l) => l.id === lessonId)
      : null;
  const displayCheck = useMemo(
    () => (lesson ? shuffledCheck(lesson.id, lesson.check) : null),
    [lesson],
  );
  const total = allLessons().length;
  const pct = total ? Math.round((completed.size / total) * 100) : 0;
  const xpEarned = useMemo(() => totalXpEarned([...completed], LESSONS), [completed]);
  const xpTotal = useMemo(() => LESSONS.reduce((s, l) => s + (l.xp || 0), 0), []);
  const li = lesson ? Math.max(0, trackLessons.findIndex((l) => l.id === lesson.id)) : 0;
  const quickLessons = useMemo(
    () => QUICK_PATH_IDS.map((id) => LESSONS.find((l) => l.id === id)).filter(Boolean),
    [],
  );
  const nextQuickIndex = quickLessons.findIndex((x) => !completed.has(x.id));
  const nextQuickLesson = nextQuickIndex >= 0 ? quickLessons[nextQuickIndex] : null;
  const quickDone = nextQuickIndex === -1;
  const reviewDue = useMemo(() => countDueReviews(srCards), [srCards]);
  const reviewIds = useMemo(() => dueLessonIds(srCards), [srCards]);
  const placementChecks = useMemo(
    () =>
      Object.fromEntries(
        PLACEMENT_QUESTIONS.map((q) => [q.id, shuffledCheck(q.id, q)]),
      ),
    [],
  );
  const activeLessonLab = useMemo(
    () => (lesson ? getLessonLab(lesson.id) : null),
    [lesson?.id],
  );
  const fadedStageSpec = lesson?.practice?.fadedStages?.[fadedStage];
  const practicePrompt =
    activeLessonLab?.steps?.[capstoneStep]?.prompt ||
    fadedStageSpec?.prompt ||
    lesson?.practice?.prompt;
  const practicePlaceholder =
    fadedStageSpec?.scaffold && !activeLessonLab?.steps
      ? `${fadedStageSpec.scaffold} …`
      : lesson?.example?.split('\n')[0]?.trim() ||
        (lang === 'en' ? 'Type the command from the briefing…' : 'Escribe el comando del briefing…');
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
    { id: 'fundamentals', label: LEVEL_LABELS.start[lang], earned: !!trackDone.get(1) && !!trackDone.get(2) && !!trackDone.get(3) },
    {
      id: 'applied',
      label: LEVEL_LABELS.growing[lang],
      earned: [4, 5, 6, 7, 8, 9].every((id) => !!trackDone.get(id)),
    },
    {
      id: 'production',
      label: LEVEL_LABELS.confident[lang],
      earned: [10, 11, 12, 13, 14, 15, 16, 17, 18].every((id) => !!trackDone.get(id)),
    },
  ];

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setLang(saved.lang);
      setCompleted(new Set(saved.completed));
      setChecks(new Set(saved.checks || []));
      setCheckMisses(new Set(saved.checkMisses || []));
      setAssessmentScores(saved.assessmentScores || {});
      setSrCards(saved.srCards || {});
      setChallengesUntimed(!!saved.challengesUntimed);
      setBanditLevel(saved.banditLevel || 1);
      setPlacementDone(saved.placementResult || null);
      setOnboarded(saved.onboarded);
      setUserName(saved.userName);
      if (saved.mode && MODE_LABEL_KEY[saved.mode]) setMode(saved.mode);
      if (saved.definitionMode) setDefinitionMode(saved.definitionMode);
      if (saved.trackId) setTrackId(saved.trackId);
      if (saved.lessonId && LESSONS.some((l) => l.id === saved.lessonId)) {
        setLessonId(saved.lessonId);
      }
      if (saved.symbolFocus) setSymbolFocus(saved.symbolFocus);
      if (saved.toolReturn) setToolReturn(saved.toolReturn);
      if (
        saved.surface === 'hub' ||
        saved.surface === 'kit' ||
        saved.surface === 'track' ||
        saved.surface === 'tool' ||
        saved.surface === 'gym'
      ) {
        setSurface(saved.surface);
      } else if (saved.mode === 'scenarios') {
        setSurface('gym');
      } else if (saved.mode && saved.mode !== 'lessons') {
        setSurface('tool');
      } else if (saved.lessonId) {
        setSurface('track');
      } else {
        setSurface('hub');
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const shell = appShellRef.current;
    if (!shell) return;
    if (!onboarded) shell.setAttribute('inert', '');
    else shell.removeAttribute('inert');
  }, [onboarded, ready]);

  useEffect(() => {
    if (!ready || onboarded) return undefined;
    preOnboardFocusRef.current = document.activeElement;
    const card = onboardCardRef.current;
    if (!card) return undefined;

    const selector = 'button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const getFocusables = () => [...card.querySelectorAll(selector)].filter((el) => !el.disabled);

    const focusFirst = () => {
      const list = getFocusables();
      list[0]?.focus();
    };
    focusFirst();

    function onKeyDown(event) {
      if (event.key !== 'Tab') return;
      const list = getFocusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const prev = preOnboardFocusRef.current;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        prev.focus();
      }
    };
  }, [ready, onboarded]);

  useEffect(() => {
    if (!ready) return;
    saveState({
      lang,
      completed: [...completed],
      checks: [...checks],
      checkMisses: [...checkMisses],
      srCards,
      assessmentScores,
      challengesUntimed,
      banditLevel,
      placementResult: placementDone,
      onboarded,
      userName,
      mode,
      surface,
      toolReturn,
      symbolFocus,
      definitionMode,
      trackId,
      lessonId: lesson?.id || lessonId,
    });
  }, [
    ready,
    lang,
    completed,
    checks,
    checkMisses,
    srCards,
    assessmentScores,
    challengesUntimed,
    banditLevel,
    placementDone,
    onboarded,
    userName,
    mode,
    surface,
    toolReturn,
    symbolFocus,
    definitionMode,
    trackId,
    lesson?.id,
    lessonId,
  ]);

  useEffect(() => {
    if (!ready || !onboarded || !lesson) return;
    setCommand('');
    setOutput(
      lang === 'en'
        ? 'Type your answer in the lab, then Run.'
        : 'Escribe tu respuesta en el laboratorio y pulsa Ejecutar.',
    );
    setStatus(completed.has(lesson.id) ? X.completed : '');
    setHintOpen(false);
    setPracticeOk(completed.has(lesson.id));
    setCheckChoice(null);
    setCheckMsg(checks.has(lesson.id) ? (lang === 'en' ? 'Check passed.' : 'Comprobación superada.') : '');
    setOpenTermKey(null);
  }, [ready, onboarded, lesson?.id, lang, X.completed]);

  useEffect(() => {
    if (!ready || !lesson) return;
    if (completed.has(lesson.id)) {
      setPracticeOk(true);
      setStatus(X.completed);
    }
    if (checks.has(lesson.id)) {
      setCheckMsg(lang === 'en' ? 'Check passed.' : 'Comprobación superada.');
    }
  }, [ready, completed, checks, lesson?.id, lang, X.completed]);

  useEffect(() => {
    function onGlowMove(event) {
      const plate = event.target.closest?.('.pointer-glow');
      if (!plate) return;
      const rect = plate.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      plate.style.setProperty('--gx', `${x}%`);
      plate.style.setProperty('--gy', `${y}%`);
    }
    document.addEventListener('pointermove', onGlowMove);
    return () => document.removeEventListener('pointermove', onGlowMove);
  }, []);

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

  function pushTicket(title, body, perf = 'TF-OPS') {
    setTickets((prev) =>
      [...prev, { id: `${Date.now()}-${prev.length}`, title, body, perf }].slice(-3),
    );
  }

  function dismissTicket(id) {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  }

  function goHub() {
    setOpenTermKey(null);
    setMode('lessons');
    setSurface('hub');
    setSymbolFocus(null);
    setToolReturn('hub');
  }

  function goKit() {
    setOpenTermKey(null);
    setMode('lessons');
    setSurface('kit');
    setSymbolFocus(null);
    setToolReturn('hub');
  }

  function enterGym() {
    setOpenTermKey(null);
    setMode('scenarios');
    setSurface('gym');
  }

  function openTool(toolMode, returnTo = 'hub') {
    setOpenTermKey(null);
    if (toolMode === 'scenarios') {
      enterGym();
      return;
    }
    if (toolMode === 'symbols') setSymbolFocus(null);
    setMode(toolMode);
    setToolReturn(returnTo);
    setSurface('tool');
  }

  function leaveTool() {
    setOpenTermKey(null);
    setSymbolFocus(null);
    if (toolReturn === 'track') {
      setMode('lessons');
      setSurface('track');
      return;
    }
    goHub();
  }

  function leaveTrack() {
    setOpenTermKey(null);
    if (TOOL_SURFACE_MODES.has(toolReturn)) {
      const returnMode = toolReturn;
      setToolReturn('hub');
      setMode(returnMode);
      setSurface('tool');
      return;
    }
    goHub();
  }

  function openSymbol(symbolId) {
    setSymbolFocus(symbolId);
    setMode('symbols');
    setToolReturn(surface === 'track' ? 'track' : 'hub');
    setSurface('tool');
    setOpenTermKey(null);
  }

  function jumpToQuickStep() {
    if (!nextQuickLesson) return;
    setOpenTermKey(null);
    setMode('lessons');
    setTrackId(nextQuickLesson.track);
    setLessonId(nextQuickLesson.id);
    setSurface('track');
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
    if (!isTrackUnlocked(id, { assessmentScores, placementResult: placementDone })) {
      pushTicket(
        lang === 'en' ? 'Track locked' : 'Track bloqueado',
        unlockHint(id, lang, { assessmentScores }),
        'LOCK',
      );
      return;
    }
    setTrackId(id);
    setMode('lessons');
    setSurface('track');
    setLessonId(null);
  }

  function openLesson(id) {
    setLessonId(id);
    setOpenTermKey(null);
  }

  function resumeMission({ track, lesson: target }) {
    setTrackId(track.id);
    setMode('lessons');
    setSurface('track');
    setLessonId(target.id);
    setOpenTermKey(null);
  }

  function startReviewSession() {
    if (!reviewIds.length) return;
    setReviewSession({ ids: [...reviewIds], i: 0, phase: 'practice' });
    const target = LESSONS.find((l) => l.id === reviewIds[0]);
    if (target) {
      if (isTrackUnlocked(target.track, { assessmentScores, placementResult: placementDone })) {
        setTrackId(target.track);
        setMode('lessons');
        setSurface('track');
        setLessonId(target.id);
      }
    }
  }

  function advanceReview() {
    setReviewSession((sess) => {
      if (!sess) return null;
      const nextI = sess.i + 1;
      if (nextI >= sess.ids.length) {
        pushTicket(lang === 'en' ? 'Review complete' : 'Repaso completo', '', 'REVIEW');
        return null;
      }
      const nextId = sess.ids[nextI];
      const target = LESSONS.find((l) => l.id === nextId);
      if (target) {
        setTrackId(target.track);
        setLessonId(nextId);
      }
      return { ids: sess.ids, i: nextI, phase: 'practice' };
    });
    setPracticeOk(false);
    setCheckChoice(null);
    setCheckMsg('');
  }

  function exportProgress() {
    const payload = {
      schemaVersion: STATE_SCHEMA_VERSION,
      lang,
      completed: [...completed],
      checks: [...checks],
      checkMisses: [...checkMisses],
      srCards,
      assessmentScores,
      challengesUntimed,
      banditLevel,
      placementResult: placementDone,
      onboarded,
      userName,
      trackId,
      lessonId: lesson?.id || lessonId,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `terminal-forge-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed.lang) setLang(parsed.lang);
        if (Array.isArray(parsed.completed)) setCompleted(new Set(parsed.completed));
        if (Array.isArray(parsed.checks)) setChecks(new Set(parsed.checks));
        if (parsed.assessmentScores) setAssessmentScores(parsed.assessmentScores);
        if (parsed.srCards) setSrCards(parsed.srCards);
        if (parsed.banditLevel) setBanditLevel(parsed.banditLevel);
        if (parsed.placementResult) setPlacementDone(parsed.placementResult);
        saveState({
          lang: parsed.lang || lang,
          completed: parsed.completed || [...completed],
          checks: parsed.checks || [...checks],
          assessmentScores: parsed.assessmentScores || assessmentScores,
          srCards: parsed.srCards || srCards,
          banditLevel: parsed.banditLevel || banditLevel,
          placementResult: parsed.placementResult || placementDone,
          challengesUntimed: parsed.challengesUntimed ?? challengesUntimed,
        });
        pushTicket(lang === 'en' ? 'Progress imported' : 'Progreso importado', '', 'IMPORT');
      } catch {
        pushTicket(lang === 'en' ? 'Import failed' : 'Importación falló', '', 'ERR');
      }
    };
    reader.readAsText(file);
  }

  useEffect(() => {
    if (!lesson) return;
    setCommand('');
    setOutput('');
    setStatus('');
    setPracticeOk(false);
    setHintOpen(false);
    setHintLevel(0);
    setFadedStage(0);
    setCheckChoice(null);
    setCheckMsg('');
    setCapstoneStep(0);
    lessonLabRef.current = null;
    labSessionStamp.current = '';
    // Stamp is republished in the capstoneStep useLayoutEffect; do not clear __TF_SHELL_LAB_STAMP__
    // here — that effect runs after useLayoutEffect on mount and would leave e2e without a stamp.
  }, [lesson?.id]);

  function publishShellLabStamp() {
    if (typeof window !== 'undefined' && window.__TF_SMOKE__) {
      window.__TF_SHELL_LAB_STAMP__ = labSessionStamp.current;
    }
  }

  useLayoutEffect(() => {
    if (!lesson) return;
    setCommand('');
    setOutput('');
    const lab = getLessonLab(lesson.id);
    const step = lab?.steps?.[capstoneStep];
    if (lab?.mode === 'shell') {
      lessonLabRef.current = createLessonLabSession({
        fs: lab.fs,
        cwd: step?.cwd ?? lab.cwd,
        home: lab.home || '/home/justi',
        env: lab.env,
        gitSeed: step?.gitSeed ?? lab.gitSeed,
      });
      labSessionStamp.current = `${lesson.id}:${capstoneStep}`;
      publishShellLabStamp();
    } else {
      lessonLabRef.current = null;
      labSessionStamp.current = '';
      publishShellLabStamp();
    }
  }, [lesson?.id, capstoneStep]);

  function ensureLessonLabSession(lab, stepIndex) {
    if (!lab || lab.mode !== 'shell') {
      lessonLabRef.current = null;
      labSessionStamp.current = '';
      publishShellLabStamp();
      return;
    }
    const stamp = `${lesson.id}:${stepIndex}`;
    if (lessonLabRef.current && labSessionStamp.current === stamp) return;
    const step = lab.steps?.[stepIndex];
    lessonLabRef.current = createLessonLabSession({
      fs: lab.fs,
      cwd: step?.cwd ?? lab.cwd,
      home: lab.home || '/home/justi',
      env: lab.env,
      gitSeed: step?.gitSeed ?? lab.gitSeed,
    });
    labSessionStamp.current = stamp;
    publishShellLabStamp();
  }

  function runCommand() {
    if (!lesson) return;
    const lab = getLessonLab(lesson.id);
    const stepGoal = lab?.steps?.[capstoneStep]?.goal;
    const gradingLab = stepGoal ? { ...lab, goal: stepGoal } : lab;
    ensureLessonLabSession(lab, capstoneStep);
    let result;
  if (gradingLab?.mode === 'shell' && lessonLabRef.current) {
      const shellResult = runLessonLabCommand(lessonLabRef.current, command, lang);
      if (shellResult.clear) setOutput('');
      result = gradeLessonPractice(lessonLabRef.current, command, shellResult, lesson, gradingLab, lang);
      const displayOut = result.output ?? [shellResult.stdout, shellResult.stderr].filter(Boolean).join('\n');
      if (result.ok) {
        setOutput(displayOut + (result.note ? `\n\n${result.note}` : ''));
        if (lab?.steps && capstoneStep < lab.steps.length - 1) {
          setCapstoneStep((s) => s + 1);
          setPracticeOk(false);
          setStatus(
            lang === 'en'
              ? `Step ${capstoneStep + 1} done — next step.`
              : `Paso ${capstoneStep + 1} listo — siguiente paso.`,
          );
        } else {
          setStatus(result.exact ? X.correct : X.altOk);
          setPracticeOk(true);
        }
      } else {
        let note = displayOut || result.note || X.try;
        const diag = lesson.practice?.diagnostic;
        if (Array.isArray(diag)) {
          for (const d of diag) {
            try {
              if (new RegExp(d.wrongPattern, 'i').test(command)) {
                note = d.feedback?.[lang] || d.feedback?.en || note;
                break;
              }
            } catch {
              /* bad pattern */
            }
          }
        }
        setOutput(note);
        setStatus(X.try);
        setPracticeOk(false);
      }
      return;
    }
    if (/^nano(\s|$)/i.test(command.trim())) {
      const stages = lesson.practice?.fadedStages;
      const stage = stages?.length ? stages[Math.min(fadedStage, stages.length - 1)] : null;
      const accept = stage?.accept ?? lesson.practice.accept;
      result = matchCommand(command, accept, lang, { lesson });
      if (!result.ok) {
        let note = result.note || X.try;
        const diag = lesson.practice?.diagnostic;
        if (Array.isArray(diag)) {
          for (const d of diag) {
            try {
              if (new RegExp(d.wrongPattern, 'i').test(command)) {
                note = d.feedback?.[lang] || d.feedback?.en || note;
                break;
              }
            } catch {
              /* invalid pattern */
            }
          }
        }
        setOutput(note);
        setStatus(X.try);
        setPracticeOk(false);
        return;
      }
      const moreFaded = stages && fadedStage < stages.length - 1;
      if (moreFaded) {
        setFadedStage((s) => s + 1);
        setPracticeOk(false);
        setStatus(
          lang === 'en' ? 'Good — now try without the scaffold.' : 'Bien — ahora sin la guía.',
        );
        return;
      }
      setNanoOpen(true);
      setStatus(
        lang === 'en'
          ? 'Nano editor open — edit, then save (Ctrl+O) or exit (Ctrl+X).'
          : 'Editor nano abierto — edita, guarda (Ctrl+O) o sal (Ctrl+X).',
      );
      return;
    }
    const stages = lesson.practice?.fadedStages;
    const stage =
      stages?.length ? stages[Math.min(fadedStage, stages.length - 1)] : null;
    const accept = stage?.accept ?? lesson.practice.accept;
    result = matchCommand(command, accept, lang, { lesson });
    if (result.ok) {
      setOutput(lesson.practice.output + (result.note ? `\n\n${result.note}` : ''));
      const moreFaded = stages && fadedStage < stages.length - 1;
      if (moreFaded) {
        setFadedStage((s) => s + 1);
        setPracticeOk(false);
        setStatus(
          lang === 'en' ? 'Good — now try without the scaffold.' : 'Bien — ahora sin la guía.',
        );
      } else {
        setStatus(result.exact ? X.correct : X.altOk);
        setPracticeOk(true);
      }
    } else {
      let note = result.note || X.try;
      const diag = lesson.practice?.diagnostic;
      if (Array.isArray(diag)) {
        for (const d of diag) {
          try {
            if (new RegExp(d.wrongPattern, 'i').test(command)) {
              note = d.feedback?.[lang] || d.feedback?.en || note;
              break;
            }
          } catch {
            /* */
          }
        }
      }
      setOutput(note);
      setStatus(X.try);
      setPracticeOk(false);
    }
  }

  function touchReviewCard(lessonId, quality) {
    setSrCards((prev) => {
      const base = prev[lessonId] || defaultCard();
      return { ...prev, [lessonId]: scheduleCard(base, quality) };
    });
  }

  function submitCheck(idx) {
    if (!lesson || !displayCheck) return;
    setCheckChoice(idx);
    const explain = lesson.check.explain?.[lang] || lesson.check.explain?.en;
    if (idx === displayCheck.answer) {
      touchReviewCard(lesson.id, 'good');
      setChecks((prev) => new Set(prev).add(lesson.id));
      setCheckMisses((prev) => {
        const next = new Set(prev);
        next.delete(lesson.id);
        return next;
      });
      setCheckMsg(
        (lang === 'en' ? 'Check passed.' : 'Comprobación superada.')
          + (explain ? ` ${explain}` : ''),
      );
      if (reviewSession?.phase === 'check' && reviewSession.ids[reviewSession.i] === lesson.id) {
        advanceReview();
      }
    } else {
      touchReviewCard(lesson.id, 'miss');
      setCheckMisses((prev) => new Set(prev).add(lesson.id));
      const wrongExplain =
        explain
        || (lang === 'en'
          ? 'That choice is a common mistake — re-read the breakdown and try again.'
          : 'Esa opción es un error común — relee el desglose e inténtalo.');
      setCheckMsg(wrongExplain);
    }
  }

  function saveAssessmentScore(track, score) {
    setAssessmentScores((prev) => {
      const old = prev[track];
      if (old && old.pct >= score.pct) return prev;
      return { ...prev, [track]: score };
    });
  }

  function markDone() {
    if (!lesson) return;
    if (!practiceOk) {
      setStatus(lang === 'en' ? 'Complete the practice lab first.' : 'Completa primero el laboratorio.');
      return;
    }
    if (
      reviewSession?.phase === 'practice'
      && reviewSession.ids[reviewSession.i] === lesson.id
    ) {
      setReviewSession((s) => (s ? { ...s, phase: 'check' } : s));
      setCheckChoice(null);
      setCheckMsg(lang === 'en' ? 'Review: answer the knowledge check.' : 'Repaso: responde la comprobación.');
      return;
    }
    if (!checks.has(lesson.id)) {
      setStatus(lang === 'en' ? 'Pass the knowledge check first.' : 'Supera primero la comprobación.');
      return;
    }
    const wasDone = completed.has(lesson.id);
    touchReviewCard(lesson.id, 'good');
    setCompleted((prev) => new Set(prev).add(lesson.id));
    setStatus(X.completed);
    if (!wasDone) {
      setStamp({
        show: true,
        variant: 'mission',
        text: lang === 'en' ? 'SEGMENT CLEAR' : 'TRAMO OK',
      });
      pushTicket(
        lang === 'en' ? 'Lesson complete' : 'Lección completada',
        `+${lesson.xp} XP · ${lesson.title[lang]}`,
        'LESSON-DONE',
      );
    }
  }

  function goNext() {
    if (!lesson) return;
    const idx = trackLessons.findIndex((l) => l.id === lesson.id);
    if (idx >= 0 && idx < trackLessons.length - 1) {
      setLessonId(trackLessons[idx + 1].id);
      return;
    }
    const tIdx = TRACKS.findIndex((t) => t.id === trackId);
    const nextLive = TRACKS.slice(tIdx + 1).find((t) => lessonsForTrack(t.id).length > 0);
    if (nextLive) selectTrack(nextLive.id);
  }

  function openLessonFromReference(id, track) {
    if (surface === 'tool' && TOOL_SURFACE_MODES.has(mode)) {
      setToolReturn(mode);
    } else if (surface === 'track') {
      setToolReturn('track');
    } else {
      setToolReturn('hub');
    }
    setTrackId(track);
    setLessonId(id);
    setMode('lessons');
    setSurface('track');
  }

  function finishOnboard() {
    setLang(onboardLang);
    setUserName(nameInput.trim());
    setOnboarded(true);
    setSurface('hub');
    setMode('lessons');
  }

  const liveTools = LEARNING_MODES.filter((m) => m.id !== 'lessons' && m.status === 'live');
  const viewKey = `${surface}-${mode}-${trackId}-${lesson?.id || 'none'}`;
  const trackDoneCount = trackLessons.filter((l) => completed.has(l.id)).length;

  const navItems = useMemo(() => {
    const trackStat = trackLessons.length ? `${trackDoneCount}/${trackLessons.length}` : '—';
    const assessPct = assessmentScores[trackId]?.pct;
    const toolStat = (modeId) => {
      if (modeId === 'recovery') return `${checkMisses.size} ${lang === 'en' ? 'miss' : 'fallo'}`;
      if (modeId === 'assessments') return assessPct != null ? `${assessPct}%` : '--';
      if (modeId === 'challenges') return `L${banditLevel}`;
      return 'LIVE';
    };
    const items = [
      {
        id: 'hub',
        num: '01',
        label: NAV_SHORT[lang].hub,
        fullLabel: lang === 'en' ? 'Hub' : 'Inicio',
        stat: `${pct}%`,
        active: surface === 'hub',
        action: goHub,
      },
      {
        id: 'kit',
        num: 'K1',
        label: NAV_SHORT[lang].kit,
        fullLabel: X.hubTools,
        stat: placementDone ? `T${placementDone.suggestedTrack}` : reviewDue.length ? `${reviewDue.length}↑` : 'OPS',
        active: surface === 'kit',
        action: goKit,
      },
      {
        id: 'track',
        num: '02',
        label: NAV_SHORT[lang].track,
        fullLabel: lang === 'en' ? 'Guided lessons' : 'Lecciones guiadas',
        stat: trackStat,
        active: surface === 'track',
        disabled: false,
        action: () => {
          if (surface !== 'track') selectTrack(trackId || 1);
        },
      },
    ];
    liveTools.forEach((m, idx) => {
      items.push({
        id: m.id,
        num: String(3 + idx).padStart(2, '0'),
        label: NAV_SHORT[lang][m.id] || X[MODE_LABEL_KEY[m.id]],
        fullLabel: X[MODE_LABEL_KEY[m.id]],
        stat: toolStat(m.id),
        active: surface === 'tool' && mode === m.id,
        action: () => openTool(m.id, 'hub'),
      });
    });
    items.push({
      id: 'gym',
      num: String(3 + liveTools.length).padStart(2, '0'),
      label: NAV_SHORT[lang].gym,
      fullLabel: lang === 'en' ? 'Operator gym' : 'Gym del operador',
      stat: 'SIM',
      active: surface === 'gym',
      action: enterGym,
    });
    return items;
  }, [
    lang,
    liveTools,
    mode,
    surface,
    trackId,
    X,
    goHub,
    goKit,
    enterGym,
    openTool,
    selectTrack,
    pct,
    trackDoneCount,
    trackLessons.length,
    placementDone,
    reviewDue.length,
    checkMisses.size,
    assessmentScores,
    banditLevel,
  ]);

  function onNavSelect(item) {
    item.action?.();
  }

  if (!ready) {
    return <div className="boot">Terminal Forge</div>;
  }

  const lessonSymbolId = lesson ? symbolIdForLesson(lesson) : 'dollar-prompt';

  const chromeControls = (
    <div className="chrome-controls">
      <button type="button" className="lang compact" onClick={() => setLang((l) => (l === 'en' ? 'es' : 'en'))}>
        {lang === 'en' ? 'Español' : 'English'}
      </button>
      <label className="defs-label compact">
        <span className="sr-only">{X.defsLabel}</span>
        <select
          className="defs"
          value={definitionMode}
          onChange={(e) => {
            setDefinitionMode(e.target.value);
            setOpenTermKey(null);
          }}
          aria-label={X.defsLabel}
        >
          <option value="full">{X.defsFull}</option>
          <option value="light">{X.defsLight}</option>
          <option value="off">{X.defsOff}</option>
        </select>
      </label>
    </div>
  );

  const footer = (
    <footer className="ff-footer">
      <span className="ff-footer-btn">{X.forgeBy}</span>
    </footer>
  );

  let body = null;

  if (surface === 'gym') {
    body = <OperatorGym lang={lang} onExit={goHub} />;
  } else if (surface === 'hub') {
    body = (
      <div className="app surface-hub">
        <header className="hub-top">
          <div className="brand">
            <div className="mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M10 13h44v38H10z" stroke="#E8863A" strokeWidth="3" />
              <path d="M18 23l10 9-10 9" stroke="#e8ecef" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M34 42h12" stroke="#E8863A" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
            <div>
              <span className="eyebrow">ForgeFront Systems</span>
              <h1>Terminal Forge</h1>
            </div>
          </div>
          {chromeControls}
        </header>

        <main className="hub-main hub-main--board">
          {greeting ? <p className="greeting hub-greeting">{greeting}</p> : null}
          <MissionBoard
            lang={lang}
            TRACKS={TRACKS}
            completed={completed}
            checks={checks}
            assessmentScores={assessmentScores}
            placementDone={placementDone}
            onContinue={resumeMission}
            onSelectTrack={selectTrack}
            reviewDue={reviewDue}
            onStartReview={startReviewSession}
            hubProgressPct={pct}
            hubXpLine={`${xpEarned}/${xpTotal} ${X.hubXp.toLowerCase()}`}
            hubProgressLine={{
              label: X.hubProgress,
              value: `${completed.size}/${total} · ${pct}% · ${xpEarned}/${xpTotal} ${X.hubXp}`,
            }}
            banditLevel={banditLevel}
            openTool={openTool}
            xpEarned={xpEarned}
            xpTotal={xpTotal}
            srCards={srCards}
            secondaryCta={
              !quickDone && nextQuickLesson ? (
                <button type="button" className="btn secondary snap-focus" onClick={jumpToQuickStep}>
                  {nextQuickIndex === 0 ? X.quickStart : X.quickContinue} — {nextQuickLesson.title[lang]}
                </button>
              ) : (
                <span className="quick-path-step dim-line">{X.quickDone}</span>
              )
            }
          />
          {footer}
        </main>
      </div>
    );
  } else if (surface === 'kit') {
    body = (
      <div className="app surface-kit">
        <header className="track-bar">
          <button type="button" className="back-btn snap-focus" onClick={goHub}>
            ← {X.hubHome}
          </button>
          <div className="track-identity">
            <h1>{X.hubTools}</h1>
            <small>{X.hubToolsSub}</small>
          </div>
          {chromeControls}
        </header>
        <main className="kit-main">
          <section className="hub-tools mission-tool-deck" aria-label={X.hubTools}>
            <div className="hub-placement-entry dim-line ff-plate reg-marks hub-progress-plate">
              <button type="button" className="btn linkish snap-focus" onClick={() => setPlacementOpen((v) => !v)}>
                {lang === 'en' ? 'Placement pretest (12 questions)' : 'Pretest de nivel (12 preguntas)'}
              </button>
              {placementDone ? (
                <span>
                  {' '}
                  · {placementDone.pct}%{' '}
                  {placementDone.pct >= PLACEMENT_PASS_PCT
                    ? lang === 'en'
                      ? 'suggested track'
                      : 'track sugerido'
                    : lang === 'en'
                      ? 'fundamentals refresh'
                      : 'repaso fundamentos'}{' '}
                  {placementDone.suggestedTrack}
                </span>
              ) : null}
            </div>
            {placementOpen ? (
              <section className="hub-placement ff-plate reg-marks" aria-label={lang === 'en' ? 'Placement' : 'Nivelación'}>
                {PLACEMENT_QUESTIONS.map((q) => {
                  const display = placementChecks[q.id];
                  return (
                    <article key={q.id} className="assessment-q">
                      <p>{q.question[lang]}</p>
                      <div className="choices">
                        {display.choices.map((c, idx) => (
                          <button
                            key={c.en}
                            type="button"
                            className={`choice${placementAnswers[q.id] === idx ? ' picked' : ''}`}
                            onClick={() => setPlacementAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          >
                            {c[lang]}
                          </button>
                        ))}
                      </div>
                    </article>
                  );
                })}
                <button
                  type="button"
                  className="btn primary"
                  disabled={PLACEMENT_QUESTIONS.some((q) => placementAnswers[q.id] === undefined)}
                  onClick={() => {
                    let right = 0;
                    PLACEMENT_QUESTIONS.forEach((q) => {
                      if (placementAnswers[q.id] === placementChecks[q.id].answer) right += 1;
                    });
                    const pctPlacement = Math.round((right / PLACEMENT_QUESTIONS.length) * 100);
                    const suggestedTrack = pctPlacement >= PLACEMENT_PASS_PCT ? 4 : 1;
                    setPlacementDone({
                      right,
                      total: PLACEMENT_QUESTIONS.length,
                      pct: pctPlacement,
                      suggestedTrack,
                      at: Date.now(),
                    });
                    setPlacementOpen(false);
                    if (pctPlacement >= PLACEMENT_PASS_PCT) selectTrack(suggestedTrack);
                  }}
                >
                  {lang === 'en' ? 'Submit placement' : 'Enviar nivelación'}
                </button>
              </section>
            ) : null}
            <div className="hub-tool-row hub-progress-io ff-plate reg-marks hub-progress-plate">
              <button type="button" className="btn snap-focus" onClick={exportProgress}>
                {lang === 'en' ? 'Export progress' : 'Exportar progreso'}
              </button>
              <button type="button" className="btn snap-focus" onClick={() => importRef.current?.click()}>
                {lang === 'en' ? 'Import progress' : 'Importar progreso'}
              </button>
              <input
                ref={importRef}
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) importProgress(f);
                  e.target.value = '';
                }}
              />
            </div>
            <div className="hub-quick ff-plate reg-marks hub-progress-plate">
              <button type="button" className="btn gym-hub-cta snap-focus" onClick={enterGym}>
                {X.gymEnter} →
              </button>
              <p className="hub-safe gym-hub-sub">{X.gymEnterSub}</p>
            </div>
            <div className="hub-tool-row">
              {liveTools.map((m) => (
                <button key={m.id} type="button" className="hub-tool live snap-focus" onClick={() => openTool(m.id, 'hub')}>
                  {X[MODE_LABEL_KEY[m.id]]}
                </button>
              ))}
            </div>
            <div className="level-strip hub-levels ff-plate reg-marks">
              <div className="level-strip-head">{X.levelsTitle}</div>
              {levels.map((lv) => (
                <div key={lv.id} className={`level-row${lv.earned ? ' earned' : ''}`}>
                  <span>{lv.label}</span>
                  <b>{lv.earned ? X.levelEarned : X.levelLocked}</b>
                </div>
              ))}
            </div>
          </section>
          {footer}
        </main>
      </div>
    );
  } else if (surface === 'tool') {
    const toolTitle =
      mode === 'symbols'
        ? X.symbolsTitle
        : mode === 'reference'
          ? X.modeReference
          : X[MODE_LABEL_KEY[mode]];
    body = (
      <div className="app surface-tool">
        <header className="track-bar">
          <button type="button" className="back-btn snap-focus" onClick={leaveTool}>
            ← {toolReturn === 'track' ? X.backToLesson : X.hubHome}
          </button>
          <div className="track-identity">
            <h1>{toolTitle}</h1>
          </div>
          {chromeControls}
        </header>
        <main className="tool-main">
          {mode === 'symbols' ? (
            <SymbolIndex lang={lang} X={X} focusId={symbolFocus} />
          ) : mode === 'reference' ? (
            <CommandReference lang={lang} X={X} onOpenLesson={openLessonFromReference} />
          ) : mode === 'challenges' ? (
            <ChallengesMode
              lang={lang}
              untimed={challengesUntimed}
              onUntimedChange={setChallengesUntimed}
              banditLevel={banditLevel}
              onBanditLevelChange={setBanditLevel}
              reviewDueIds={reviewIds}
              onScored={({ score }) =>
                pushTicket(
                  lang === 'en' ? 'Challenge scored' : 'Desafío anotado',
                  `${score} ${lang === 'en' ? 'pts' : 'pts'}`,
                  'CHALLENGE',
                )
              }
            />
          ) : mode === 'troubleshoot' ? (
            <TroubleshootingMode
              lang={lang}
              onMissionWin={() =>
                setStamp({
                  show: true,
                  variant: 'mission',
                  text: lang === 'en' ? 'MISSION CLEAR' : 'MISIÓN OK',
                })
              }
            />
          ) : mode === 'projects' ? (
            <ProjectsMode lang={lang} />
          ) : mode === 'assessments' ? (
            <AssessmentsMode
              lang={lang}
              scores={assessmentScores}
              onSaveScore={saveAssessmentScore}
              onOpenLesson={openLessonFromReference}
              onPass={() => {}}
            />
          ) : mode === 'recovery' ? (
            <RecoveryMode
              lang={lang}
              completed={completed}
              checks={checks}
              checkMisses={checkMisses}
              onOpenLesson={openLessonFromReference}
            />
          ) : null}
          {footer}
        </main>
      </div>
    );
  } else {
    body = (
      <div className="app surface-track">
        <header className="track-bar">
          <button type="button" className="back-btn snap-focus" onClick={leaveTrack}>
            ← {TOOL_SURFACE_MODES.has(toolReturn) ? X.hubHome : X.hubBack}
          </button>
          <div className="track-identity">
            <span className="track-num">{trackMeta.icon}</span>
            <div>
              <h1>{trackMeta.title[lang]}</h1>
              <small>
                {trackLessons.length > 0
                  ? `${trackDoneCount}/${trackLessons.length} ${X.lessons}`
                  : X.catalogLocked}
              </small>
            </div>
          </div>
          {chromeControls}
        </header>

        <main className="track-main">
          {reviewSession ? (
            <p className="hub-review dim-line" aria-live="polite">
              {lang === 'en'
                ? `Review session ${reviewSession.i + 1}/${reviewSession.ids.length} · ${reviewSession.phase === 'check' ? 'knowledge check' : 'practice lab'}`
                : `Repaso ${reviewSession.i + 1}/${reviewSession.ids.length} · ${reviewSession.phase === 'check' ? 'comprobación' : 'laboratorio'}`}
            </p>
          ) : null}
          {!lesson ? (
            <TrackCampaign
              lang={lang}
              trackMeta={trackMeta}
              trackLessons={trackLessons}
              completed={completed}
              checks={checks}
              activeLessonId={lessonId}
              onOpenLesson={openLesson}
              X={X}
              blueprintBlock={
                <div className="blueprint-card inline ff-plate reg-marks">
                  <h4>{X.blueprintTitle}</h4>
                  <p>{X.blueprintSub}</p>
                  <h5>{X.blueprintModules}</h5>
                  <ol className="blueprint-modules">
                    {(trackMeta.modules || []).map((m) => (
                      <li key={m.en}>{m[lang]}</li>
                    ))}
                  </ol>
                </div>
              }
            />
          ) : (
            <>
            <button type="button" className="btn linkish snap-focus campaign-back-btn" onClick={() => setLessonId(null)}>
              ← {lang === 'en' ? 'Campaign map' : 'Mapa de campaña'}
            </button>
            <div className="lesson-deck lesson-deck--wide">
              <header className="lesson-deck__head">
                <div>
                  <span className="eyebrow">{X.teach}</span>
                  <h3>{lesson.title[lang]}</h3>
                  <p className="subtitle">{lesson.subtitle[lang]}</p>
                </div>
                <div className="meta-pills dim-line">
                  <span>{lesson.minutes} min</span>
                  <span>
                    +{lesson.xp} XP · {xpEarned} {X.hubXp.toLowerCase()}
                  </span>
                  <span>
                    {li + 1}/{trackLessons.length}
                  </span>
                </div>
              </header>

              <div className="command-deck-grid">
                <div className="briefing-plate flagship-surface lesson-learn lesson-briefing-cards">
                    <details open className="lesson-step card flagship-surface">
                      <summary>{lang === 'en' ? '1 · Understand' : '1 · Entender'}</summary>
                      <section>
                        <h4>{X.what}</h4>
                        <p>{renderLinkedText(lesson.what[lang], `${lesson.id}-what`)}</p>
                      </section>
                      <section>
                        <h4>{X.why}</h4>
                        <p>{renderLinkedText(lesson.why[lang], `${lesson.id}-why`)}</p>
                      </section>
                      <section>
                        <h4>{X.where}</h4>
                        <p>{renderLinkedText(lesson.where[lang], `${lesson.id}-where`)}</p>
                      </section>
                      <section>
                        <h4>{X.platforms}</h4>
                        <ul className="platform-list">
                          <li>
                            <strong>{X.windows}:</strong>{' '}
                            {renderLinkedText(lesson.platforms.windows[lang], `${lesson.id}-windows`)}
                          </li>
                          <li>
                            <strong>{X.linux}:</strong> {renderLinkedText(lesson.platforms.linux[lang], `${lesson.id}-linux`)}
                          </li>
                          <li>
                            <strong>{X.termux}:</strong>{' '}
                            {renderLinkedText(lesson.platforms.termux[lang], `${lesson.id}-termux`)}
                          </li>
                        </ul>
                      </section>
                    </details>

                    <details className="lesson-step card flagship-surface">
                      <summary>{lang === 'en' ? '2 · Study examples' : '2 · Estudiar ejemplos'}</summary>
                      <section>
                        <h4>{X.breakdown}</h4>
                        <div className="breakdown">
                          {lesson.breakdown.map((b) => (
                            <div key={b.part} className="break-row">
                              <code>{b.part}</code>
                              <span>{renderLinkedText(b.meaning[lang], `${lesson.id}-break-${b.part}`)}</span>
                            </div>
                          ))}
                        </div>
                        <button type="button" className="btn symbols-jump snap-focus" onClick={() => openSymbol(lessonSymbolId)}>
                          {X.openSymbols}
                        </button>
                        <p className="symbols-jump-hint">{X.openSymbolsHint}</p>
                      </section>
                      <section className="twin">
                        <div>
                          <h4>{X.example}</h4>
                          <pre className="code">{lesson.example}</pre>
                        </div>
                        <div>
                          <h4>{X.expected}</h4>
                          <pre className="code">{lesson.expectedOutput}</pre>
                        </div>
                      </section>
                      <section>
                        <h4>{X.mistakes}</h4>
                        <ul>
                          {lesson.mistakes.map((m) => (
                            <li key={m.en}>{renderLinkedText(m[lang], `${lesson.id}-mistake-${m.en}`)}</li>
                          ))}
                        </ul>
                      </section>
                    </details>
                </div>

                <div className={`terminal-column lesson-apply flagship-lesson-side${practiceOk ? ' is-success' : ''}`}>
                <XpBurst show={practiceOk} amount={lesson.xp} />
                <section className="card practice-card flagship-surface">
                  <h4>{X.practice}</h4>
                  <p>
                    {practicePrompt
                      ? renderLinkedText(practicePrompt[lang], `${lesson.id}-practice-prompt`)
                      : null}
                  </p>
                  {activeLessonLab?.steps ? (
                    <p className="dim-line" data-capstone-step={capstoneStep}>
                      {lang === 'en'
                        ? `Capstone step ${capstoneStep + 1}/${activeLessonLab.steps.length}`
                        : `Paso capstone ${capstoneStep + 1}/${activeLessonLab.steps.length}`}
                    </p>
                  ) : null}
                  <PhosphorTrace>
                    <div className="terminal flagship-terminal-glass">
                      <div className="termbar">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="dot" />
                        <span className="host">justi@justinlenovo:~</span>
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
                            placeholder={practicePlaceholder}
                            spellCheck={false}
                            autoComplete="off"
                            aria-label={lang === 'en' ? 'Type command in practice lab' : 'Escribe el comando en el laboratorio'}
                          />
                        </div>
                        {!output && lesson.example ? (
                          <p className="terminal-ghost-hint">
                            {lang === 'en' ? 'Example target output' : 'Salida objetivo de ejemplo'}
                          </p>
                        ) : null}
                        <pre className={output ? '' : 'terminal-ghost-output'} aria-live="polite">
                          {output ||
                            (lesson.example
                              ? `${lang === 'en' ? '# try' : '# prueba'} ${lesson.example}\n${lesson.expectedOutput || ''}`
                              : '')}
                        </pre>
                      </div>
                    </div>
                  </PhosphorTrace>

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
                    <span className="status" aria-live="polite">
                      {status}
                    </span>
                  </div>
                  {hintOpen ? (
                    <div className="hint-text">
                      {lesson.practice.hintLevels?.length ? (
                        <>
                          <p>{renderLinkedText(
                            lesson.practice.hintLevels[Math.min(hintLevel, lesson.practice.hintLevels.length - 1)][lang],
                            `${lesson.id}-practice-hint-${hintLevel}`,
                          )}</p>
                          {hintLevel < lesson.practice.hintLevels.length - 1 ? (
                            <button
                              type="button"
                              className="btn linkish"
                              onClick={() => setHintLevel((h) => h + 1)}
                            >
                              {lang === 'en' ? 'More hint' : 'Más pista'}
                            </button>
                          ) : null}
                        </>
                      ) : (
                        <p>{renderLinkedText(lesson.practice.hint[lang], `${lesson.id}-practice-hint`)}</p>
                      )}
                    </div>
                  ) : null}
                </section>
                </div>

                <aside className="objectives-plate flagship-surface">
                  {(() => {
                    const objDone = [practiceOk, checks.has(lesson.id), completed.has(lesson.id)].filter(
                      Boolean,
                    ).length;
                    const objPct = Math.round((objDone / 3) * 100);
                    return (
                      <>
                  <p className="dim-line">
                    <span>{lang === 'en' ? 'Objectives' : 'Objetivos'}</span>
                    <strong>
                      {objDone}/3
                    </strong>
                  </p>
                  <div className="objectives-bar bar" aria-hidden="true">
                    <i style={{ width: `${objPct}%` }} />
                  </div>
                      </>
                    );
                  })()}
                  <ol>
                    <li className={practiceOk ? 'done' : ''}>
                      {lang === 'en' ? 'Practice lab passed' : 'Laboratorio aprobado'}
                    </li>
                    <li className={checks.has(lesson.id) ? 'done' : ''}>
                      {lang === 'en' ? 'Knowledge check passed' : 'Comprobación aprobada'}
                    </li>
                    <li className={completed.has(lesson.id) ? 'done' : ''}>
                      {lang === 'en' ? 'Lesson marked complete' : 'Lección marcada completa'}
                    </li>
                  </ol>

                <section className="card check-card">
                  <h4>{X.check}</h4>
                  <p>{renderLinkedText(lesson.check.question[lang], `${lesson.id}-check-question`)}</p>
                  <div className="choices">
                    {(displayCheck?.choices || lesson.check.choices).map((c, idx) => (
                      <button
                        key={c.en}
                        type="button"
                        className={`choice snap-focus${checkChoice === idx ? ' picked' : ''}`}
                        onClick={() => submitCheck(idx)}
                      >
                        {renderLinkedText(c[lang], `${lesson.id}-choice-${idx}`, false)}
                      </button>
                    ))}
                  </div>
                  {checkMsg && (
                    <p className="check-msg" aria-live="polite">
                      {checkMsg}
                    </p>
                  )}
                </section>

                {completed.has(lesson.id) ? (
                  <div className="lesson-complete-frame" role="status">
                    <h4>{lang === 'en' ? 'Mission segment clear' : 'Tramo completado'}</h4>
                    <p>{X.completed}</p>
                  </div>
                ) : null}

                <div className="actions bottom">
                  <button type="button" className="btn primary snap-focus" onClick={goNext}>
                    {X.next} →
                  </button>
                </div>
                </aside>
              </div>
            </div>
            </>
          )}
          {footer}
        </main>
      </div>
    );
  }

  return (
    <>
      <ScanlineOverlay />
      <MagneticReticle />
      {booting ? <BootSequence onComplete={() => setBooting(false)} /> : null}
      <TicketToast tickets={tickets} onDismiss={dismissTicket} />
      <RubberStamp
        show={stamp.show}
        text={stamp.text}
        variant={stamp.variant}
        onDone={() => setStamp({ show: false, text: '', variant: 'mission' })}
      />
      <div
        ref={appShellRef}
        className={`app-shell flagship-shell titan-shell titan-surface-${surface}${surface === 'gym' ? '' : ''}`}
      >
        <FlagshipChrome lang={lang} hubProgressPct={pct} />
        <div className={`flagship-body${surface === 'gym' ? '' : ' with-nav-rail'}`}>
          {surface !== 'gym' ? <NavRail items={navItems} onSelect={onNavSelect} /> : null}
          <ShutterTransition viewKey={viewKey} className="titan-stage flagship-stage">
            {body}
          </ShutterTransition>
        </div>
      </div>

      {!onboarded && booting === false && (
        <div className="onboarding" role="presentation">
          <div
            ref={onboardCardRef}
            className="onboard-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboard-title"
          >
            <div className="onboard-logo" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M10 13h44v38H10z" stroke="#E8863A" strokeWidth="3" />
                <path d="M18 23l10 9-10 9" stroke="#e8ecef" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M34 42h12" stroke="#E8863A" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="eyebrow">ENGLISH · ESPAÑOL</span>
            <h1 id="onboard-title">{STR[onboardLang].welcome}</h1>
            <p>{STR[onboardLang].welcomeSub}</p>
            <label htmlFor="name">{STR[onboardLang].namePrompt}</label>
            <input
              id="name"
              className="name-input"
              aria-label={STR[onboardLang].nameFieldHint}
              placeholder={STR[onboardLang].nameFieldHint}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <label style={{ marginTop: 16 }}>{STR[onboardLang].choose}</label>
            <div className="language-choice">
              {['en', 'es'].map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`lang-pick${onboardLang === l ? ' active' : ''}`}
                  onClick={() => setOnboardLang(l)}
                >
                  {l === 'en' ? 'English' : 'Español'}
                </button>
              ))}
            </div>
            <button type="button" className="btn primary liquid-cta start snap-focus" onClick={finishOnboard}>
              {STR[onboardLang].start} →
            </button>
            <small className="privacy-line">✓ {STR[onboardLang].noAccount}</small>
          </div>
        </div>
      )}
      {nanoOpen ? (
        <div className="nano-overlay ff-plate" role="dialog" aria-modal="true" aria-label={lang === 'en' ? 'Nano editor' : 'Editor nano'}>
          <header>
            <b>{lang === 'en' ? 'GNU nano (simulated)' : 'GNU nano (simulado)'}</b>
            <button type="button" className="btn" onClick={() => setNanoOpen(false)}>
              {lang === 'en' ? 'Close' : 'Cerrar'}
            </button>
          </header>
          <textarea
            className="nano-area"
            value={nanoDraft}
            onChange={(e) => setNanoDraft(e.target.value)}
            spellCheck={false}
          />
          <footer className="actions">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setNanoOpen(false);
                setOutput(
                  (lesson?.practice?.output || nanoDraft) +
                    (lang === 'en' ? '\n\n(file saved in lab)' : '\n\n(archivo guardado en el lab)'),
                );
                setPracticeOk(true);
                setStatus(X.correct);
              }}
            >
              {lang === 'en' ? 'Save (Ctrl+O)' : 'Guardar (Ctrl+O)'}
            </button>
          </footer>
        </div>
      ) : null}
    </>
  );
}
