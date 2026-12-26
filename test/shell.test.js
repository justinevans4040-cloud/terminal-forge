import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createShellSession, executeShellLine } from '../src/lab/teachingShell.js';

function session(tree = {}) {
  return createShellSession({
    root: tree,
    cwd: '/home/justi',
    home: '/home/justi',
  });
}

describe('teachingShell', () => {
  it('runs echo and pwd', () => {
    const s = session({ home: { justi: { projects: {} } } });
    let r = executeShellLine(s, 'echo hello', 'en');
    assert.equal(r.exitCode, 0);
    assert.match(r.stdout, /hello/);
    r = executeShellLine(s, 'pwd', 'en');
    assert.match(r.stdout, /\/home\/justi/);
  });

  it('supports pipes', () => {
    const s = session({
      home: {
        justi: {
          projects: {
            a: { __file: true, content: 'b\na\n', mtime: 'Aug 5 21:14' },
          },
        },
      },
    });
    s.cwd = '/home/justi/projects';
    const r = executeShellLine(s, 'echo "b\na" | sort', 'en');
    assert.equal(r.exitCode, 0);
    assert.match(r.stdout, /a/);
  });

  it('redirects stdout to file', () => {
    const s = session({ home: { justi: {} } });
    const r = executeShellLine(s, 'echo done > out.txt', 'en');
    assert.equal(r.exitCode, 0);
    const cat = executeShellLine(s, 'cat out.txt', 'en');
    assert.match(cat.stdout, /done/);
  });

  it('expands globs for ls', () => {
    const s = session({
      home: {
        justi: {
          projects: {
            'a.txt': { __file: true, content: '', mtime: 'Aug 5 21:14' },
            'b.txt': { __file: true, content: '', mtime: 'Aug 5 21:14' },
          },
        },
      },
    });
    s.cwd = '/home/justi/projects';
    const r = executeShellLine(s, 'ls *.txt', 'en');
    assert.equal(r.exitCode, 0);
    assert.match(r.stdout, /a\.txt/);
    assert.match(r.stdout, /b\.txt/);
  });

  it('respects quoting in echo', () => {
    const s = session({ home: { justi: {} } });
    const r = executeShellLine(s, `echo 'spaced words'`, 'en');
    assert.match(r.stdout, /spaced words/);
  });

  it('sets exit code on missing command', () => {
    const s = session({ home: { justi: {} } });
    const r = executeShellLine(s, 'nope-cmd', 'en');
    assert.notEqual(r.exitCode, 0);
  });

  it('export sets environment', () => {
    const s = session({ home: { justi: {} } });
    executeShellLine(s, 'export FOO=bar', 'en');
    const r = executeShellLine(s, 'echo $FOO', 'en');
    assert.match(r.stdout, /bar/);
  });

  it('find -name is case sensitive by default', () => {
    const s = session({
      home: {
        justi: {
          File: { __file: true, content: 'x', mtime: 'Aug 5 21:14' },
        },
      },
    });
    const miss = executeShellLine(s, 'find /home/justi -name file', 'en');
    assert.equal(miss.stdout.trim(), '');
    const hit = executeShellLine(s, 'find /home/justi -iname file', 'en');
    assert.match(hit.stdout, /File/);
  });
});