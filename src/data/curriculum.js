import { TRACK1 } from './track1.js';
import { TRACK2 } from './track2.js';
import { TRACK3 } from './track3.js';
import { TRACKS, STR } from './meta.js';

export { TRACKS, STR };

export const LESSONS = [...TRACK1, ...TRACK2, ...TRACK3];

export function lessonsForTrack(trackId) {
  return LESSONS.filter((l) => l.track === trackId);
}

export function allLessons() {
  return LESSONS;
}

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || null;
}
