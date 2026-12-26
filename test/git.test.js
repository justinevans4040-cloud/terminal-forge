import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createShellSession, executeShellLine } from '../src/lab/teachingShell.js';
import { seedGitRepo } from '../src/lab/gitState.js';

function session(tree = {}) {
  return createShellSession({
    root: tree,
    cwd: '/home/justi/projects/app',
    home: '/home/justi',
  });
}

describe('gitState simulator', () => {
  it('reports git --version', () => {
    const s = session({ home: { justi: { projects: { app: {} } } } });
    const r = executeShellLine(s, 'git --version', 'en');
    assert.match(r.stdout, /git version/);
    assert.equal(r.exitCode, 0);
  });

  it('init and status on clean repo', () => {
    const s = session({
      home: {
        justi: {
          projects: {
            app: { 'README.md': { __file: true, content: '# hi\n', mtime: 'Aug 5 21:14' } },
          },
        },
      },
    });
    s.cwd = '/home/justi/projects/app';
    let r = executeShellLine(s, 'git init', 'en');
    assert.equal(r.exitCode, 0);
    r = executeShellLine(s, 'git add README.md', 'en');
    assert.equal(r.exitCode, 0);
    r = executeShellLine(s, 'git commit -m "first"', 'en');
    assert.match(r.stdout, /first/);
    r = executeShellLine(s, 'git status', 'en');
    assert.match(r.stdout, /working tree clean/);
  });

  it('respects .gitignore on add', () => {
    const s = session({
      home: {
        justi: {
          projects: {
            app: {
              '.gitignore': { __file: true, content: '*.log\n', mtime: 'Aug 5 21:14' },
              'keep.txt': { __file: true, content: 'ok\n', mtime: 'Aug 5 21:14' },
              'noise.log': { __file: true, content: 'nope\n', mtime: 'Aug 5 21:14' },
            },
          },
        },
      },
    });
    s.cwd = '/home/justi/projects/app';
    seedGitRepo(s, s.cwd, {
      commits: [{ id: 'a000001', message: 'init', tree: { 'keep.txt': 'ok\n', '.gitignore': '*.log\n' } }],
      tree: { 'keep.txt': 'ok\n', '.gitignore': '*.log\n', 'noise.log': 'nope\n' },
    });
    const st = executeShellLine(s, 'git status', 'en');
    assert.match(st.stdout, /working tree clean/);
  });

  it('merge scaffolds conflict state', () => {
    const s = session({
      home: {
        justi: {
          projects: {
            app: { 'config.txt': { __file: true, content: 'port=3000\n', mtime: 'Aug 5 21:14' } },
          },
        },
      },
    });
    const root = '/home/justi/projects/app';
    s.cwd = root;
    seedGitRepo(s, root, {
      branch: 'main',
      commits: [
        { id: 'm1', message: 'base', tree: { 'config.txt': 'port=3000\n' } },
        { id: 'm2', message: 'feature', parent: 'm1', tree: { 'config.txt': 'port=4000\n' } },
      ],
      branches: { main: 'm1', feature: 'm2' },
      tree: { 'config.txt': 'port=3000\n' },
    });
    const r = executeShellLine(s, 'git merge feature', 'en');
    assert.equal(r.exitCode, 1);
    assert.match(r.stderr, /merge failed/i);
    assert.ok(s.git.repos[root].mergeState);
  });
});