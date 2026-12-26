/**
 * Migrator: add lesson.reference[] after example line. Skips lessons that already have reference.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LESSONS } from '../src/data/curriculum.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src/data');

function esc(s) {
  return String(s || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, ' ');
}

function escDq(s) {
  return String(s || '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, ' ');
}

let injected = 0;

for (const file of fs.readdirSync(dataDir).filter((f) => /^track\d+\.js$/.test(f))) {
  const trackNum = parseInt(file.match(/\d+/)[0], 10);
  let src = fs.readFileSync(path.join(dataDir, file), 'utf8');
  let changed = false;

  for (const lesson of LESSONS.filter((l) => l && l.track === trackNum)) {
    const id = lesson.id;
    const idPat = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sliceRe = new RegExp(`id: ['"]${idPat}['"][\\s\\S]*?(?=\\n  \\},|\n];)`);
    const slice = src.match(sliceRe)?.[0];
    if (!slice || slice.includes('reference:')) continue;

    const first = (lesson.example || '').trim().split(/\s+/)[0];
    const name = first?.replace(/^["']|["']$/g, '') || '';
    if (!name || name.includes('$')) continue;

    const usesDq = slice.includes(`id: "${id}"`);
    const refBlock = usesDq
      ? `    reference: [
      {
        name: "${escDq(name)}",
        example: "${escDq(lesson.example)}",
        purpose: {
          en: "${escDq(lesson.what?.en)}",
          es: "${escDq(lesson.what?.es)}"
        },
        syntax: {
          en: "${escDq(name)} [options] [arguments]",
          es: "${escDq(name)} [opciones] [argumentos]"
        },
        flags: {
          en: "See lesson breakdown and practice accepts.",
          es: "Mira el desglose de la lección y los accepts de práctica."
        }
      }
    ],`
      : `    reference: [
      {
        name: '${esc(name)}',
        example: '${esc(lesson.example)}',
        purpose: {
          en: '${esc(lesson.what?.en)}',
          es: '${esc(lesson.what?.es)}',
        },
        syntax: {
          en: '${esc(name)} [options] [arguments]',
          es: '${esc(name)} [opciones] [argumentos]',
        },
        flags: {
          en: 'See lesson breakdown and practice accepts.',
          es: 'Mira el desglose de la lección y los accepts de práctica.',
        },
      },
    ],`;

    const exReSq = new RegExp(`(id: '${idPat}'[\\s\\S]*?    example: '[^']*',)\\n`);
    const exReDq = new RegExp(`(id: "${idPat}"[\\s\\S]*?    example: "[^"]*",)\\n`);

    if (exReSq.test(src)) {
      src = src.replace(exReSq, `$1\n${refBlock}\n`);
      changed = true;
      injected += 1;
    } else if (exReDq.test(src)) {
      src = src.replace(exReDq, `$1\n${refBlock}\n`);
      changed = true;
      injected += 1;
    }
  }

  if (changed) fs.writeFileSync(path.join(dataDir, file), src);
}

console.log(`Injected reference on ${injected} lessons (this run).`);