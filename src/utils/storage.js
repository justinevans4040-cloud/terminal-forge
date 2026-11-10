const KEY = 'terminal-forge-state-v2';

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      lang: parsed.lang === 'es' ? 'es' : 'en',
      completed: Array.isArray(parsed.completed)
        ? parsed.completed.filter((id) => typeof id === 'string')
        : [],
      checks: Array.isArray(parsed.checks)
        ? parsed.checks.filter((id) => typeof id === 'string')
        : [],
      onboarded: !!parsed.onboarded,
      userName: typeof parsed.userName === 'string' ? parsed.userName : '',
      mode: parsed.mode === 'symbols' ? 'symbols' : 'lessons',
      definitionMode:
        parsed.definitionMode === 'light' || parsed.definitionMode === 'off'
          ? parsed.definitionMode
          : 'full',
      trackId: Number.isInteger(parsed.trackId) ? parsed.trackId : 1,
      lessonId: typeof parsed.lessonId === 'string' ? parsed.lessonId : null,
    };
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ schemaVersion: 1, ...state }));
  } catch {
    /* quota / private mode — app still works */
  }
}
