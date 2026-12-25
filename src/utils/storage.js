const KEY = 'terminal-forge-state-v2';
export const STATE_SCHEMA_VERSION = 3;

import { normalizeToolReturn } from './toolReturn.js';
import { defaultCard } from './spacedRepetition.js';

const VALID_MODES = new Set([
  'lessons',
  'symbols',
  'reference',
  'challenges',
  'troubleshoot',
  'projects',
  'scenarios',
  'assessments',
  'recovery',
]);

const VALID_SURFACES = new Set(['hub', 'track', 'tool', 'gym']);

function normalizeSrCards(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const [id, card] of Object.entries(raw)) {
    if (typeof id !== 'string' || !card || typeof card !== 'object') continue;
    out[id] = {
      due: typeof card.due === 'number' ? card.due : Date.now(),
      interval: typeof card.interval === 'number' ? card.interval : 0,
      ease: typeof card.ease === 'number' ? card.ease : 2.3,
      reps: typeof card.reps === 'number' ? card.reps : 0,
    };
  }
  return out;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const mode = VALID_MODES.has(parsed.mode) ? parsed.mode : 'lessons';
    let surface = VALID_SURFACES.has(parsed.surface) ? parsed.surface : 'hub';
    if (!parsed.surface) {
      if (mode === 'scenarios') surface = 'gym';
      else if (mode !== 'lessons') surface = 'tool';
      else surface = parsed.trackId && parsed.lessonId ? 'track' : 'hub';
    }
    let srCards = normalizeSrCards(parsed.srCards);
    if (!parsed.schemaVersion || parsed.schemaVersion < STATE_SCHEMA_VERSION) {
      const now = Date.now();
      for (const id of parsed.checks || []) {
        if (!srCards[id]) srCards[id] = defaultCard(now);
      }
    }
    return {
      schemaVersion: STATE_SCHEMA_VERSION,
      lang: parsed.lang === 'es' ? 'es' : 'en',
      completed: Array.isArray(parsed.completed)
        ? parsed.completed.filter((id) => typeof id === 'string')
        : [],
      checks: Array.isArray(parsed.checks)
        ? parsed.checks.filter((id) => typeof id === 'string')
        : [],
      checkMisses: Array.isArray(parsed.checkMisses)
        ? parsed.checkMisses.filter((id) => typeof id === 'string')
        : [],
      srCards,
      onboarded: !!parsed.onboarded,
      userName: typeof parsed.userName === 'string' ? parsed.userName : '',
      mode,
      surface,
      toolReturn: normalizeToolReturn(parsed.toolReturn),
      definitionMode:
        parsed.definitionMode === 'light' || parsed.definitionMode === 'off'
          ? parsed.definitionMode
          : 'full',
      trackId: Number.isInteger(parsed.trackId) ? parsed.trackId : 1,
      lessonId: typeof parsed.lessonId === 'string' ? parsed.lessonId : null,
      symbolFocus: typeof parsed.symbolFocus === 'string' ? parsed.symbolFocus : null,
      assessmentScores:
        parsed.assessmentScores && typeof parsed.assessmentScores === 'object'
          ? parsed.assessmentScores
          : {},
      challengesUntimed: !!parsed.challengesUntimed,
      banditLevel: Number.isInteger(parsed.banditLevel) ? parsed.banditLevel : 1,
      placementResult:
        parsed.placementResult && typeof parsed.placementResult === 'object'
          ? parsed.placementResult
          : null,
    };
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ schemaVersion: STATE_SCHEMA_VERSION, ...state }),
    );
  } catch {
    /* quota / private mode — app still works */
  }
}