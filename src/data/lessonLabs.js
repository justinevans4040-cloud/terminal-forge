/**
 * Per-lesson simulator sandboxes. Practice runs teachingShell when mode is shell.
 */
import { getLesson } from './curriculum.js';
import { CAPSTONE_LABS } from './capstoneLabs.js';

const HOME = '/home/justi';
const DEMO = `${HOME}/projects/demo`;
const APP = `${HOME}/projects/app`;
const SECURE = `${HOME}/projects/secure`;
const MERGE = `${HOME}/projects/mergeplay`;

function gitFs(extra = {}) {
  return tree({
    projects: {
      demo: {
        'README.md': { __file: true, content: '# Demo\n', mtime: 'Aug 5 21:14' },
      },
      app: {
        'README.md': { __file: true, content: '# App\n', mtime: 'Aug 5 21:14' },
        'notes.txt': { __file: true, content: 'wip edit\n', mtime: 'Aug 6 09:00' },
      },
      secure: {
        '.gitignore': { __file: true, content: '*.log\n.env\n', mtime: 'Aug 5 21:14' },
        'index.js': { __file: true, content: "console.log('ok')\n", mtime: 'Aug 5 21:14' },
        'secrets.log': { __file: true, content: 'noise\n', mtime: 'Aug 6 09:00' },
      },
      mergeplay: {
        'config.txt': { __file: true, content: 'port=3000\n', mtime: 'Aug 5 21:14' },
      },
      ...(extra.projects || {}),
    },
  });
}

function tree(extra = {}) {
  return {
    home: {
      justi: {
        projects: {
          notes: { __file: true, content: 'draft\n', mtime: 'Aug 5 21:14' },
          'app.log': { __file: true, content: 'error: disk\nerror: auth\nok line\n', mtime: 'Aug 6 09:00' },
          'notes.txt': { __file: true, content: 'alpha\nbeta\n', mtime: 'Aug 5 21:14' },
          trash: { __file: true, content: 'delete me\n', mtime: 'Aug 5 21:14' },
          ...(extra.projects || {}),
        },
        Documents: {
          'My Notes': { __file: true, content: 'hello world\n', mtime: 'Aug 4 12:00' },
        },
        backup: { old: { __file: true, content: 'old data\n', mtime: 'Aug 1 08:00' } },
        ...(extra.justi || {}),
      },
    },
  };
}

/** @type {Record<string, { fs: object, cwd?: string, home?: string, goal?: object, mode?: 'shell'|'string' }>} */
export const LESSON_LAB_BY_ID = {
  't1-what-terminal': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'ready', exitCode: 0 } },
  't1-prompt': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['pwd', 'whoami'] } },
  't1-pwd': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { stdoutIncludes: '/projects', exitCode: 0 } },
  't1-help': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'Teaching shell', exitCode: 0 } },
  't1-clear': { fs: tree(), cwd: HOME, mode: 'shell', goal: { clearScreen: true, exitCode: 0 } },
  't1-history': { fs: tree(), cwd: HOME, mode: 'string' },
  't1-stop': { fs: tree(), cwd: HOME, mode: 'string' },
  't1-exit': { fs: tree(), cwd: HOME, mode: 'string' },
  't2-ls': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['ls', 'dir'] } },
  't2-cd': { fs: tree(), cwd: HOME, mode: 'shell', goal: { cwdEndsWith: '/projects' } },
  't2-cd-up': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { cwdEquals: HOME } },
  't2-home': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { cwdEquals: HOME } },
  't2-absolute': { fs: tree(), cwd: HOME, mode: 'shell', goal: { cwdEndsWith: '/projects' } },
  't2-spaces': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'My' } },
  't3-mkdir': { fs: tree(), cwd: HOME, mode: 'shell', goal: { pathExists: `${HOME}/projects/workspace` } },
  't3-touch': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { pathExists: `${HOME}/projects/newfile.txt` } },
  't3-cp': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { pathExists: `${HOME}/projects/notes-copy.txt` } },
  't3-mv': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { pathExists: `${HOME}/projects/renamed-notes.txt` } },
  't3-rm-safe': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { pathMissing: `${HOME}/projects/trash` } },
  't3-confirm-ls': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['ls'] } },
  't4-find-name': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'app.log', exitCode: 0 } },
  't4-grep': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'error', exitCode: 0 } },
  't4-pipe': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { exitCode: 0, commandIncludes: '|' } },
  't4-head-tail': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'ok', exitCode: 0 } },
  't4-sort-uniq': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0 } },
  't4-wc': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['wc'] } },
  't19-stdout-redirect': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { pathExists: `${HOME}/projects/notes.txt`, exitCode: 0 },
  },
  't19-stdin-redirect': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'alpha', exitCode: 0, commandIncludes: '<' },
  },
  't19-stderr-redirect': {
    fs: tree(),
    cwd: HOME,
    mode: 'shell',
    goal: { pathExists: `${HOME}/err.txt`, exitCode: 0 },
  },
  't19-dev-null': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: '/dev/null' } },
  't19-pipe-chains': {
    fs: tree(),
    cwd: HOME,
    mode: 'shell',
    goal: { stdoutIncludes: 'a', exitCode: 0, commandIncludes: '|' },
  },
  't19-logic-xargs': {
    fs: tree(),
    cwd: HOME,
    mode: 'shell',
    goal: { stdoutIncludes: 'recovered', exitCode: 0, commandIncludes: '||' },
  },
  't20-grep-flags': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'error', exitCode: 0 } },
  't20-grep-regex': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'error', exitCode: 0 },
  },
  't20-log-pipeline': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: '2', exitCode: 0, commandIncludes: '|' },
  },
  't21-env': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'stage', exitCode: 0 } },
  't21-path': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: '/usr', exitCode: 0 } },
  't10-what-git': {
    fs: gitFs(),
    cwd: HOME,
    mode: 'shell',
    goal: { stdoutIncludes: 'git version', exitCode: 0 },
  },
  't10-init-status': {
    fs: gitFs(),
    cwd: DEMO,
    mode: 'shell',
    gitSeed: {
      repoRoot: DEMO,
      commits: [{ id: 'c100001', message: 'init', tree: { 'README.md': '# Demo\n' } }],
      tree: { 'README.md': '# Demo\n' },
    },
    goal: { stdoutIncludes: 'working tree clean', exitCode: 0, commandIncludes: 'status' },
  },
  't10-add-commit': {
    fs: gitFs(),
    cwd: APP,
    mode: 'shell',
    gitSeed: {
      repoRoot: APP,
      commits: [{ id: 'c200001', message: 'init', tree: { 'README.md': '# App\n', 'notes.txt': 'saved\n' } }],
      tree: { 'README.md': '# App\n', 'notes.txt': 'wip edit\n' },
      index: { 'notes.txt': 'wip edit\n' },
    },
    goal: { stdoutIncludes: 'file changed', exitCode: 0, commandIncludes: 'commit' },
  },
  't10-branch': {
    fs: gitFs(),
    cwd: DEMO,
    mode: 'shell',
    gitSeed: {
      repoRoot: DEMO,
      commits: [{ id: 'c100002', message: 'init', tree: { 'README.md': '# Demo\n' } }],
      tree: { 'README.md': '# Demo\n' },
    },
    goal: { stdoutIncludes: 'feature/login', exitCode: 0, commandIncludes: 'switch' },
  },
  't10-remote': {
    fs: gitFs(),
    cwd: DEMO,
    mode: 'shell',
    gitSeed: {
      repoRoot: DEMO,
      commits: [{ id: 'c100003', message: 'init', tree: { 'README.md': '# Demo\n' } }],
      remotes: { origin: 'https://github.com/you/project.git' },
      tree: { 'README.md': '# Demo\n' },
    },
    goal: { stdoutIncludes: 'github.com', exitCode: 0, commandIncludes: 'remote' },
  },
  't10-clone': {
    fs: gitFs(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'Cloning', exitCode: 0, commandIncludes: 'clone' },
  },
  't10-log-diff': {
    fs: gitFs(),
    cwd: APP,
    mode: 'shell',
    gitSeed: {
      repoRoot: APP,
      commits: [
        { id: 'c200010', message: 'Initial commit', tree: { 'README.md': '# App\n' } },
        { id: 'c200011', message: 'Add notes', parent: 'c200010', tree: { 'README.md': '# App\n', 'notes.txt': 'saved\n' } },
      ],
      tree: { 'README.md': '# App\n', 'notes.txt': 'saved\n' },
    },
    goal: { stdoutIncludes: 'Add notes', exitCode: 0, commandIncludes: 'log' },
  },
  't10-restore-revert': {
    fs: gitFs(),
    cwd: APP,
    mode: 'shell',
    gitSeed: {
      repoRoot: APP,
      commits: [{ id: 'c200020', message: 'save', tree: { 'README.md': '# App\n', 'notes.txt': 'saved\n' } }],
      tree: { 'README.md': '# App\n', 'notes.txt': 'wip edit\n' },
    },
    goal: { exitCode: 0, commandIncludes: 'restore' },
  },
  't10-gitignore': {
    fs: gitFs(),
    cwd: SECURE,
    mode: 'shell',
    gitSeed: {
      repoRoot: SECURE,
      commits: [{ id: 'c300001', message: 'init', tree: { 'index.js': "console.log('ok')\n", '.gitignore': '*.log\n.env\n' } }],
      tree: { 'index.js': "console.log('ok')\n", '.gitignore': '*.log\n.env\n', 'secrets.log': 'noise\n' },
    },
    goal: { stdoutIncludes: 'working tree clean', exitCode: 0, commandIncludes: 'status' },
  },
  't10-merge-conflict': {
    fs: gitFs(),
    cwd: MERGE,
    mode: 'shell',
    gitSeed: {
      repoRoot: MERGE,
      branch: 'main',
      commits: [
        { id: 'm000001', message: 'base', tree: { 'config.txt': 'port=3000\n' } },
        { id: 'm000002', message: 'feature port', parent: 'm000001', tree: { 'config.txt': 'port=4000\n' } },
      ],
      branches: { main: 'm000001', feature: 'm000002' },
      tree: { 'config.txt': 'port=3000\n' },
    },
    goal: { exitCode: 1, commandIncludes: 'merge' },
  },
  't10-pull-sync': {
    fs: gitFs(),
    cwd: DEMO,
    mode: 'shell',
    gitSeed: {
      repoRoot: DEMO,
      commits: [{ id: 'c100004', message: 'init', tree: { 'README.md': '# Demo\n' } }],
      remotes: { origin: 'https://github.com/you/project.git' },
      tree: { 'README.md': '# Demo\n' },
    },
    goal: { stdoutIncludes: 'up to date', exitCode: 0, commandIncludes: 'pull' },
  },
};

export function getLessonLab(lessonId) {
  const base = LESSON_LAB_BY_ID[lessonId] || null;
  const cap = CAPSTONE_LABS[lessonId];
  if (!cap) return base;
  const merged = {
    ...(base || {}),
    fs: cap.fs,
    cwd: cap.cwd || base?.cwd,
    home: cap.home || base?.home || HOME,
    mode: 'shell',
    steps: cap.steps,
    goal: cap.steps?.[0]?.goal || base?.goal,
  };
  return merged;
}

export function lessonUsesShell(lessonId) {
  return getLessonLab(lessonId)?.mode === 'shell';
}

export function countShellLessons() {
  return Object.values(LESSON_LAB_BY_ID).filter((l) => l.mode === 'shell').length;
}

export function validateLessonLabIds() {
  return Object.keys(LESSON_LAB_BY_ID).filter((id) => !getLesson(id));
}