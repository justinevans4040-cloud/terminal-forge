/**
 * Per-lesson simulator sandboxes. Practice runs teachingShell when mode is shell.
 */
import { getLesson } from './curriculum.js';
import { CAPSTONE_LABS } from './capstoneLabs.js';
import { inferLessonLab } from '../utils/inferLessonLab.js';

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

const PROJECTS_DIR = {
  __dir: true,
  __meta: { mode: '755' },
  notes: { __file: true, content: 'draft\n', mtime: 'Aug 5 21:14' },
  'app.log': { __file: true, content: 'error: disk\nerror: auth\nok line\n', mtime: 'Aug 6 09:00' },
  'notes.txt': { __file: true, content: 'alpha\nbeta\n', mtime: 'Aug 5 21:14' },
  trash: { __file: true, content: 'delete me\n', mtime: 'Aug 5 21:14' },
};

function tree(extra = {}) {
  const projects = { ...PROJECTS_DIR, ...(extra.projects || {}) };
  return {
    home: {
      justi: {
        Projects: projects,
        projects,
        Documents: {
          __dir: true,
          __meta: { mode: '755' },
          'My Notes': { __dir: true, __meta: { mode: '755' } },
        },
        backup: {
          project: { README: { __file: true, content: '# site\n', mtime: 'Aug 1 08:00' } },
          old: { __file: true, content: 'old data\n', mtime: 'Aug 1 08:00' },
        },
        '.ssh': {
          id_ed25519: { __file: true, content: 'PRIVATE\n', mode: '600', mtime: 'Aug 1 08:00' },
        },
        ...(extra.justi || {}),
      },
    },
  };
}

function permTree(extra = {}) {
  return tree({
    projects: {
      'script.sh': { __file: true, content: '#!/bin/bash\necho hi\n', mode: '644', mtime: 'Aug 5 21:14' },
      ...(extra.projects || {}),
    },
    ...extra,
  });
}

/** @type {Record<string, { fs: object, cwd?: string, home?: string, goal?: object, mode?: 'shell'|'string' }>} */
export const LESSON_LAB_BY_ID = {
  't1-what-terminal': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'ready', exitCode: 0 } },
  't1-prompt': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['pwd', 'whoami'] } },
  't1-pwd': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { stdoutIncludes: '/projects', exitCode: 0 } },
  't1-help': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: '[-laA]', exitCode: 0 } },
  't1-clear': { fs: tree(), cwd: HOME, mode: 'shell', goal: { clearScreen: true, exitCode: 0 } },
  't1-history': { fs: tree(), cwd: HOME, mode: 'string' },
  't1-stop': { fs: tree(), cwd: HOME, mode: 'string' },
  't1-exit': { fs: tree(), cwd: HOME, mode: 'string' },
  't2-ls': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['ls', 'dir'] } },
  't2-cd': { fs: tree(), cwd: HOME, mode: 'shell', goal: { cwdEndsWith: '/Projects' } },
  't2-cd-up': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { cwdEquals: HOME } },
  't2-home': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { cwdEquals: HOME } },
  't2-absolute': { fs: tree(), cwd: HOME, mode: 'shell', goal: { cwdEquals: `${HOME}/Documents` } },
  't2-spaces': {
    fs: tree(),
    cwd: `${HOME}/Documents`,
    mode: 'shell',
    goal: { cwdEquals: `${HOME}/Documents/My Notes` },
  },
  't3-mkdir': {
    fs: {
      home: {
        justi: {
          notes: { __file: true, content: 'draft\n', mtime: 'Aug 5 21:14' },
        },
      },
    },
    cwd: HOME,
    mode: 'shell',
    goal: { pathExists: `${HOME}/projects` },
  },
  't3-touch': {
    fs: tree({
      projects: {
        __dir: true,
        __meta: { mode: '755' },
        trash: { __file: true, content: 'delete me\n', mtime: 'Aug 5 21:14' },
      },
    }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { pathExists: `${HOME}/projects/notes.txt`, commandIncludes: 'touch' },
  },
  't3-cp': {
    fs: tree({
      projects: {
        __dir: true,
        __meta: { mode: '755' },
        'draft.txt': { __file: true, content: 'copy me\n', mtime: 'Aug 5 21:14' },
      },
    }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { pathExists: `${HOME}/projects/notes.txt`, commandIncludes: 'cp' },
  },
  't3-mv': {
    fs: tree({ projects: { 'draft.txt': { __file: true, content: 'wip\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { pathExists: `${HOME}/projects/final.txt`, pathMissing: `${HOME}/projects/draft.txt` },
  },
  't3-rm-safe': {
    fs: tree({ projects: { 'old.txt': { __file: true, content: 'delete me\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { pathMissing: `${HOME}/projects/old.txt` },
  },
  't3-confirm-ls': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['ls'] } },
  't4-find-name': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'app.log', exitCode: 0 } },
  't4-grep': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'error', exitCode: 0 } },
  't4-pipe': { fs: tree(), cwd: `${HOME}/projects`, mode: 'shell', goal: { exitCode: 0, commandIncludes: '|' } },
  't4-head-tail': {
    fs: tree({ justi: { 'app.log': { __file: true, content: 'line1\nline2\nok line\n', mtime: 'Aug 6 09:00' } } }),
    cwd: HOME,
    mode: 'shell',
    goal: { stdoutIncludes: 'ok line', exitCode: 0 },
  },
  't4-sort-uniq': {
    fs: tree({
      projects: {
        'names.txt': { __file: true, content: 'beta\nalpha\nalpha\n', mtime: 'Aug 5 21:14' },
      },
    }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'alpha', exitCode: 0 },
  },
  't4-wc': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['wc'] } },
  't19-stdout-redirect': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: {
      pathExists: `${HOME}/projects/notes.txt`,
      fileContentIncludes: { path: `${HOME}/projects/notes.txt`, text: 'hello' },
      stdoutEmpty: true,
      exitCode: 0,
    },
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
    goal: { pathExists: `${HOME}/err.txt` },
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
    goal: { stdoutIncludes: '2', exitCode: 0 },
  },
  't20-cut': {
    fs: tree({ projects: { 'data.csv': { __file: true, content: 'name,role\njusti,dev\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'name', exitCode: 0 },
  },
  't20-tr': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'HELLO', exitCode: 0 } },
  't20-sed': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'warn', exitCode: 0 },
  },
  't20-awk': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'alpha', exitCode: 0 },
  },
  't19-tee': { fs: tree(), cwd: HOME, mode: 'shell', goal: { pathExists: `${HOME}/build.log`, exitCode: 0 } },
  't21-env': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'stage', exitCode: 0 } },
  't21-which': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'grep', exitCode: 0 } },
  't21-profile': { fs: tree(), cwd: HOME, mode: 'string' },
  't21-aliases': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0 } },
  't22-tar': { fs: tree(), cwd: HOME, mode: 'shell', goal: { pathExists: `${HOME}/backup.tar`, exitCode: 0 } },
  't22-gzip': { fs: tree(), cwd: HOME, mode: 'shell', goal: { pathExists: `${HOME}/backup.tgz`, exitCode: 0 } },
  't22-zip': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0 } },
  't23-nano': { fs: tree(), cwd: `${HOME}/projects`, mode: 'string' },
  't23-vim': { fs: tree(), cwd: `${HOME}/projects`, mode: 'string' },
  't24-df': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'Filesystem', exitCode: 0 } },
  't24-du': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'projects', exitCode: 0 } },
  't24-lsblk': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'sda', exitCode: 0 } },
  't25-users': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'justi', exitCode: 0 } },
  't25-groups': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'justi', exitCode: 0 } },
  't5-rwx': {
    fs: permTree({ projects: { 'notes.txt': { __file: true, content: 'data\n', mode: '644', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'notes.txt', exitCode: 0, commandOneOf: ['ls'] },
  },
  't5-chmod': {
    fs: permTree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { exitCode: 0, commandIncludes: 'chmod' },
  },
  't5-chmod-octal': {
    fs: permTree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { exitCode: 0, commandIncludes: 'chmod' },
  },
  't5-dir-execute': {
    fs: permTree(),
    cwd: HOME,
    mode: 'shell',
    goal: { exitCode: 0, commandIncludes: 'chmod' },
  },
  't5-sudo': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'apt' } },
  't5-chown-chgrp': {
    fs: permTree(),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { exitCode: 0, commandIncludes: 'chown' },
  },
  't25-sudo': {
    fs: tree(),
    cwd: HOME,
    mode: 'shell',
    goal: { exitCode: 0, stdoutEmpty: true, sudoTimestampValid: true, commandIncludes: 'sudo' },
  },
  't6-update': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'apt' } },
  't6-install': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'install' } },
  't6-cleanup': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'autoremove' } },
  't5-umask': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: '0022', exitCode: 0 } },
  't5-termux-storage': { fs: tree(), cwd: HOME, mode: 'string' },
  't6-pip-npm': { fs: tree(), cwd: HOME, mode: 'string' },
  't8-whoami-id': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'uid=', exitCode: 0 } },
  't8-ps': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'PID', exitCode: 0 } },
  't8-df-free': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'Filesystem', exitCode: 0 } },
  't9-what-termux': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'Linux', exitCode: 0 } },
  't9-storage': { fs: tree(), cwd: HOME, mode: 'string' },
  't11-ipconfig': { fs: tree(), cwd: HOME, mode: 'string' },
  't11-curl': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'HTTP', exitCode: 0 } },
  't11-wget': { fs: tree(), cwd: HOME, mode: 'string' },
  't12-keys': { fs: tree(), cwd: HOME, mode: 'string' },
  't12-exit': { fs: tree(), cwd: HOME, mode: 'string' },
  't12-sftp': { fs: tree(), cwd: HOME, mode: 'string' },
  't13-stop': { fs: tree(), cwd: HOME, mode: 'string' },
  't13-resources': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'load', exitCode: 0 } },
  't13-ports-listen': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'LISTEN', exitCode: 0 } },
  't13-jobs': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['jobs'] } },
  't14-chmod-x': {
    fs: tree({ projects: { 'hello.sh': { __file: true, content: '#!/bin/bash\necho hi\n', mode: '644', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { exitCode: 0, commandIncludes: 'chmod' },
  },
  't14-if': {
    fs: tree({ projects: { 'note.txt': { __file: true, content: 'x\n', mode: '644', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'string',
  },
  't14-loop': {
    fs: tree({ projects: { 'a.txt': { __file: true, content: '1\n', mtime: 'Aug 5 21:14' }, 'b.txt': { __file: true, content: '2\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'string',
  },
  't14-vars': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'justi', exitCode: 0 } },
  't14-args': {
    fs: tree({
      projects: {
        'greet.sh': {
          __file: true,
          content: '#!/bin/bash\necho "Hello $1"\n',
          mode: '755',
          mtime: 'Aug 5 21:14',
        },
      },
    }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'Hello Ada', exitCode: 0 },
  },
  't14-exit': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: '0', exitCode: 0 } },
  't14-quoting': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'justi', exitCode: 0 } },
  't14-functions': { fs: tree(), cwd: HOME, mode: 'string' },
  't14-case': { fs: tree(), cwd: HOME, mode: 'string' },
  't15-params': { fs: tree(), cwd: HOME, mode: 'string' },
  't15-error': { fs: tree(), cwd: HOME, mode: 'string' },
  't16-version': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'Python', exitCode: 0 } },
  't16-repl': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: '4', exitCode: 0 } },
  't16-run-py': {
    fs: tree({ projects: { 'hello.py': { __file: true, content: 'print("hi")\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: 'hi', exitCode: 0 },
  },
  't16-pip-venv': { fs: tree(), cwd: HOME, mode: 'string' },
  't16-files': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'justi', exitCode: 0 } },
  't17-secrets': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandIncludes: 'chmod' } },
  't17-dangerous': {
    fs: tree({ projects: { 'a.tmp': { __file: true, content: 'x\n', mtime: 'Aug 5 21:14' } } }),
    cwd: `${HOME}/projects`,
    mode: 'shell',
    goal: { stdoutIncludes: '.tmp', exitCode: 0 },
  },
  't17-sandbox': { fs: tree(), cwd: HOME, mode: 'string' },
  't18-backup': { fs: tree(), cwd: HOME, mode: 'shell', goal: { stdoutIncludes: 'README', exitCode: 0 } },
  't18-diag': { fs: tree(), cwd: HOME, mode: 'shell', goal: { exitCode: 0, commandOneOf: ['pwd', 'whoami'] } },
  't18-final': { fs: tree(), cwd: HOME, mode: 'string' },
  't26-wsl-list': { fs: tree(), cwd: HOME, mode: 'string' },
  't26-wsl-run': { fs: tree(), cwd: HOME, mode: 'string' },
  't26-wsl-paths': {
    fs: {
      ...tree(),
      mnt: {
        c: {
          Users: { __dir: true, __meta: { mode: '755' } },
        },
      },
    },
    cwd: HOME,
    mode: 'shell',
    goal: { exitCode: 0, commandOneOf: ['ls'] },
  },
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
    goal: {
      stdoutIncludesAny: ['working tree clean', 'working tree limpio'],
      exitCode: 0,
      commandIncludes: 'status',
    },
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
    goal: { stdoutIncludesAny: ['Cloning', 'Clonando'], exitCode: 0, commandIncludes: 'clone' },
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
    goal: {
      stdoutIncludesAny: ['working tree clean', 'working tree limpio'],
      exitCode: 0,
      commandIncludes: 'status',
    },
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
    goal: {
      stdoutIncludesAny: ['up to date', 'actualizado'],
      exitCode: 0,
      commandIncludes: 'pull',
    },
  },
};

export function getLessonLab(lessonId) {
  const lesson = getLesson(lessonId);
  const base = LESSON_LAB_BY_ID[lessonId] || (lesson ? inferLessonLab(lesson) : null);
  const cap = CAPSTONE_LABS[lessonId];
  if (!cap) return base;
  const merged = {
    ...(base || {}),
    fs: cap.fs,
    cwd: cap.cwd || base?.cwd,
    home: cap.home || base?.home || HOME,
    gitSeed: cap.gitSeed || base?.gitSeed,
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