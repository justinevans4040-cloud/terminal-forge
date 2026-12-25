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
import { TRACKS, STR, LEARNING_MODES } from './meta.js';

export { TRACKS, STR, LEARNING_MODES };

function firstAcceptCmd(practice) {
  const acc = practice?.accept;
  if (!acc?.length) return '';
  const first = acc[0];
  return typeof first === 'string' ? first : first?.cmd || '';
}

function enrichPractice(practice, lesson) {
  if (!practice) return practice;
  const p = { ...practice };
  const taught = (firstAcceptCmd(p) || lesson.example || '').trim();
  const topicEn = lesson.title?.en || 'this lesson';
  const topicEs = lesson.title?.es || 'esta lección';

  if (!p.hintLevels?.length) {
    const h = p.hint || {};
    p.hintLevels = [
      {
        en: 'Re-read What / Why on the card, then read the practice prompt aloud.',
        es: 'Relee Qué / Por qué en la tarjeta y luego lee en voz alta el enunciado de práctica.',
      },
      {
        en: 'Compare your attempt to the Safe example line — same verb first, then flags/paths.',
        es: 'Compara tu intento con el ejemplo seguro: mismo verbo primero, luego banderas/rutas.',
      },
      {
        en: (h.en || taught || '').trim(),
        es: (h.es || h.en || taught || '').trim(),
      },
    ];
  }

  if (!p.diagnostic?.length) {
    p.diagnostic = [
      {
        wrongPattern: '^\\s*$',
        feedback: {
          en: 'Type a command in the practice box, then press Run.',
          es: 'Escribe un comando en la caja de práctica y pulsa Ejecutar.',
        },
      },
      {
        wrongPattern: '^help$|^man\\s',
        feedback: {
          en: 'Use the command taught in this lesson card, not help/man.',
          es: 'Usa el comando de esta lección, no help/man.',
        },
      },
    ];
  }

  if (!p.fadedStages?.length && taught && taught.includes(' ')) {
    const verb = taught.split(/\s+/)[0];
    p.fadedStages = [
      {
        prompt: {
          en: `Faded practice — finish the command starting with: ${verb}`,
          es: `Práctica guiada — completa el comando empezando con: ${verb}`,
        },
        scaffold: verb,
        accept: typeof p.accept[0] === 'string' ? [taught] : p.accept,
      },
      {
        prompt: p.prompt,
        scaffold: '',
        accept: p.accept,
      },
    ];
  } else if (!p.fadedStages?.length && taught) {
    p.fadedStages = [
      {
        prompt: {
          en: 'Faded practice — run the full command from memory.',
          es: 'Práctica guiada — ejecuta el comando completo de memoria.',
        },
        scaffold: '',
        accept: p.accept,
      },
    ];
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
  const practice = enrichPractice(lesson.practice, lesson);
  const next = {
    ...lesson,
    check: check === lesson.check ? lesson.check : check,
    practice: practice === lesson.practice ? lesson.practice : practice,
  };
  return next;
}

const RAW_LESSONS = [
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