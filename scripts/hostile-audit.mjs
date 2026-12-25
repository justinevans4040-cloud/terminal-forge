/**
 * Hostile content/structure audit — exit 1 on any finding.
 */
import { LESSONS, TRACKS } from '../src/data/curriculum.js';
import { BANDIT_LADDER } from '../src/data/banditLadder.js';
import { ALL_MISSIONS } from '../src/data/missions/index.js';
import { getLessonLab, lessonUsesShell } from '../src/data/lessonLabs.js';
import { createLessonLabSession, runLessonLabCommand } from '../src/lab/shell.js';
import { gradeLessonPractice } from '../src/utils/lessonLabGrade.js';
import { primaryTaughtCommand } from '../src/utils/taughtCommand.js';
import { matchCommand } from '../src/utils/commands.js';

const findings = [];

function finding(msg) {
  findings.push(msg);
}

const PLACEHOLDER_RE =
  /Representative command|Lorem ipsum|TODO:\s*fix|FIXME|coming soon|accepts de práctica|Common flags vary by platform/i;

for (const lesson of LESSONS) {
  const taught = (() => {
    try {
      return primaryTaughtCommand(lesson);
    } catch {
      return null;
    }
  })();
  if (!taught) finding(`lesson ${lesson.id}: no taught command`);

  const blob = JSON.stringify(lesson);
  if (PLACEHOLDER_RE.test(blob)) finding(`lesson ${lesson.id}: placeholder/banned phrase in lesson JSON`);

  const hints = lesson.practice?.hintLevels || [];
  const taughtLo = (taught || '').trim().toLowerCase();
  for (let i = 0; i < Math.min(2, hints.length); i += 1) {
    const he = (hints[i]?.en || '').trim().toLowerCase();
    if (taughtLo && taughtLo.length > 4 && (he === taughtLo || he.includes(taughtLo))) {
      finding(`lesson ${lesson.id}: hint level ${i + 1} leaks taught command`);
    }
  }

  if (taught) {
    const lab = getLessonLab(lesson.id);
    const mode = lab?.mode || lesson.practice?.mode || 'string';
    for (const lang of ['en', 'es']) {
      if (mode === 'shell' && lab) {
        const session = createLessonLabSession({
          fs: lab.fs,
          cwd: lab.cwd,
          home: lab.home || '/home/justi',
          env: lab.env,
          gitSeed: lab.gitSeed,
        });
        const shellResult = runLessonLabCommand(session, taught, lang);
        const graded = gradeLessonPractice(session, taught, shellResult, lesson, lab, lang);
        if (!graded.ok) finding(`${lesson.id} ${lang}: taught command failed shell grade — ${graded.note}`);
      } else {
        const m = matchCommand(taught, lesson.practice.accept, lang, { lesson });
        if (!m.ok) finding(`${lesson.id} ${lang}: taught command failed string match`);
      }
    }
  }
}

if (BANDIT_LADDER.length !== 25) finding(`Bandit ladder count ${BANDIT_LADDER.length}, expected 25`);
if (ALL_MISSIONS.length < 9) finding(`Missions count ${ALL_MISSIONS.length}, expected >= 9`);
if (TRACKS.length !== 27) finding(`Track count ${TRACKS.length}, expected 27`);
if (LESSONS.length !== 168) finding(`Lesson count ${LESSONS.length}, expected 168`);

const shellCount = LESSONS.filter((l) => lessonUsesShell(l.id)).length;

console.log('--- hostile audit counts ---');
console.log(JSON.stringify({ tracks: TRACKS.length, lessons: LESSONS.length, bandit: BANDIT_LADDER.length, missions: ALL_MISSIONS.length, shellLessons: shellCount }, null, 2));

if (findings.length) {
  console.error(`--- ${findings.length} finding(s) ---`);
  for (const f of findings) console.error(f);
  process.exit(1);
}
console.log('hostile audit: zero findings');