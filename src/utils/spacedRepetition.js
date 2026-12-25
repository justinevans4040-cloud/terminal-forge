/** Spaced repetition scheduling (SM-2 lite) for lesson review cards. */

const MS_DAY = 86_400_000;

/** @param {number} [now] */
export function defaultCard(now = Date.now()) {
  return { due: now, interval: 0, ease: 2.3, reps: 0 };
}

/**
 * @param {{ due: number, interval: number, ease: number, reps: number }} card
 * @param {'good'|'miss'} quality
 * @param {number} [now]
 */
export function scheduleCard(card, quality, now = Date.now()) {
  const next = { ...card };
  if (quality === 'miss') {
    next.reps = 0;
    next.interval = 0;
    next.due = now + MS_DAY;
    next.ease = Math.max(1.3, next.ease - 0.2);
    return next;
  }
  next.reps += 1;
  if (next.reps === 1) next.interval = 1;
  else if (next.reps === 2) next.interval = 3;
  else next.interval = Math.round(next.interval * next.ease);
  next.ease = Math.min(2.8, next.ease + 0.05);
  next.due = now + next.interval * MS_DAY;
  return next;
}

/**
 * @param {Record<string, { due: number }>} cards
 * @param {number} [now]
 */
export function countDueReviews(cards, now = Date.now()) {
  if (!cards || typeof cards !== 'object') return 0;
  return Object.values(cards).filter((c) => c && typeof c.due === 'number' && c.due <= now).length;
}

/**
 * @param {Record<string, { due: number }>} cards
 * @param {number} [now]
 * @returns {string[]}
 */
export function dueLessonIds(cards, now = Date.now()) {
  if (!cards || typeof cards !== 'object') return [];
  return Object.entries(cards)
    .filter(([, c]) => c && typeof c.due === 'number' && c.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}