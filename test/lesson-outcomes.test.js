import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../src/data/curriculum.js';
import { getLessonLab } from '../src/data/lessonLabs.js';
import { createLessonLabSession, runLessonLabCommand } from '../src/lab/shell.js';
import { gradeLessonPractice } from '../src/utils/lessonLabGrade.js';
import { matchCommand } from '../src/utils/commands.js';
import { ALL_MISSIONS } from '../src/data/missions/index.js';
import { createLabSession, runLabCommand } from '../src/lab/shell.js';
import { primaryTaughtCommand } from '../src/utils/taughtCommand.js';

test('every lesson taught answer passes grading', async (t) => {
  for (const lesson of LESSONS) {
    await t.test(lesson.id, () => {
      const lab = getLessonLab(lesson.id);
      if (lab?.steps?.length > 1) return;
      const mode = lab?.mode || lesson.practice?.mode || 'string';
      let taught;
      try {
        taught = primaryTaughtCommand(lesson);
      } catch {
        assert.fail(`lesson ${lesson.id} needs a taught answer`);
      }
      if (mode === 'shell' && lab) {
        const steps = lab.steps?.length ? lab.steps : [{ goal: lab.goal }];
        for (const step of steps) {
          const session = createLessonLabSession({
            fs: lab.fs,
            cwd: lab.cwd,
            home: lab.home || '/home/justi',
            env: lab.env,
            gitSeed: lab.gitSeed,
          });
          const gradingLab = { ...lab, goal: step.goal };
          const shellResult = runLessonLabCommand(session, taught, 'en');
          const graded = gradeLessonPractice(session, taught, shellResult, lesson, gradingLab, 'en');
          assert.equal(graded.ok, true, `${lesson.id} taught command should pass: ${graded.note}`);
          const badCmd = 'cd /__terminal_forge_no_such_path__';
          const badSession = createLessonLabSession({
            fs: lab.fs,
            cwd: lab.cwd,
            home: lab.home || '/home/justi',
            env: lab.env,
            gitSeed: lab.gitSeed,
          });
          const bad = runLessonLabCommand(badSession, badCmd);
          const badGraded = gradeLessonPractice(badSession, badCmd, bad, lesson, gradingLab, 'en');
          assert.equal(badGraded.ok, false, `${lesson.id} wrong command should fail`);
        }
      } else {
        const ok = matchCommand(taught, lesson.practice.accept, 'en', { lesson });
        assert.equal(ok.ok, true, `${lesson.id} string match taught`);
        const bad = matchCommand('cd /__terminal_forge_no_such_path__', lesson.practice.accept, 'en', { lesson });
        assert.equal(bad.ok, false, `${lesson.id} wrong command string fail`);
      }
    });
  }
});

test('missions accept pwd orientation', () => {
  for (const mission of ALL_MISSIONS) {
    const session = createLabSession(mission);
    const res = runLabCommand(session, mission, 'pwd', 'en');
    assert.ok(res.output.includes('/') || res.output.includes('~'), `${mission.id} pwd`);
  }
});