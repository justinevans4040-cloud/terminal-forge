/**
 * Bulk-enrich lessons: hintLevels, check.explain, practice.diagnostic, reference.flags.
 * Run: node scripts/enrich-lesson-quality.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { TRACK1 } from '../src/data/track1.js';
import { TRACK2 } from '../src/data/track2.js';
import { TRACK3 } from '../src/data/track3.js';
import { TRACK4 } from '../src/data/track4.js';
import { TRACK5 } from '../src/data/track5.js';
import { TRACK6 } from '../src/data/track6.js';
import { TRACK7 } from '../src/data/track7.js';
import { TRACK8 } from '../src/data/track8.js';
import { TRACK9 } from '../src/data/track9.js';
import { TRACK10 } from '../src/data/track10.js';
import { TRACK11 } from '../src/data/track11.js';
import { TRACK12 } from '../src/data/track12.js';
import { TRACK13 } from '../src/data/track13.js';
import { TRACK14 } from '../src/data/track14.js';
import { TRACK15 } from '../src/data/track15.js';
import { TRACK16 } from '../src/data/track16.js';
import { TRACK17 } from '../src/data/track17.js';
import { TRACK18 } from '../src/data/track18.js';
import { TRACK19 } from '../src/data/track19.js';
import { TRACK20 } from '../src/data/track20.js';
import { TRACK21 } from '../src/data/track21.js';
import { TRACK22 } from '../src/data/track22.js';
import { TRACK23 } from '../src/data/track23.js';
import { TRACK24 } from '../src/data/track24.js';
import { TRACK25 } from '../src/data/track25.js';
import { TRACK26 } from '../src/data/track26.js';
import { primaryTaughtCommand } from '../src/utils/taughtCommand.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src/data');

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

function taughtCmd(lesson) {
  try {
    return primaryTaughtCommand(lesson).trim();
  } catch {
    const a = lesson.practice?.accept?.[0];
    if (typeof a === 'string') return a.trim();
    return lesson.example?.trim() || '';
  }
}

function norm(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function hintGivesAnswer(hint, taught) {
  const h = norm(hint);
  const t = norm(taught);
  if (!t || t.length <= 4) return false;
  if (h === t) return true;
  if (h.includes(t)) return true;
  if (h === `try: ${t}` || h === `prueba: ${t}`) return true;
  return false;
}

function flagsFromBreakdown(lesson) {
  const parts = lesson.breakdown || [];
  if (!parts.length) {
    return {
      en: 'Use --help or man for the full option list.',
      es: 'Usa --help o man para ver todas las opciones.',
    };
  }
  return {
    en: parts.map((p) => `${p.part}: ${p.meaning?.en || ''}`.trim()).join('; '),
    es: parts.map((p) => `${p.part}: ${p.meaning?.es || ''}`.trim()).join('; '),
  };
}

function generateHintLevels(lesson, taught) {
  const cmd0 = taught.split(/\s+/)[0] || 'command';
  const whyEn = (lesson.why?.en || lesson.what?.en || '').split('.').filter(Boolean)[0]?.trim();
  const whyEs = (lesson.why?.es || lesson.what?.es || '').split('.').filter(Boolean)[0]?.trim();
  const parts = (lesson.breakdown || []).slice(0, 3).map((b) => b.part).filter(Boolean);
  const partsEs = (lesson.breakdown || []).slice(0, 3).map((b) => b.part).filter(Boolean);

  const concept = {
    en: whyEn ? `${whyEn}.` : `Re-read what this lesson is trying to accomplish before typing.`,
    es: whyEs ? `${whyEs}.` : `Relee el objetivo de la lección antes de escribir.`,
  };

  const partial = {
    en: parts.length
      ? `Combine the pieces from the breakdown: ${parts.join(', ')}.`
      : `Start from the command family in the subtitle — not a random shortcut.`,
    es: partsEs.length
      ? `Combina las piezas del desglose: ${partsEs.join(', ')}.`
      : `Parte de la familia de comando del subtítulo — no un atajo al azar.`,
  };

  const strong = {
    en: `Your line should begin with \`${cmd0}\` and satisfy the practice prompt.`,
    es: `Tu línea debe empezar con \`${cmd0}\` y cumplir el prompt de práctica.`,
  };

  return [concept, partial, strong];
}

function generateExplain(lesson) {
  if (lesson.check?.explain?.en?.trim() && lesson.check?.explain?.es?.trim()) {
    const en = lesson.check.explain.en;
    if (!/^the best answer:/i.test(en) && !/^la mejor respuesta:/i.test(en)) {
      return lesson.check.explain;
    }
  }
  const idx = lesson.check?.answer;
  const choice = lesson.check?.choices?.[idx];
  if (!choice) return null;
  const hookEn = (lesson.why?.en || '').split('.').filter(Boolean)[0]?.trim();
  const hookEs = (lesson.why?.es || '').split('.').filter(Boolean)[0]?.trim();
  return {
    en: hookEn
      ? `${hookEn} — that is why the answer about “${choice.en.slice(0, 60)}” matches how operators use this in real work.`
      : `Operators pick “${choice.en}” because it matches the behavior described in the lesson — not the distracting options.`,
    es: hookEs
      ? `${hookEs} — por eso la opción sobre “${choice.es.slice(0, 60)}” coincide con el uso real.`
      : `Se elige “${choice.es}” porque encaja con el comportamiento de la lección — no con las opciones distractoras.`,
  };
}

function generateDiagnostic(lesson, taught) {
  const out = [];
  const low = taught.toLowerCase();
  const id = lesson.id;

  if (/grep.*-r/i.test(taught) || id.includes('grep')) {
    out.push({
      wrongPattern: '^grep\\s+(?!.*-[rR])',
      feedback: {
        en: 'Without -R/-r, grep only searches this folder’s files — not subdirectories.',
        es: 'Sin -R/-r, grep solo busca en archivos de esta carpeta — no en subdirectorios.',
      },
    });
  }
  if (/\s>\s/.test(taught) && !/\s>>\s/.test(taught)) {
    out.push({
      wrongPattern: '>>',
      feedback: {
        en: '>> appends; this exercise expects > to write (or replace) the target once.',
        es: '>> añade al final; este ejercicio espera > para escribir (o reemplazar) el archivo.',
      },
    });
  }
  if (low.includes('chmod') && !low.includes('-r')) {
    out.push({
      wrongPattern: '^chmod\\s+(?!.*\\+x)',
      feedback: {
        en: 'Scripts need execute permission — look for +x on the file.',
        es: 'Los scripts necesitan permiso de ejecución — busca +x en el archivo.',
      },
    });
  }
  if (low.startsWith('ls') && (id.includes('hidden') || (lesson.what?.en || '').toLowerCase().includes('hidden'))) {
    out.push({
      wrongPattern: '^ls(?!.*-a)',
      feedback: {
        en: 'Hidden names start with a dot — plain ls skips them without -a.',
        es: 'Los nombres ocultos empiezan con punto — ls sin -a no los muestra.',
      },
    });
  }
  if (low.startsWith('find') && !low.includes('-name')) {
    out.push({
      wrongPattern: '^find\\s+\\.(?!.*-name)',
      feedback: {
        en: 'Narrow find with -name (or -type) or you will walk the whole tree blindly.',
        es: 'Acota find con -name (o -type) o recorrerás todo el árbol a ciegas.',
      },
    });
  }
  if (low.startsWith('git clone')) {
    out.push({
      wrongPattern: '^git\\s+pull',
      feedback: {
        en: 'pull updates an existing clone — clone creates a new copy from the remote.',
        es: 'pull actualiza un clon existente — clone crea una copia nueva desde el remoto.',
      },
    });
  }
  if (low.includes('df -h')) {
    out.push({
      wrongPattern: '^df\\s*$',
      feedback: {
        en: 'Plain df works but -h makes free space readable — that is the lesson target.',
        es: 'df solo funciona pero -h hace legible el espacio libre — ese es el objetivo.',
      },
    });
  }
  if (low.startsWith('tar') && low.includes('-c')) {
    out.push({
      wrongPattern: 'tar\\s+.*-x',
      feedback: {
        en: '-x extracts; this practice wants -c to create the archive.',
        es: '-x extrae; esta práctica quiere -c para crear el archivo.',
      },
    });
  }

  if (!out.length && taught.length > 3) {
    const cmd0 = taught.split(/\s+/)[0];
    out.push({
      wrongPattern: `^(?!${cmd0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
      feedback: {
        en: `This lesson centers on ${cmd0} — compare your first word with the example.`,
        es: `Esta lección gira en ${cmd0} — compara tu primera palabra con el ejemplo.`,
      },
    });
    out.push({
      wrongPattern: '^sudo\\s+',
      feedback: {
        en: 'sudo is not required here unless the lesson explicitly shows it.',
        es: 'sudo no hace falta aquí salvo que la lección lo muestre explícitamente.',
      },
    });
  }

  return out.slice(0, 3);
}

function conceptHint(lesson, taught) {
  const levels = generateHintLevels(lesson, taught);
  return { en: levels[0].en, es: levels[0].es };
}

function escSq(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ');
}

function escDq(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, ' ');
}

function objHintLevels(levels, dq) {
  const e = dq ? escDq : escSq;
  const q = dq ? '"' : "'";
  return `      hintLevels: [
        { en: ${q}${e(levels[0].en)}${q}, es: ${q}${e(levels[0].es)}${q} },
        { en: ${q}${e(levels[1].en)}${q}, es: ${q}${e(levels[1].es)}${q} },
        { en: ${q}${e(levels[2].en)}${q}, es: ${q}${e(levels[2].es)}${q} },
      ],`;
}

function objDiagnostic(diags, dq) {
  if (!diags.length) return '';
  const e = dq ? escDq : escSq;
  const q = dq ? '"' : "'";
  const rows = diags
    .map(
      (d) => `        {
          wrongPattern: ${q}${e(d.wrongPattern)}${q},
          feedback: { en: ${q}${e(d.feedback.en)}${q}, es: ${q}${e(d.feedback.es)}${q} },
        }`,
    )
    .join(',\n');
  return `      diagnostic: [\n${rows},\n      ],`;
}

function objExplain(explain, dq) {
  const e = dq ? escDq : escSq;
  const q = dq ? '"' : "'";
  return `      explain: { en: ${q}${e(explain.en)}${q}, es: ${q}${e(explain.es)}${q} },`;
}

function patchFlags(block, flags, dq) {
  const e = dq ? escDq : escSq;
  const q = dq ? '"' : "'";
  const enPat = dq
    ? /en: "See lesson breakdown and practice accepts\."/
    : /en: 'See lesson breakdown and practice accepts\.'/;
  const esPat = dq
    ? /es: "Mira el desglose de la lección y los accepts de práctica\."/
    : /es: 'Mira el desglose de la lección y los accepts de práctica\.'/;

  let next = block;
  if (enPat.test(next)) next = next.replace(enPat, `en: ${q}${e(flags.en)}${q}`);
  if (esPat.test(next)) next = next.replace(esPat, `es: ${q}${e(flags.es)}${q}`);
  return next;
}

function patchLessonBlock(block, lesson) {
  const taught = taughtCmd(lesson);
  const dq = block.includes(`id: "${lesson.id}"`);
  let next = block;

  next = patchFlags(next, flagsFromBreakdown(lesson), dq);

  const levels = generateHintLevels(lesson, taught);
  const explain = generateExplain(lesson);
  const diags = generateDiagnostic(lesson, taught);
  const hint = hintGivesAnswer(lesson.practice?.hint, taught) ? conceptHint(lesson, taught) : lesson.practice?.hint;

  if (/hintLevels:/.test(next)) {
    next = next.replace(/hintLevels:\s*\[[\s\S]*?\],/, objHintLevels(levels, dq));
  } else if (/practice:\s*\{/.test(next)) {
    next = next.replace(/(practice:\s*\{[\s\S]*?output:\s*[^\n]+,)\n/, `$1\n${objHintLevels(levels, dq)}\n`);
  }

  if (hint && /hint:\s*\{/.test(next)) {
    const e = dq ? escDq : escSq;
    const q = dq ? '"' : "'";
    next = next.replace(/hint:\s*\{[^}]*\}/, `hint: { en: ${q}${e(hint.en)}${q}, es: ${q}${e(hint.es)}${q} }`);
  }

  if (diags.length) {
    if (/diagnostic:\s*\[/.test(next)) {
      next = next.replace(/diagnostic:\s*\[[\s\S]*?\],/, `${objDiagnostic(diags, dq)}`);
    } else if (/hintLevels:/.test(next)) {
      next = next.replace(/(hintLevels:\s*\[[\s\S]*?\],)\n/, `$1\n${objDiagnostic(diags, dq)}\n`);
    }
  }

  if (explain && !/explain:\s*\{/.test(next) && /check:\s*\{/.test(next)) {
    next = next.replace(/(answer:\s*\d+,)\n(\s*\},)/, `$1\n${objExplain(explain, dq)}\n$2`);
    next = next.replace(/("answer":\s*\d+),(\n\s*\})/, `$1,\n${objExplain(explain, true)}\n$2`);
  } else if (explain && /explain:\s*\{/.test(next) && /The best answer:|La mejor respuesta:/i.test(next)) {
    const e = dq ? escDq : escSq;
    const q = dq ? '"' : "'";
    next = next.replace(/explain:\s*\{[^}]*\}/, `explain: { en: ${q}${e(explain.en)}${q}, es: ${q}${e(explain.es)}${q} }`);
  }

  return next;
}

let changedFiles = 0;
let patchedLessons = 0;

for (const file of fs.readdirSync(dataDir).filter((f) => /^track\d+\.js$/.test(f))) {
  const trackNum = parseInt(file.match(/\d+/)[0], 10);
  const filePath = path.join(dataDir, file);
  let src = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  for (const lesson of RAW_LESSONS.filter((l) => l.track === trackNum)) {
    const idPat = lesson.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sliceRe = new RegExp(
      `id: ['"]${idPat}['"][\\s\\S]*?(?:\\n  \\},\\n|\\n  \\}\\n];)`,
    );
    const m = src.match(sliceRe);
    if (!m) continue;
    const patched = patchLessonBlock(m[0], lesson);
    if (patched !== m[0]) {
      src = src.replace(m[0], patched);
      changed = true;
      patchedLessons += 1;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, src);
    changedFiles += 1;
  }
}

console.log(`Enriched ${patchedLessons} lesson blocks across ${changedFiles} track files.`);