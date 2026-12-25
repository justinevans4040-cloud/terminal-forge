import { TERM_LINKS } from '../data/symbols.js';

/** Pick the most relevant Symbol Index card for a lesson (not always $). */
export function symbolIdForLesson(lesson) {
  if (!lesson) return 'dollar-prompt';
  if (lesson.symbolId) return lesson.symbolId;

  const hay = [
    lesson.what?.en,
    lesson.why?.en,
    lesson.example,
    ...(lesson.breakdown || []).map((b) => b.part),
    ...(lesson.breakdown || []).map((b) => b.meaning?.en),
    lesson.practice?.prompt?.en,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  for (const link of TERM_LINKS) {
    for (const term of link.terms.en || []) {
      if (term.length > 2 && hay.includes(term.toLowerCase())) {
        return link.symbolId;
      }
    }
  }

  for (const link of TERM_LINKS) {
    for (const term of link.terms.en || []) {
      if (term.length <= 2 && hay.includes(term.toLowerCase())) {
        return link.symbolId;
      }
    }
  }

  return 'dollar-prompt';
}

export function totalXpEarned(completedIds, lessons) {
  const set = new Set(completedIds);
  return lessons.filter((l) => set.has(l.id)).reduce((sum, l) => sum + (l.xp || 0), 0);
}