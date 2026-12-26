/**
 * Content lint: bilingual fields, checks, reference hygiene.
 */
import { LESSONS } from '../src/data/curriculum.js';
import { validateLessonLabIds } from '../src/data/lessonLabs.js';
import { ASSESSMENT_BANKS } from '../src/data/assessmentBanks.js';
import { PLACEMENT_QUESTIONS } from '../src/data/placement.js';
import { BANDIT_LADDER } from '../src/data/banditLadder.js';
import { BANNED_HINT_PHRASES, BANNED_REFERENCE_PHRASES } from '../src/utils/pedagogy-shared.mjs';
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
      if (/formats the disk|ordering pizza|buying ram|only install games|recycle bin|sends email|formats usb/i.test(c.en)) {
        fail(`${id}: joke distractor: ${c.en}`);
      }
      const looksLikeCmd =
        /^[a-z0-9$.|&> \\/_%-]{3,}/i.test(c.en) ||
        /^["'`].*["'`]/i.test(c.en) ||
        /^[A-Z]:\\/.test(c.en) ||
        /^Get-[A-Za-z]/i.test(c.en);
      if (!looksLikeCmd && c.en.length > 12 && !/^(yes|no|true|false)$/i.test(c.en)) {
        fail(`${id}: distractor should look like a real command or flag: ${c.en}`);
      }
    }
    if (!check.explain?.en?.trim() || !check.explain?.es?.trim()) {
      fail(`${id}: check.explain missing en/es`);
    }
  }
  const taught = (lesson.example || lesson.practice?.accept?.[0]?.cmd || '').trim().toLowerCase();
  const hintLevels = lesson.practice?.hintLevels;
  if (!hintLevels || hintLevels.length !== 3) {
    fail(`${id}: practice.hintLevels must have exactly 3 entries`);
  } else {
    for (const [i, h] of hintLevels.entries()) {
      if (!h?.en?.trim() || !h?.es?.trim()) fail(`${id}: hintLevels[${i}] missing en/es`);
      const he = (h.en || '').trim().toLowerCase();
      if (i < 2 && taught && (he === taught || he.includes(taught)) && taught.length > 4) {
        fail(`${id}: hint level ${i + 1} must not contain full answer`);
      }
      for (const banned of BANNED_HINT_PHRASES) {
        if ((h.en || '').includes(banned) || (h.es || '').includes(banned)) {
          fail(`${id}: hintLevels[${i}] contains banned boilerplate`);
        }
      }
    }
  }
  const diagnostic = lesson.practice?.diagnostic;
  if (!Array.isArray(diagnostic) || diagnostic.length < 1) {
    fail(`${id}: practice.diagnostic must be a non-empty array`);
  } else {
    for (const [i, row] of diagnostic.entries()) {
      if (typeof row?.wrongPattern !== 'string' || !row.wrongPattern.trim()) {
        fail(`${id}: diagnostic[${i}].wrongPattern must be a non-empty string`);
      }
      try {
        // eslint-disable-next-line no-new
        new RegExp(row.wrongPattern);
      } catch (e) {
        fail(`${id}: diagnostic[${i}].wrongPattern invalid: ${e.message}`);
      }
      if (!row.feedback?.en?.trim() || !row.feedback?.es?.trim()) {
        fail(`${id}: diagnostic[${i}].feedback missing en/es`);
      }
    }
  }
  for (const ref of lesson.reference || []) {
    const flags = `${ref.flags?.en || ''} ${ref.flags?.es || ''}`;
    for (const ban of BANNED_REFERENCE_PHRASES) {
      if (flags.includes(ban)) fail(`${id}: reference ${ref.name} flags filler`);
    }
    if (/See lesson breakdown|accepts de práctica|Common flags vary by platform/i.test(flags)) {
      fail(`${id}: reference ${ref.name} flags filler`);
    }
  }
}

const badLabs = validateLessonLabIds();
if (badLabs.length) fail(`Unknown lesson lab ids: ${badLabs.join(', ')}`);

for (const [trackKey, rows] of Object.entries(ASSESSMENT_BANKS)) {
  for (const q of rows) {
    const id = q.id || trackKey;
    if (!q.question?.en?.trim() || !q.question?.es?.trim()) fail(`${id}: bank question missing en/es`);
    if (!q.choices?.length || q.choices.length < 3) fail(`${id}: bank need >=3 choices`);
    if (typeof q.answer !== 'number' || q.answer === 0) fail(`${id}: bank answer must be > 0 index`);
    for (const c of q.choices) {
      if (!c.en?.trim() || !c.es?.trim()) fail(`${id}: bank choice missing en/es`);
    }
  }
}

for (const q of PLACEMENT_QUESTIONS) {
  if (!q.question?.en || !q.question?.es) fail(`${q.id}: placement missing en/es`);
  if (q.answer === 0) fail(`${q.id}: placement answer is 0`);
}

if (BANDIT_LADDER.length < 25) fail(`Bandit ladder must have at least 25 levels (has ${BANDIT_LADDER.length})`);

if (failed) process.exit(1);
console.log(`Content lint OK (${LESSONS.length} lessons).`);