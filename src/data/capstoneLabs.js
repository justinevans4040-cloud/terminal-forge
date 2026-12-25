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

/** @type {Record<string, { fs: object, cwd?: string, home?: string, steps: object[] }>} */
export const CAPSTONE_LABS = {
  't18-wt-workspace': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — confirm host: Get-Host', es: 'Paso 1 — confirma host: Get-Host' },
        goal: { exitCode: 0, commandOneOf: ['Get-Host', 'get-host'] },
      },
      {
        prompt: { en: 'Step 2 — know your folder: pwd', es: 'Paso 2 — conoce tu carpeta: pwd' },
        goal: { stdoutIncludes: '/home/justi', exitCode: 0, commandOneOf: ['pwd'] },
      },
      {
        prompt: { en: 'Step 3 — list workspace: ls projects', es: 'Paso 3 — lista workspace: ls projects' },
        goal: { exitCode: 0, commandOneOf: ['ls projects', 'ls'] },
      },
    ],
  },
  't18-termux-env': {
    fs: tree(),
    cwd: HOME,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — pkg update (simulated)', es: 'Paso 1 — pkg update (simulado)' },
        goal: { exitCode: 0, commandIncludes: 'pkg' },
      },
      {
        prompt: { en: 'Step 2 — git status on the site repo', es: 'Paso 2 — git status en el repo del sitio' },
        goal: { exitCode: 0, commandOneOf: ['git status'] },
      },
      {
        prompt: { en: 'Step 3 — list projects with ls', es: 'Paso 3 — lista projects con ls' },
        goal: { exitCode: 0, commandOneOf: ['ls', 'ls projects'] },
      },
    ],
  },
  't18-github-site': {
    fs: tree(),
    cwd: `${HOME}/site`,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — git status', es: 'Paso 1 — git status' },
        goal: { exitCode: 0, commandOneOf: ['git status'] },
      },
      {
        prompt: { en: 'Step 2 — show remotes: git remote -v', es: 'Paso 2 — muestra remotos: git remote -v' },
        goal: { exitCode: 0, commandOneOf: ['git remote -v', 'git remote --verbose'] },
      },
      {
        prompt: { en: 'Step 3 — list files: ls', es: 'Paso 3 — lista archivos: ls' },
        goal: { exitCode: 0, commandOneOf: ['ls'] },
      },
    ],
  },
  't18-backup': {
    fs: tree(),
    cwd: `${HOME}/projects`,
    home: HOME,
    steps: [
      {
        prompt: { en: 'Step 1 — copy habit: ls', es: 'Paso 1 — hábito copiar: ls' },
        goal: { exitCode: 0, commandOneOf: ['ls'] },
      },
      {
        prompt: { en: 'Step 2 — verify backup: ls ../backup/project', es: 'Paso 2 — verifica backup: ls ../backup/project' },
        goal: { exitCode: 0, commandIncludes: 'backup' },
      },
      {
        prompt: { en: 'Step 3 — confirm readme exists: ls README', es: 'Paso 3 — confirma readme: ls README' },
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
        goal: { stdoutIncludes: 'justi', exitCode: 0, commandOneOf: ['whoami'] },
      },
      {
        prompt: { en: 'Step 2 — disk: df -h', es: 'Paso 2 — disco: df -h' },
        goal: { exitCode: 0, commandOneOf: ['df', 'df -h'] },
      },
      {
        prompt: { en: 'Step 3 — network pulse: ping -c 1 1.1.1.1', es: 'Paso 3 — pulso red: ping -c 1 1.1.1.1' },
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
        goal: { stdoutIncludes: '/home/justi', exitCode: 0, commandOneOf: ['pwd', 'Get-Location'] },
      },
      {
        prompt: { en: 'Step 2 — ls', es: 'Paso 2 — ls' },
        goal: { exitCode: 0, commandOneOf: ['ls', 'dir'] },
      },
      {
        prompt: { en: 'Step 3 — exit clean', es: 'Paso 3 — sal limpio' },
        goal: { exitCode: 0, commandOneOf: ['exit', 'logout'] },
      },
    ],
  },
};