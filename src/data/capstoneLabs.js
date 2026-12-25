/**
 * Multi-step simulator goals for Track 18 capstones.
 * Merged in getLessonLab() as ordered steps; each step grades before advancing.
 */
const HOME = '/home/justi';

function tree(extra = {}) {
  return {
    home: {
      justi: {
        projects: {
          README: { __file: true, content: '# site\n', mtime: 'Aug 5 21:14' },
          src: {
            index: { __file: true, content: 'console.log("hi");\n', mtime: 'Aug 5 21:14' },
          },
          ...(extra.projects || {}),
        },
        backup: { project: { README: { __file: true, content: '# site\n', mtime: 'Aug 5 21:14' } } },
        site: { '.git': { config: { __file: true, content: '[remote "origin"]\n', mtime: 'Aug 5 21:14' } } },
        ...(extra.justi || {}),
      },
    },
  };
}

const SITE = `${HOME}/site`;
const SITE_GIT = {
  repoRoot: SITE,
  commits: [{ id: 's00001', message: 'init site', tree: { 'index.html': '<html></html>\n' } }],
  remotes: { origin: 'https://github.com/you/site.git' },
  tree: { 'index.html': '<html></html>\n' },
};

/** @type {Record<string, { fs: object, cwd?: string, home?: string, gitSeed?: object, steps: object[] }>} */
export const CAPSTONE_LABS = {
  't18-wt-workspace': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — confirm host: Get-Host', es: 'Paso 1 — confirma host: Get-Host' },
        run: 'Get-Host',
        goal: { exitCode: 0, stdoutIncludes: 'justinlenovo' },
      },
      {
        prompt: { en: 'Step 2 — know your folder: pwd', es: 'Paso 2 — conoce tu carpeta: pwd' },
        run: 'pwd',
        goal: { stdoutIncludes: '/home/justi', exitCode: 0, commandOneOf: ['pwd'] },
      },
      {
        prompt: { en: 'Step 3 — list workspace: ls projects', es: 'Paso 3 — lista workspace: ls projects' },
        run: 'ls projects',
        goal: { exitCode: 0, commandOneOf: ['ls projects', 'ls'] },
      },
    ],
  },
  't18-termux-env': {
    fs: tree(),
    cwd: SITE,
    home: HOME,
    gitSeed: SITE_GIT,
    steps: [
      {
        prompt: { en: 'Step 1 — git status on the site repo', es: 'Paso 1 — git status en el repo del sitio' },
        run: 'git status',
        cwd: SITE,
        gitSeed: SITE_GIT,
        goal: { exitCode: 0, stdoutIncludes: 'On branch' },
      },
      {
        prompt: { en: 'Step 2 — pkg update (simulated)', es: 'Paso 2 — pkg update (simulado)' },
        run: 'pkg update',
        cwd: HOME,
        goal: { exitCode: 0, commandIncludes: 'pkg' },
      },
      {
        prompt: { en: 'Step 3 — enter the site repo: cd site', es: 'Paso 3 — entra al repo site: cd site' },
        run: 'cd site',
        cwd: HOME,
        goal: { cwdEquals: SITE },
      },
      {
        prompt: { en: 'Step 4 — list projects with ls', es: 'Paso 4 — lista projects con ls' },
        run: 'ls',
        cwd: HOME,
        goal: { stdoutIncludes: 'projects', exitCode: 0, commandOneOf: ['ls', 'ls projects'] },
      },
    ],
  },
  't18-github-site': {
    fs: tree(),
    cwd: SITE,
    home: HOME,
    gitSeed: SITE_GIT,
    steps: [
      {
        prompt: { en: 'Step 1 — show remotes: git remote -v', es: 'Paso 1 — muestra remotos: git remote -v' },
        run: 'git remote -v',
        goal: { exitCode: 0, stdoutIncludes: 'github.com' },
      },
      {
        prompt: { en: 'Step 2 — git status', es: 'Paso 2 — git status' },
        run: 'git status',
        goal: { exitCode: 0, stdoutIncludes: 'On branch' },
      },
      {
        prompt: { en: 'Step 3 — list files: ls', es: 'Paso 3 — lista archivos: ls' },
        run: 'ls',
        goal: { exitCode: 0, commandOneOf: ['ls'] },
      },
    ],
  },
  't18-backup': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — verify backup folder', es: 'Paso 1 — verifica carpeta backup' },
        run: 'ls backup/project',
        goal: { exitCode: 0, stdoutIncludes: 'README' },
      },
      {
        prompt: { en: 'Step 2 — verify backup: ls ../backup/project', es: 'Paso 2 — verifica backup: ls ../backup/project' },
        run: 'ls backup/project',
        goal: { exitCode: 0, commandIncludes: 'backup' },
      },
      {
        prompt: { en: 'Step 3 — confirm readme exists: ls README', es: 'Paso 3 — confirma readme: ls README' },
        run: 'ls backup/project/README',
        goal: { exitCode: 0, commandIncludes: 'README' },
      },
    ],
  },
  't18-diag': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — identity: whoami', es: 'Paso 1 — identidad: whoami' },
        run: 'whoami',
        goal: { stdoutIncludes: 'justi', exitCode: 0, commandOneOf: ['whoami'] },
      },
      {
        prompt: { en: 'Step 2 — disk: df -h', es: 'Paso 2 — disco: df -h' },
        run: 'df -h',
        goal: { exitCode: 0, commandOneOf: ['df', 'df -h'] },
      },
      {
        prompt: { en: 'Step 3 — network pulse: ping -c 1 1.1.1.1', es: 'Paso 3 — pulso red: ping -c 1 1.1.1.1' },
        run: 'ping -c 1 1.1.1.1',
        goal: { exitCode: 0, commandIncludes: 'ping' },
      },
    ],
  },
  't18-final': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — pwd', es: 'Paso 1 — pwd' },
        run: 'pwd',
        goal: { stdoutIncludes: '/home/justi', exitCode: 0, commandOneOf: ['pwd', 'Get-Location'] },
      },
      {
        prompt: { en: 'Step 2 — ls', es: 'Paso 2 — ls' },
        run: 'ls',
        goal: { exitCode: 0, commandOneOf: ['ls', 'dir'] },
      },
      {
        prompt: { en: 'Step 3 — exit clean', es: 'Paso 3 — sal limpio' },
        run: 'exit',
        goal: { exitCode: 0, commandOneOf: ['exit', 'logout'] },
      },
    ],
  },
};

/** E2E and tooling: command to run for a capstone step. */
export function capstoneStepRunCommand(step) {
  if (step?.run) return step.run;
  const oneOf = step?.goal?.commandOneOf;
  if (oneOf?.length) return [...oneOf].sort((a, b) => b.length - a.length)[0];
  const en = step?.prompt?.en || '';
  const m = en.match(/:\s*([A-Za-z][^\s]+(?:\s+[^\s]+)*)\s*$/);
  return m?.[1] || '';
}

export function capstoneStepCommandsForLesson(lessonId) {
  const lab = CAPSTONE_LABS[lessonId];
  if (!lab?.steps?.length) return [];
  return lab.steps.map((step) => capstoneStepRunCommand(step)).filter(Boolean);
}