import { lessonsForTrack } from '../data/curriculum.js';
import { TRACK_TIER_DEFS } from '../data/trackTiers.js';

export function continueTarget(TRACKS, completed) {
  for (const t of TRACKS) {
    const tl = lessonsForTrack(t.id);
    if (!tl.length) continue;
    const next = tl.find((l) => !completed.has(l.id));
    if (next) return { track: t, lesson: next };
  }
  return null;
}

export function trackProgress(tl, completed) {
  const total = tl.length;
  const done = tl.filter((l) => completed.has(l.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
}

export function tierProgress(tier, TRACKS, completed) {
  const tls = tier.trackIds.flatMap((id) => {
    const track = TRACKS.find((t) => t.id === id);
    return track ? lessonsForTrack(track.id) : [];
  });
  return trackProgress(tls, completed);
}

export function tierProgressAll(TRACKS, completed) {
  return TRACK_TIER_DEFS.map((tier) => ({
    tier,
    ...tierProgress(tier, TRACKS, completed),
  }));
}

/**
 * @returns {'locked'|'next'|'active'|'done'|'mastered'}
 */
export function lessonNodeState(lesson, trackLessons, completed, checks, activeLessonId) {
  const idx = trackLessons.findIndex((l) => l.id === lesson.id);
  if (idx < 0) return 'locked';
  const prevOk = idx === 0 || completed.has(trackLessons[idx - 1].id);
  const isBoss = idx === trackLessons.length - 1;
  if (!prevOk && !completed.has(lesson.id)) return 'locked';
  if (lesson.id === activeLessonId) return 'active';
  if (completed.has(lesson.id) && checks.has(lesson.id)) return 'mastered';
  if (completed.has(lesson.id)) return 'done';
  const firstOpen = trackLessons.find((l, i) => {
    const ok = i === 0 || completed.has(trackLessons[i - 1].id);
    return ok && !completed.has(l.id);
  });
  if (firstOpen?.id === lesson.id) return 'next';
  if (prevOk && !completed.has(lesson.id)) return 'next';
  return 'locked';
}

export function isCapstoneLesson(lesson, trackLessons) {
  if (!lesson || !trackLessons.length) return false;
  return trackLessons[trackLessons.length - 1].id === lesson.id;
}