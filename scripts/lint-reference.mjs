/**
 * Validates lesson.reference[] and COMMAND_EXTRAS entry shape.
 */
import { LESSONS } from '../src/data/curriculum.js';
import { COMMAND_EXTRAS } from '../src/data/commandExtras.js';
import { BANNED_REFERENCE_PHRASES } from '../src/utils/pedagogy-shared.mjs';

let failed = false;

function fail(msg) {
  console.error(msg);
  failed = true;
}

function checkBi(obj, ctx, field) {
  const v = obj?.[field];
  if (!v?.en?.trim() || !v?.es?.trim()) fail(`${ctx}: missing ${field}.en/es`);
}

function checkRefEntry(entry, ctx) {
  if (!entry || typeof entry !== 'object') {
    fail(`${ctx}: reference entry must be an object`);
    return;
  }
  if (!entry.name?.trim()) fail(`${ctx}: reference.name required`);
  if (!entry.example?.trim()) fail(`${ctx}: reference.example required`);
  checkBi(entry, ctx, 'purpose');
  if (entry.syntax) checkBi(entry, ctx, 'syntax');
  if (entry.flags) checkBi(entry, ctx, 'flags');
}

for (const lesson of LESSONS) {
  if (!lesson) continue;
  if (!lesson.reference?.length) continue;
  lesson.reference.forEach((entry, i) => checkRefEntry(entry, `${lesson.id}.reference[${i}]`));
}

function checkBannedReferenceText(text, ctx, field) {
  if (!text) return;
  for (const banned of BANNED_REFERENCE_PHRASES) {
    if (text.includes(banned)) fail(`${ctx}: ${field} contains banned text: ${banned}`);
  }
}

for (const [name, extra] of Object.entries(COMMAND_EXTRAS)) {
  const ctx = `COMMAND_EXTRAS.${name}`;
  if (!extra?.example?.trim()) fail(`${ctx}: example required`);
  if (typeof extra.track !== 'number') fail(`${ctx}: track number required`);
  checkBi(extra, ctx, 'purpose');
  checkBi(extra, ctx, 'syntax');
  checkBi(extra, ctx, 'flags');
  checkBannedReferenceText(extra.purpose?.en, ctx, 'purpose.en');
  checkBannedReferenceText(extra.purpose?.es, ctx, 'purpose.es');
  checkBannedReferenceText(extra.flags?.en, ctx, 'flags.en');
  checkBannedReferenceText(extra.flags?.es, ctx, 'flags.es');
}

const withRef = LESSONS.filter((l) => l?.reference?.length).length;
if (withRef < 80) fail(`Expected >=80 lessons with reference[] (have ${withRef})`);
if (Object.keys(COMMAND_EXTRAS).length < 60) {
  fail(`Expected >=60 COMMAND_EXTRAS keys (have ${Object.keys(COMMAND_EXTRAS).length})`);
}

if (failed) process.exit(1);
console.log(
  `Reference lint OK (${withRef} lessons with reference[], ${Object.keys(COMMAND_EXTRAS).length} extras).`,
);