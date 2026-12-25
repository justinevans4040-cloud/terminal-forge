/**
 * Bash vs teaching-shell parity cases. Each row runs in real bash in a temp dir
 * and in the teaching shell with an equivalent vfs tree.
 */
export const PARITY_HOME = '/home/justi';

export function parityFixture() {
  return {
    home: {
      justi: {
        f: { __file: true, content: 'alpha\nbeta\ngamma\n', mode: '644' },
        log: { __file: true, content: 'error: one\nok\nerror: two\n', mode: '644' },
        'log.txt': { __file: true, content: 'error: one\nok\nerror: two\n', mode: '644' },
        'error.log': { __file: true, content: 'err\n', mode: '644' },
        out: { __file: true, content: 'old\n', mode: '644' },
        a: { __file: true, content: 'src\n', mode: '644' },
        b: { __file: true, content: 'dst\n', mode: '644' },
        dir: { __dir: true, mode: '755', __meta: { mode: '755' } },
        'x.sh': { __file: true, content: '#!/bin/bash\necho hi\n', mode: '644' },
        notes: {
          __dir: true,
          'one.txt': { __file: true, content: '1\n', mode: '644' },
          'two.txt': { __file: true, content: '2\n', mode: '644' },
        },
      },
    },
  };
}

/** @type {{ id: string, cwd: string, line: string, expectExit?: number, expectStdout?: string, expectStderr?: string, skipBash?: boolean }[]} */
export const BASH_PARITY_CASES = [
  { id: 'pipe-wc', cwd: PARITY_HOME, line: 'ls notes/*.txt | wc -l', expectStdout: '2\n' },
  { id: 'grep-pipe-sort-uniq', cwd: PARITY_HOME, line: 'grep -i error log.txt | sort | uniq -c', expectStdoutIncludes: 'error' },
  { id: 'false-echo-exit', cwd: PARITY_HOME, line: 'false; echo $?', expectStdout: '1\n' },
  { id: 'append-redirect', cwd: PARITY_HOME, line: 'echo a >> out' },
  { id: 'merge-stdout', cwd: PARITY_HOME, line: 'echo one 2>&1' },
  { id: 'noredir-stdout', cwd: PARITY_HOME, line: 'echo hi>out.txt' },
  { id: 'wc-l-file', cwd: PARITY_HOME, line: 'wc -l log.txt', expectStdoutIncludes: '3' },
  { id: 'sort-file', cwd: PARITY_HOME, line: 'sort f', expectStdoutIncludes: 'alpha' },
  { id: 'head-n', cwd: PARITY_HOME, line: 'head -n 2 f', expectStdoutIncludes: 'alpha' },
  { id: 'tail-n', cwd: PARITY_HOME, line: 'tail -n 2 f', expectStdoutIncludes: 'beta' },
  { id: 'cat-stdin', cwd: PARITY_HOME, line: 'cat < f', expectStdoutIncludes: 'alpha' },
  { id: 'ls-l', cwd: PARITY_HOME, line: 'ls -l f', expectStdoutIncludes: 'f' },
  { id: 'chmod-symbolic', cwd: PARITY_HOME, line: 'chmod u+x f' },
  { id: 'chmod-dir', cwd: PARITY_HOME, line: 'chmod 755 dir' },
  { id: 'find-dot', cwd: PARITY_HOME, line: 'find .', expectStdoutIncludes: 'f' },
  { id: 'find-type-log', cwd: PARITY_HOME, line: "find . -type f -name '*.log'", expectStdoutIncludes: 'error.log' },
  { id: 'mv-overwrite', cwd: PARITY_HOME, line: 'mv a b' },
  { id: 'echo-var', cwd: PARITY_HOME, line: 'X=5; echo $X', expectStdout: '5\n' },
  { id: 'glob-star', cwd: PARITY_HOME, line: 'ls notes/*.txt', expectStdoutIncludes: 'one.txt' },
  { id: 'quote-glob', cwd: PARITY_HOME, line: "ls 'notes/*.txt'", expectStderrIncludes: 'notes/*.txt' },
];