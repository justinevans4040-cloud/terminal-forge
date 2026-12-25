/**
 * Content lint: bilingual fields, checks, reference hygiene.
 */
import { LESSONS } from '../src/data/curriculum.js';
import { validateLessonLabIds } from '../src/data/lessonLabs.js';
let failed = false;

function fail(msg) {
  console.error(msg);
  failed = true;
}

for (const lesson of LESSONS) {
  const id = lesson.id;
  for (const field of ['title', 'subtitle', 'what', 'why', 'where']) {
    const v = lesson[field];
    if (!v?.en?.trim() || !v?.es?.trim()) fail(`${id}: missing ${field} en/es`);
  }
  if (!lesson.practice?.prompt?.en || !lesson.practice?.prompt?.es) {
    fail(`${id}: practice.prompt missing en/es`);
  }
  const check = lesson.check;
  if (!check?.choices?.length || check.choices.length < 3) {
    fail(`${id}: need >=3 check choices`);
  } else {
    for (const c of check.choices) {
      if (!c.en?.trim() || !c.es?.trim()) fail(`${id}: check choice missing en/es`);
    }
    if (typeof check.answer !== 'number') fail(`${id}: check.answer missing`);
    if (check.answer === 0) {
      fail(
        `${id}: check.answer is 0 — point answer at the correct choice index (shuffle does not fix lazy source ordering)`,
      );
    }
    for (const c of check.choices) {
      if (/formats the disk|ordering pizza|buying ram/i.test(c.en)) {
        fail(`${id}: absurd distractor still present: ${c.en}`);
      }
    }
  }
}

const badLabs = validateLessonLabIds();
if (badLabs.length) fail(`Unknown lesson lab ids: ${badLabs.join(', ')}`);

if (failed) process.exit(1);
console.log(`Content lint OK (${LESSONS.length} lessons).`);