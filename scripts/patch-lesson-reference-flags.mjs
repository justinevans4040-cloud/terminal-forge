/**
 * Replace banned reference.flags filler in track*.js using per-lesson synthesis.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAW_LESSONS } from '../src/data/curriculum.js';
import { BANNED_REFERENCE_PHRASES } from '../src/utils/pedagogy-shared.mjs';

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src/data');
const BANNED_IN_FILE =
  /See lesson breakdown|accepts de práctica|Common flags vary by platform|Las banderas cambian según la plataforma/i;

function isBanned(text) {
  if (!text) return true;
  return BANNED_REFERENCE_PHRASES.some((p) => text.includes(p)) || BANNED_IN_FILE.test(text);
}

function flagsFor(lesson, entry) {
  const parts = (lesson.breakdown || []).map((b) => b.part).filter(Boolean);
  if (parts.length) {
    return {
      en: `Pieces: ${parts.slice(0, 6).join(', ')}.`,
      es: `Piezas: ${parts.slice(0, 6).join(', ')}.`,
    };
  }
  const ex = (entry.example || lesson.example || '').trim();
  return {
    en: ex ? `Example: ${ex}` : 'See the lesson example line.',
    es: ex ? `Ejemplo: ${ex}` : 'Mira el ejemplo de la lección.',
  };
}

function patchLessonBlock(block, lesson) {
  let out = block;
  if (!BANNED_IN_FILE.test(out)) return out;
  for (const entry of lesson.reference || []) {
    if (!entry?.name) continue;
    const next = flagsFor(lesson, entry);
    const namePatterns = [
      `name: '${entry.name.replace(/'/g, "\\'")}'`,
      `name: "${entry.name.replace(/"/g, '\\"')}"`,
      `name: ${JSON.stringify(entry.name)}`,
    ];
    for (const np of namePatterns) {
      const ni = out.indexOf(np);
      if (ni < 0) continue;
      const sub = out.slice(ni, ni + 1200);
      if (!BANNED_IN_FILE.test(sub)) continue;
      const patched = sub.replace(
        /flags:\s*\{\s*en:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^,}]+),\s*es:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^}]+)\s*\}/,
        `flags: { en: ${JSON.stringify(next.en)}, es: ${JSON.stringify(next.es)} }`,
      );
      out = out.slice(0, ni) + patched + out.slice(ni + 1200);
    }
  }
  return out;
}

let filesTouched = 0;
for (const f of fs.readdirSync(dataDir)) {
  if (!/^track\d+\.js$/.test(f)) continue;
  const fp = path.join(dataDir, f);
  let s = fs.readFileSync(fp, 'utf8');
  if (!BANNED_IN_FILE.test(s)) continue;
  for (const lesson of RAW_LESSONS) {
    const marker = `id: '${lesson.id}'`;
    if (!s.includes(marker)) continue;
    const chunks = s.split(marker);
    const rebuilt = [chunks[0]];
    for (let i = 1; i < chunks.length; i++) {
      const end = chunks[i].search(/\n  },\n  \{/);
      const cut = end >= 0 ? end : chunks[i].length;
      const head = chunks[i].slice(0, cut);
      const tail = chunks[i].slice(cut);
      rebuilt.push(patchLessonBlock(head, lesson) + tail);
    }
    s = rebuilt.join(marker);
  }
  fs.writeFileSync(fp, s);
  filesTouched += 1;
}

console.log(`Patched reference flags in ${filesTouched} track files.`);