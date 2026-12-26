import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { createShellSession, executeShellLine } from '../src/lab/teachingShell.js';
import { cloneTree } from '../src/lab/fsTree.js';
import { BASH_PARITY_CASES, PARITY_HOME, parityFixture } from './bash-parity-cases.mjs';

async function materializeFixture(rootDir) {
  const home = path.join(rootDir, 'home', 'justi');
  await mkdir(path.join(home, 'notes'), { recursive: true });
  await writeFile(path.join(home, 'f'), 'alpha\nbeta\ngamma\n');
  await writeFile(path.join(home, 'log.txt'), 'error: one\nok\nerror: two\n');
  await writeFile(path.join(home, 'error.log'), 'err\n');
  await writeFile(path.join(home, 'out'), 'old\n');
  await writeFile(path.join(home, 'a'), 'src\n');
  await writeFile(path.join(home, 'b'), 'dst\n');
  await mkdir(path.join(home, 'dir'), { recursive: true });
  await writeFile(path.join(home, 'notes', 'one.txt'), '1\n');
  await writeFile(path.join(home, 'notes', 'two.txt'), '2\n');
  return home;
}

function runBash(cwd, line, bashHome) {
  const res = spawnSync('bash', ['-lc', line], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, HOME: bashHome, PATH: '/usr/bin:/bin' },
  });
  return {
    stdout: res.stdout || '',
    stderr: res.stderr || '',
    exitCode: res.status ?? 1,
  };
}

function runSim(line, cwd = PARITY_HOME) {
  const root = cloneTree(parityFixture());
  const session = createShellSession({ root, cwd, home: PARITY_HOME });
  return executeShellLine(session, line, 'en');
}

test('bash parity suite', async (t) => {
  const tmp = await mkdtemp(path.join(tmpdir(), 'tf-parity-'));
  const home = await materializeFixture(tmp);
  try {
    for (const c of BASH_PARITY_CASES) {
      await t.test(c.id, async () => {
        const relCwd = c.cwd?.startsWith(PARITY_HOME) ? c.cwd.replace(PARITY_HOME, home) : home;
        const bash = c.skipBash ? null : runBash(relCwd, c.line, home);
        const sim = runSim(c.line, c.cwd || PARITY_HOME);
        if (c.expectExit !== undefined) {
          if (bash) assert.equal(bash.exitCode, c.expectExit, `bash exit for ${c.id}`);
          assert.equal(sim.exitCode, c.expectExit, `sim exit for ${c.id}`);
        }
        if (c.expectStdout !== undefined) {
          assert.equal(sim.stdout, c.expectStdout, `sim stdout ${c.id}`);
        }
        if (c.expectStdoutEmpty) {
          if (bash) assert.equal(bash.stdout, '', `bash stdout empty for ${c.id}`);
          assert.equal(sim.stdout, '', `sim stdout empty for ${c.id}`);
        }
        if (c.expectStdoutIncludes) {
          if (bash) {
            assert.ok(
              bash.stdout.includes(c.expectStdoutIncludes) || bash.stderr.includes(c.expectStdoutIncludes),
              `bash output includes ${c.expectStdoutIncludes}`,
            );
          }
          assert.ok(sim.stdout.includes(c.expectStdoutIncludes), `sim stdout includes for ${c.id}`);
        }
        if (c.expectStderrIncludes) {
          if (bash) {
            assert.ok(
              bash.stderr.includes(c.expectStderrIncludes) || bash.stdout.includes(c.expectStderrIncludes),
              `bash output includes ${c.expectStderrIncludes}`,
            );
          }
          assert.ok(
            sim.stderr.includes(c.expectStderrIncludes) || sim.stdout.includes(c.expectStderrIncludes),
            `sim stderr includes for ${c.id}`,
          );
        }
        if (
          bash &&
          bash.exitCode === sim.exitCode &&
          c.expectStdout === undefined &&
          !c.expectStdoutIncludes &&
          !c.expectStderrIncludes
        ) {
          assert.equal(sim.exitCode, bash.exitCode, `exit code match ${c.id}`);
        }
      });
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});