const KEY = 'terminal-forge-state-v2';

import { normalizeToolReturn } from './toolReturn.js';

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
    return {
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
    };
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ schemaVersion: 2, ...state }));
  } catch {
    /* quota / private mode — app still works */
  }
}