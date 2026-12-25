import { file } from '../../lab/fsTree.js';

const CONFIG_OK = `DB_HOST=127.0.0.1\nDB_NAME=alpha\nDB_USER=justi\n`;

export const WRONG_CWD = {
  id: 'wrong-cwd',
  home: '/home/justi',
  startCwd: '/home/justi/scratch',
  targetName: 'config.env',
  targetLostPath: '/home/justi/projects/alpha/config.env',
  targetRestoredPath: '/home/justi/projects/alpha/config.env',
  contentMustInclude: 'DB_HOST',
  skillsFromTracks: [2],
  title: { en: 'Service will not start', es: 'El servicio no arranca' },
  stakes: {
    en: 'Deploy script failed: “config.env missing”. You are in the wrong folder — the file is still on disk.',
    es: 'El script de despliegue falló: “falta config.env”. Estás en la carpeta equivocada — el archivo sigue en disco.',
  },
  briefing: {
    en: `You opened a terminal in ~/scratch by habit.

The alpha service expects config.env inside:

  ~/projects/alpha/

Prove the file exists and read it from the correct folder. Win = you cat config.env while your cwd is ~/projects/alpha.`,
    es: `Abriste una terminal en ~/scratch por costumbre.

El servicio alpha espera config.env dentro de:

  ~/projects/alpha/

Demuestra que el archivo existe y léelo desde la carpeta correcta. Ganas = haces cat config.env con cwd en ~/projects/alpha.`,
  },
  success: {
    en: 'Config found in the right project folder. Wrong cwd bites everyone — you fixed it with pwd and cd.',
    es: 'Config encontrada en la carpeta correcta. A todos nos muerde el cwd equivocado — lo arreglaste con pwd y cd.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'Run pwd and ls to see where you are', es: 'Ejecuta pwd y ls para ver dónde estás' },
    { id: 'locate', flag: 'located', en: 'Find config.env under ~/projects/alpha', es: 'Encuentra config.env en ~/projects/alpha' },
    { id: 'verify', flag: 'verified', en: 'cat config.env from ~/projects/alpha', es: 'cat config.env desde ~/projects/alpha' },
  ],
  hints: [
    { en: 'pwd first. You are probably not in projects/alpha yet.', es: 'pwd primero. Probablemente no estás en projects/alpha.' },
    { en: 'cd ~/projects/alpha then ls', es: 'cd ~/projects/alpha y luego ls' },
    { en: 'cat config.env while inside projects/alpha', es: 'cat config.env estando en projects/alpha' },
  ],
  customWin(session) {
    const alpha = '/home/justi/projects/alpha';
    const cwd = session._shell?.cwd || session.cwd;
    if (cwd !== alpha) return false;
    const hist = session._shell?.history || [];
    return hist.some((line) => /^\s*cat\s+config\.env\s*$/.test(String(line).trim()));
  },
  buildTree() {
    return {
      home: {
        justi: {
          scratch: { 'notes.txt': file('wrong place to start\n', 'Aug 1 10:00') },
          projects: {
            alpha: { 'config.env': file(CONFIG_OK, 'Aug 6 09:00'), 'README.md': file('alpha service\n', 'Aug 5 11:00') },
            beta: { 'old-config.env': file('stale\n', 'Jul 1 08:00') },
          },
        },
      },
    };
  },
};

export const LOG_ROTATION = {
  id: 'log-rotation',
  home: '/home/justi',
  startCwd: '/home/justi/app/logs',
  targetName: 'error.log',
  targetLostPath: '/home/justi/app/logs/archive/error.log',
  targetRestoredPath: '/home/justi/app/logs/error.log',
  contentMustInclude: 'TIMEOUT',
  skillsFromTracks: [3, 4],
  title: { en: 'Empty log tail', es: 'Cola de log vacía' },
  stakes: {
    en: 'Monitoring shows no errors, but support swears errors exist. A rotation script moved error.log into archive/.',
    es: 'El monitoreo no muestra errores, pero soporte jura que hay. Un script de rotación movió error.log a archive/.',
  },
  briefing: {
    en: `You are in ~/app/logs. The active error.log is missing from here.

Find error.log on this machine and move it back to ~/app/logs/error.log, then read it there.`,
    es: `Estás en ~/app/logs. Falta aquí el error.log activo.

Encuentra error.log en esta máquina, muévelo de vuelta a ~/app/logs/error.log y léelo ahí.`,
  },
  success: {
    en: 'Log restored. Rotation without telling ops is a classic — you put the file back where tools expect it.',
    es: 'Log restaurado. Rotar sin avisar a ops es clásico — devolviste el archivo donde las herramientas lo esperan.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'Inspect logs/ and archive/', es: 'Inspecciona logs/ y archive/' },
    { id: 'locate', flag: 'located', en: 'Locate error.log', es: 'Localiza error.log' },
    { id: 'restore', flag: 'restored', en: 'mv it back to logs/error.log', es: 'mv de vuelta a logs/error.log' },
    { id: 'verify', flag: 'verified', en: 'cat logs/error.log', es: 'cat logs/error.log' },
  ],
  hints: [
    { en: 'ls in your current folder, then ls archive/', es: 'ls en tu carpeta actual, luego ls archive/' },
    { en: 'find ~ -name error.log', es: 'find ~ -name error.log' },
    { en: 'mv archive/error.log . then cat error.log', es: 'mv archive/error.log . y luego cat error.log' },
  ],
  buildTree() {
    const log = '2024-08-06 TIMEOUT upstream api\n';
    return {
      home: {
        justi: {
          app: {
            logs: {
              archive: { 'error.log': file(log, 'Aug 6 08:59'), 'error.log.1': file('old\n', 'Aug 5 08:59') },
              'access.log': file('ok\n', 'Aug 6 09:00'),
            },
          },
        },
      },
    };
  },
};

export const TROUBLESHOOT_MISSIONS = [WRONG_CWD, LOG_ROTATION];