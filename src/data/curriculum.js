import { TRACK1 } from './track1.js';
import { TRACK2 } from './track2.js';
import { TRACK3 } from './track3.js';
import { TRACK4 } from './track4.js';
import { TRACK5 } from './track5.js';
import { TRACK6 } from './track6.js';
import { TRACK7 } from './track7.js';
import { TRACK8 } from './track8.js';
import { TRACK9 } from './track9.js';
import { TRACK10 } from './track10.js';
import { TRACK11 } from './track11.js';
import { TRACK12 } from './track12.js';
import { TRACK13 } from './track13.js';
import { TRACK14 } from './track14.js';
import { TRACK15 } from './track15.js';
import { TRACK16 } from './track16.js';
import { TRACK17 } from './track17.js';
import { TRACK18 } from './track18.js';
import { TRACK19 } from './track19.js';
import { TRACK20 } from './track20.js';
import { TRACK21 } from './track21.js';
import { TRACK22 } from './track22.js';
import { TRACK23 } from './track23.js';
import { TRACK24 } from './track24.js';
import { TRACK25 } from './track25.js';
import { TRACK26 } from './track26.js';
import { TRACK27 } from './track27.js';
import { TRACKS, STR, LEARNING_MODES } from './meta.js';
import { LESSON_PEDAGOGY } from './lessonPedagogy.js';
import {
  buildDiagnostic,
  buildFadedStages,
  buildHintLevels,
  BANNED_HINT_PHRASES,
} from '../utils/pedagogy-shared.mjs';

export { TRACKS, STR, LEARNING_MODES };

function mergePedagogyPractice(practice, lesson) {
  if (!practice) return practice;
  const p = { ...practice };
  const override = LESSON_PEDAGOGY[lesson.id]?.practice;

  if (override?.hintLevels?.length === 3) {
    p.hintLevels = override.hintLevels;
  } else if (!p.hintLevels?.length) {
    p.hintLevels = buildHintLevels(lesson);
  }

  if (override?.diagnostic?.length) {
    p.diagnostic = override.diagnostic;
  } else if (!p.diagnostic?.length) {
    p.diagnostic = buildDiagnostic(lesson);
  }

  if (override?.fadedStages?.length) {
    p.fadedStages = override.fadedStages;
  } else if (!p.fadedStages?.length) {
    const faded = buildFadedStages(lesson);
    if (faded.length) p.fadedStages = faded;
  }

  for (const [i, h] of (p.hintLevels || []).entries()) {
    for (const lang of ['en', 'es']) {
      const t = h?.[lang] || '';
      for (const banned of BANNED_HINT_PHRASES) {
        if (t.includes(banned)) {
          throw new Error(`${lesson.id}: hintLevels[${i}].${lang} uses banned boilerplate`);
        }
      }
    }
  }

  return p;
}

function lessonWithDefaults(lesson) {
  const check = lesson.check ? { ...lesson.check } : {};
  if (check.choices?.length && typeof check.answer === 'number' && !check.explain?.en) {
    const c = check.choices[check.answer];
    if (c?.en) {
      check.explain = {
        en: `The best answer: ${c.en}`,
        es: c.es ? `La mejor respuesta: ${c.es}` : `The best answer: ${c.en}`,
      };
    }
  }
  const practice = mergePedagogyPractice(lesson.practice, lesson);
  const next = {
    ...lesson,
    check: check === lesson.check ? lesson.check : check,
    practice: practice === lesson.practice ? lesson.practice : practice,
  };
  return next;
}

export const RAW_LESSONS = [
  ...TRACK1,
  ...TRACK2,
  ...TRACK3,
  ...TRACK4,
  ...TRACK5,
  ...TRACK6,
  ...TRACK7,
  ...TRACK8,
  ...TRACK9,
  ...TRACK10,
  ...TRACK11,
  ...TRACK12,
  ...TRACK13,
  ...TRACK14,
  ...TRACK15,
  ...TRACK16,
  ...TRACK17,
  ...TRACK18,
  ...TRACK19,
  ...TRACK20,
  ...TRACK21,
  ...TRACK22,
  ...TRACK23,
  ...TRACK24,
  ...TRACK25,
  ...TRACK26,
  ...TRACK27,
];

export const LESSONS = RAW_LESSONS.map(lessonWithDefaults);

export function lessonsForTrack(trackId) {
  return LESSONS.filter((l) => l.track === trackId);
}

export function allLessons() {
  return LESSONS;
}

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || null;
}

export function getTrackMeta(trackId) {
  return TRACKS.find((t) => t.id === trackId) || TRACKS[0];
}