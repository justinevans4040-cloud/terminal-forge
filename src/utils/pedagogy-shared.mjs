/** Shared pedagogy helpers for generator and curriculum fallbacks. */

export const BANNED_HINT_PHRASES = [
  'Re-read What / Why',
  'Relee Qué / Por qué',
  'Compare your attempt to the Safe example',
  'Compara tu intento con el ejemplo seguro',
  'Type a command in the practice box',
  'Escribe un comando en la caja de práctica',
  'Use the command taught in this lesson card',
  'Usa el comando de esta lección, no help',
];

export const BANNED_REFERENCE_PHRASES = [
  'Representative command',
  'Comando representativo',
  'See lesson breakdown and practice accepts',
  'Mira el desglose de la lección y los accepts',
  'Common flags vary by platform',
  'Las banderas cambian según la plataforma',
];

export function firstAcceptCmd(practice) {
  const acc = practice?.accept;
  if (!acc?.length) return '';
  const first = acc[0];
  return typeof first === 'string' ? first : first?.cmd || '';
}

export function taughtCommand(lesson) {
  return (firstAcceptCmd(lesson.practice) || lesson.example || '').trim();
}

/** Same source order as scripts/lint-content.mjs hint leak check */
export function taughtForHintLint(lesson) {
  const a0 = lesson.practice?.accept?.[0];
  const raw =
    lesson.example || (typeof a0 === 'object' && a0?.cmd ? a0.cmd : typeof a0 === 'string' ? a0 : '');
  return String(raw || firstAcceptCmd(lesson.practice) || '').trim();
}

function hintLeaksAnswer(hintEn, lesson) {
  const taught = taughtForHintLint(lesson).toLowerCase();
  const he = (hintEn || '').trim().toLowerCase();
  if (!taught || taught.length <= 4) return false;
  return he === taught || he.includes(taught);
}

export function firstSentence(biField) {
  const en = (biField?.en || '').trim();
  const es = (biField?.es || '').trim();
  const splitEn = en.split(/(?<=[.!?])\s+/)[0]?.trim() || en;
  const splitEs = es.split(/(?<=[.!?])\s+/)[0]?.trim() || es;
  return { en: splitEn, es: splitEs };
}

export function stripAnswerLeak(text, taught) {
  if (!text || !taught || taught.length < 5) return text;
  const low = text.toLowerCase();
  const ans = taught.toLowerCase();
  if (low === ans) return '';
  if (low.includes(ans)) {
    return text.replace(new RegExp(escapeRegExp(taught), 'gi'), '…').trim();
  }
  return text;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function hashLessonId(id) {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

export function hintLevel1(lesson) {
  const fromWhy = firstSentence(lesson.why);
  if (fromWhy.en) {
    return {
      en: stripAnswerLeak(fromWhy.en, taughtCommand(lesson)),
      es: stripAnswerLeak(fromWhy.es || fromWhy.en, taughtCommand(lesson)),
    };
  }
  const fromWhat = firstSentence(lesson.what);
  return {
    en: stripAnswerLeak(fromWhat.en, taughtCommand(lesson)),
    es: stripAnswerLeak(fromWhat.es || fromWhat.en, taughtCommand(lesson)),
  };
}

export function hintLevel2(lesson) {
  const taught = taughtCommand(lesson);
  const breakdown = lesson.breakdown || [];
  const parts = breakdown.map((b) => b.part).filter(Boolean);
  const safeParts = parts.filter((p) => {
    const pl = p.toLowerCase();
    const tl = taught.toLowerCase();
    return pl !== tl && !tl.includes(pl) && pl.length > 1;
  });
  const h = hashLessonId(lesson.id);
  if (safeParts.length && h % 3 !== 2) {
    const slice = safeParts.slice(0, 3);
    return {
      en: `Build from these pieces: ${slice.join(', ')}.`,
      es: `Arma el comando con: ${slice.join(', ')}.`,
    };
  }
  if (breakdown.length && (safeParts.length === 0 || h % 3 === 1)) {
    const m = breakdown[0].meaning;
    if (m?.en) {
      const en = m.en.split(/[.!?]/)[0]?.trim();
      return {
        en: en ? `Piece meaning: ${en}.` : `Piece meaning: ${m.en}`,
        es: `Significado de la pieza: ${(m.es || m.en).split(/[.!?]/)[0]?.trim() || m.es || m.en}.`,
      };
    }
  }
  const platKeys = lesson.platforms ? Object.keys(lesson.platforms) : [];
  if (platKeys.length && h % 3 === 2) {
    const pick = platKeys[h % platKeys.length];
    const label = { windows: 'Windows', linux: 'Linux', termux: 'Termux' }[pick] || pick;
    const cue = lesson.platforms[pick];
    const en = (cue?.en || '').split(/[.!?]/)[0]?.trim();
    if (en && !en.toLowerCase().includes(taught.toLowerCase())) {
      return {
        en: `${label} note: ${en}.`,
        es: `Nota ${label}: ${(cue?.es || en).split(/[.!?]/)[0]?.trim()}.`,
      };
    }
  }
  if (parts.length) {
    return {
      en: `The breakdown labels: ${parts.slice(0, 2).join(' + ')}.`,
      es: `Las piezas del desglose: ${parts.slice(0, 2).join(' + ')}.`,
    };
  }
  const sub = lesson.subtitle;
  return {
    en: stripAnswerLeak(sub?.en || lesson.title?.en || '', taught),
    es: stripAnswerLeak(sub?.es || lesson.title?.es || '', taught),
  };
}

export function hintLevel3(lesson) {
  const h = lesson.practice?.hint || {};
  const taught = taughtCommand(lesson);
  return {
    en: (h.en || taught).trim(),
    es: (h.es || h.en || taught).trim(),
  };
}

export function buildHintLevels(lesson) {
  const levels = [hintLevel1(lesson), hintLevel2(lesson), hintLevel3(lesson)];
  for (const row of levels) {
    for (const lang of ['en', 'es']) {
      const t = row[lang] || '';
      for (const banned of BANNED_HINT_PHRASES) {
        if (t.includes(banned)) {
          throw new Error(`${lesson.id}: hint contains banned phrase: ${banned}`);
        }
      }
    }
  }
  for (let i = 0; i < 2; i += 1) {
    if (hintLeaksAnswer(levels[i].en, lesson)) {
      if (i === 0) {
        const fromWhat = firstSentence(lesson.what);
        levels[i] = {
          en: stripAnswerLeak(fromWhat.en, taughtForHintLint(lesson)) || `Topic: ${lesson.title?.en}.`,
          es:
            stripAnswerLeak(fromWhat.es || fromWhat.en, taughtForHintLint(lesson)) ||
            `Tema: ${lesson.title?.es}.`,
        };
      } else {
        const where = firstSentence(lesson.where);
        levels[i] = {
          en: stripAnswerLeak(where.en, taughtForHintLint(lesson)) || `Context: ${lesson.subtitle?.en || ''}.`,
          es:
            stripAnswerLeak(where.es || where.en, taughtForHintLint(lesson)) ||
            `Contexto: ${lesson.subtitle?.es || ''}.`,
        };
      }
    }
    if (hintLeaksAnswer(levels[i].en, lesson)) {
      levels[i] = {
        en: `Topic: ${lesson.title?.en || 'this skill'}.`,
        es: `Tema: ${lesson.title?.es || 'esta habilidad'}.`,
      };
    }
  }
  return levels;
}

const MISTAKE_PATTERNS = [
  { match: /spaces?\s+around\s*=/i, pattern: '^\\s*\\w+\\s+=\\s*' },
  { match: /wrong\s+folder|wrong\s+directory/i, pattern: 'cd\\s+(?!\\.\\.)[^\\s~./][^\\s]*' },
  { match: /without\s+quotes|forget.*quotes/i, pattern: '\\s+[^"\\\']+\\s+[^"\\\']' },
  { match: /help\b|man\s+page/i, pattern: '^help$|^man\\b' },
  { match: /sudo\s+everything|always\s+sudo/i, pattern: '^sudo\\s' },
  { match: /rm\s+-rf\s+[/~]/i, pattern: 'rm\\s+-rf\\s+(/|~)\\s*$' },
  { match: /paste/i, pattern: '^curl\\s.*\\|\\s*(ba)?sh' },
  { match: /linux\s+only|only\s+linux/i, pattern: '^(uname|lsb_release)' },
];

export function buildDiagnostic(lesson) {
  const rows = [];
  const topicEn = lesson.title?.en || 'this lesson';
  const topicEs = lesson.title?.es || 'esta lección';

  rows.push({
    wrongPattern: '^\\s*$',
    feedback: {
      en: `Start with one command for “${topicEn}”, then press Run.`,
      es: `Empieza con un comando para «${topicEs}», luego pulsa Ejecutar.`,
    },
  });

  const mistakes = lesson.mistakes || [];
  for (const m of mistakes.slice(0, 2)) {
    const en = m.en || '';
    let pattern = null;
    for (const rule of MISTAKE_PATTERNS) {
      if (rule.match.test(en)) {
        pattern = rule.pattern;
        break;
      }
    }
    if (!pattern) {
      const quoted = en.match(/"([^"]+)"/);
      if (quoted) pattern = escapeRegExp(quoted[1]);
    }
    if (!pattern) continue;
    rows.push({
      wrongPattern: pattern,
      feedback: {
        en: en.length > 120 ? `${en.slice(0, 117)}…` : en,
        es: (m.es || en).length > 120 ? `${(m.es || en).slice(0, 117)}…` : m.es || en,
      },
    });
  }

  rows.push({
    wrongPattern: '^help$|^man\\s',
    feedback: {
      en: `Use the practice skill from “${topicEn}”; save help/man for after you try.`,
      es: `Usa la habilidad de práctica de «${topicEs}»; deja help/man para después de intentar.`,
    },
  });

  return rows.slice(0, 4);
}

export function buildFadedStages(lesson) {
  const p = lesson.practice;
  if (!p?.accept?.length) return [];
  const taught = taughtCommand(lesson);
  if (taught && taught.includes(' ')) {
    const verb = taught.split(/\s+/)[0];
    return [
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
  }
  if (taught) {
    return [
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
  return [];
}

export function buildLessonPedagogy(lesson) {
  return {
    practice: {
      hintLevels: buildHintLevels(lesson),
      diagnostic: buildDiagnostic(lesson),
      fadedStages: buildFadedStages(lesson),
    },
  };
}