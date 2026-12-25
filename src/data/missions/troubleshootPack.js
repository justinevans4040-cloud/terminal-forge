import { file, getNode, isFile } from '../../lab/fsTree.js';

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

export const DISK_FULL = {
  id: 'disk-full',
  home: '/home/justi',
  startCwd: '/home/justi/var/log',
  targetName: 'crash-dump.log',
  targetLostPath: '/home/justi/var/log/crash-dump.log',
  targetRestoredPath: '/home/justi/var/log/crash-dump.log',
  contentMustInclude: 'DISK',
  skillsFromTracks: [3],
  title: { en: 'Disk full alert', es: 'Alerta de disco lleno' },
  stakes: {
    en: 'Deploys fail with “no space left”. A runaway crash-dump.log ate the volume — delete or truncate it.',
    es: 'Los despliegues fallan con “sin espacio”. crash-dump.log se comió el volumen — bórralo o vacíalo.',
  },
  briefing: {
    en: `You are in ~/var/log. Monitoring blames crash-dump.log.

Remove crash-dump.log (or empty it with redirect) so the service can write again.
Win = the file is gone or empty after you act.`,
    es: `Estás en ~/var/log. El monitoreo culpa a crash-dump.log.

Quita crash-dump.log (o vacíalo con redirección) para que el servicio pueda escribir otra vez.
Ganas = el archivo desaparece o queda vacío tras tu acción.`,
  },
  success: {
    en: 'Space reclaimed. Logs belong on rotation — but first you unblocked the machine.',
    es: 'Espacio recuperado. Los logs deben rotar — pero primero desbloqueaste la máquina.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'ls and confirm crash-dump.log size', es: 'ls y confirma el tamaño de crash-dump.log' },
    { id: 'locate', flag: 'located', en: 'Identify crash-dump.log in logs/', es: 'Identifica crash-dump.log en logs/' },
    { id: 'restore', flag: 'restored', en: 'rm or truncate crash-dump.log', es: 'rm o vacía crash-dump.log' },
    { id: 'verify', flag: 'verified', en: 'ls shows it gone or empty', es: 'ls muestra que ya no está o está vacío' },
  ],
  hints: [
    { en: 'ls -l shows huge crash-dump.log', es: 'ls -l muestra crash-dump.log enorme' },
    { en: 'rm crash-dump.log', es: 'rm crash-dump.log' },
    { en: 'Alternate: > crash-dump.log to truncate', es: 'Alternativa: > crash-dump.log para vaciar' },
  ],
  customWin(session) {
    const path = '/home/justi/var/log/crash-dump.log';
    const hit = getNode(session.root, path);
    if (!hit) return true;
    return isFile(hit) && String(hit.content || '').length < 8;
  },
  buildTree() {
    const huge = `${'DISK\n'.repeat(400)}`;
    return {
      home: {
        justi: {
          var: {
            log: {
              'crash-dump.log': file(huge, 'Aug 7 09:00'),
              'app.log': file('ok\n', 'Aug 7 08:00'),
            },
          },
        },
      },
    };
  },
};

export const PERMISSION_DENIED = {
  id: 'permission-denied',
  home: '/home/justi',
  startCwd: '/home/justi/deploy',
  targetName: 'release.env',
  targetLostPath: '/home/justi/deploy/release.env',
  targetRestoredPath: '/home/justi/deploy/release.env',
  contentMustInclude: 'RELEASE_OK',
  skillsFromTracks: [5],
  title: { en: 'Permission denied on deploy', es: 'Permiso denegado en deploy' },
  stakes: {
    en: 'CI passed but the box cannot read release.env — permissions were tightened overnight.',
    es: 'CI pasó pero la caja no puede leer release.env — apretaron permisos anoche.',
  },
  briefing: {
    en: `In ~/deploy, cat release.env fails with Permission denied.

Fix permissions (chmod 644 release.env) and prove you can read RELEASE_OK inside it.`,
    es: `En ~/deploy, cat release.env falla con Permiso denegado.

Arregla permisos (chmod 644 release.env) y demuestra que puedes leer RELEASE_OK dentro.`,
  },
  success: {
    en: 'Readable again. chmod is surgery — you used a precise mode, not 777.',
    es: 'Legible otra vez. chmod es cirugía — usaste un modo preciso, no 777.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'ls -l and try cat release.env', es: 'ls -l e intenta cat release.env' },
    { id: 'locate', flag: 'located', en: 'Confirm release.env exists', es: 'Confirma que release.env existe' },
    { id: 'restore', flag: 'restored', en: 'chmod 644 release.env', es: 'chmod 644 release.env' },
    { id: 'verify', flag: 'verified', en: 'cat release.env succeeds', es: 'cat release.env funciona' },
  ],
  hints: [
    { en: 'cat release.env shows permission denied', es: 'cat release.env muestra permiso denegado' },
    { en: 'chmod 644 release.env', es: 'chmod 644 release.env' },
    { en: 'cat release.env again', es: 'cat release.env otra vez' },
  ],
  customWin(session) {
    const hist = session._shell?.history || [];
    const chmoded = hist.some((l) => /chmod\s+644\s+release\.env/.test(String(l).trim()));
    if (!chmoded) return false;
    const node = getNode(session.root, '/home/justi/deploy/release.env');
    if (!node || !isFile(node) || node.mode === '000') return false;
    return String(node.content).includes('RELEASE_OK');
  },
  buildTree() {
    return {
      home: {
        justi: {
          deploy: {
            'release.env': file('RELEASE_OK=true\n', 'Aug 7 07:00', '000'),
            'README.md': file('deploy notes\n', 'Aug 6 12:00'),
          },
        },
      },
    };
  },
};

export const LOG_SPIKE = {
  id: 'log-spike',
  home: '/home/justi',
  startCwd: '/home/justi/svc/logs',
  targetName: 'api.log',
  targetLostPath: '/home/justi/svc/logs/api.log',
  targetRestoredPath: '/home/justi/svc/logs/api.log',
  contentMustInclude: 'ERROR',
  skillsFromTracks: [4, 19],
  title: { en: 'Error spike in logs', es: 'Pico de errores en logs' },
  stakes: {
    en: 'Pager fired: error rate 10×. Find how many ERROR lines are in api.log and show a sample with tail.',
    es: 'Pager disparó: tasa de error ×10. Cuenta líneas ERROR en api.log y muestra muestra con tail.',
  },
  briefing: {
    en: `Stay in ~/svc/logs.

Run grep ERROR api.log piped to wc -l, then tail api.log.
Win = both commands appear in your history with sensible output.`,
    es: `Quédate en ~/svc/logs.

Ejecuta grep ERROR api.log | wc -l, luego tail api.log.
Ganas = ambos comandos están en tu historial con salida razonable.`,
  },
  success: {
    en: 'Counted and sampled. That is how you turn a spike into evidence.',
    es: 'Contaste y muestreaste. Así conviertes un pico en evidencia.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'ls logs/', es: 'ls logs/' },
    { id: 'locate', flag: 'located', en: 'Open api.log with grep', es: 'Abre api.log con grep' },
    { id: 'restore', flag: 'restored', en: 'Count ERROR lines (wc)', es: 'Cuenta líneas ERROR (wc)' },
    { id: 'verify', flag: 'verified', en: 'tail api.log', es: 'tail api.log' },
  ],
  hints: [
    { en: 'grep ERROR api.log | wc -l', es: 'grep ERROR api.log | wc -l' },
    { en: 'tail -n 20 api.log', es: 'tail -n 20 api.log' },
    { en: 'head shows the top; tail shows recent lines', es: 'head muestra arriba; tail las recientes' },
  ],
  customWin(session) {
    const hist = session._shell?.history || [];
    const counted = hist.some((l) => /grep\s+ERROR\s+api\.log.*\|\s*wc/.test(String(l)));
    const tailed = hist.some((l) => /^\s*tail(\s+-n?\s*\d+)?\s+api\.log\s*$/.test(String(l).trim()));
    return counted && tailed;
  },
  buildTree() {
    const body = ['ok\n', ...Array.from({ length: 12 }, (_, i) => `ERROR spike ${i}\n`), 'ok\n'].join('');
    return {
      home: {
        justi: {
          svc: { logs: { 'api.log': file(body, 'Aug 7 10:00') } },
        },
      },
    };
  },
};

export const BROKEN_PATH = {
  id: 'broken-path',
  home: '/home/justi',
  startCwd: '/home/justi/app',
  startEnv: { PATH: '/usr/bin:/bin' },
  targetName: 'run-job',
  targetLostPath: '/home/justi/app/bin/run-job',
  targetRestoredPath: '/home/justi/app/bin/run-job',
  contentMustInclude: 'JOB',
  skillsFromTracks: [21],
  title: { en: 'Broken PATH', es: 'PATH roto' },
  stakes: {
    en: 'Cron emails “run-job: not found”. PATH was overwritten — the script is still in ~/app/bin.',
    es: 'Cron manda “run-job: not found”. PATH fue pisado — el script sigue en ~/app/bin.',
  },
  briefing: {
    en: `PATH is wrong for this session. Find run-job with which after fixing PATH:

  export PATH=$PATH:$HOME/app/bin

Then which run-job must print ~/app/bin/run-job.`,
    es: `PATH está mal en esta sesión. Encuentra run-job con which tras arreglar PATH:

  export PATH=$PATH:$HOME/app/bin

Luego which run-job debe mostrar ~/app/bin/run-job.`,
  },
  success: {
    en: 'PATH fixed and job found. Stale cron env causes this weekly — now you know the fix.',
    es: 'PATH arreglado y job encontrado. El env viejo de cron causa esto cada semana — ya sabes el arreglo.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'echo $PATH and which run-job', es: 'echo $PATH y which run-job' },
    { id: 'locate', flag: 'located', en: 'export PATH including ~/app/bin', es: 'export PATH incluyendo ~/app/bin' },
    { id: 'restore', flag: 'restored', en: 'which run-job prints a path', es: 'which run-job muestra una ruta' },
    { id: 'verify', flag: 'verified', en: 'which run-job succeeds', es: 'which run-job funciona' },
  ],
  hints: [
    { en: 'export PATH=$PATH:/home/justi/app/bin', es: 'export PATH=$PATH:/home/justi/app/bin' },
    { en: 'which run-job', es: 'which run-job' },
    { en: 'which run-job (after PATH fix)', es: 'which run-job (tras arreglar PATH)' },
  ],
  customWin(session) {
    const hist = session._shell?.history || [];
    const pathOk = String(session._shell?.env?.PATH || '').includes('/home/justi/app/bin');
    const whichRan = hist.some((l) => /^\s*which\s+run-job\s*$/.test(String(l).trim()));
    const tool = getNode(session.root, '/home/justi/app/bin/run-job');
    return pathOk && whichRan && isFile(tool);
  },
  buildTree() {
    return {
      home: {
        justi: {
          app: {
            bin: { 'run-job': file('#!/bin/sh\necho JOB done\n', 'Aug 7 06:00', '755') },
            'README.md': file('app\n', 'Aug 5 09:00'),
          },
        },
      },
    };
  },
};

export const PORT_CONFLICT = {
  id: 'port-conflict',
  home: '/home/justi',
  startCwd: '/home/justi/stack',
  targetName: 'service.env',
  targetLostPath: '/home/justi/stack/service.env',
  targetRestoredPath: '/home/justi/stack/service.env',
  contentMustInclude: 'PORT=3000',
  skillsFromTracks: [11, 13, 19],
  ssListen:
    'State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process\nLISTEN 0      128          *:8080            *:*     users:(("api-stub",pid=4242,fd=3))\nLISTEN 0      128          *:22              *:*     users:(("sshd",pid=10,fd=3))',
  lsofPort: 8080,
  title: { en: 'Port already in use', es: 'Puerto ya en uso' },
  stakes: {
    en: 'Deploy fails: “address already in use :8080”. Find what is listening, then point the app at a free port in service.env.',
    es: 'El deploy falla: “address already in use :8080”. Mira qué escucha en ese puerto y apunta la app a uno libre en service.env.',
  },
  briefing: {
    en: `Something is bound to port 8080 on this host.

1. Prove it: run ss -tlnp or lsof -i :8080 and read the listener.
2. Fix config: edit service.env so PORT=3000 (not 8080).
3. Verify with cat service.env.

Win = you ran ss or lsof for 8080 AND service.env shows PORT=3000.`,
    es: `Algo está enlazado al puerto 8080 en este host.

1. Compruébalo: ejecuta ss -tlnp o lsof -i :8080 y lee el proceso.
2. Arregla config: en service.env pon PORT=3000 (no 8080).
3. Verifica con cat service.env.

Ganas = ejecutaste ss o lsof para 8080 Y service.env muestra PORT=3000.`,
  },
  success: {
    en: 'Port moved in config. Binding errors start in files, not in “restart harder”.',
    es: 'Puerto movido en config. Los errores de bind empiezan en archivos, no en “reinicia más fuerte”.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'cat service.env', es: 'cat service.env' },
    { id: 'locate', flag: 'located', en: 'Compare service.env.bak', es: 'Compara service.env.bak' },
    { id: 'restore', flag: 'restored', en: 'Set PORT=3000 in service.env', es: 'Pon PORT=3000 en service.env' },
    { id: 'verify', flag: 'verified', en: 'cat shows PORT=3000', es: 'cat muestra PORT=3000' },
  ],
  hints: [
    { en: 'ss -tlnp | grep 8080 (or lsof -i :8080)', es: 'ss -tlnp | grep 8080 (o lsof -i :8080)' },
    { en: 'cp service.env.bak service.env or echo PORT=3000 > service.env', es: 'cp service.env.bak service.env o echo PORT=3000 > service.env' },
    { en: 'cat service.env', es: 'cat service.env' },
  ],
  customWin(session) {
    const hist = session._shell?.history || [];
    const probed = hist.some((l) => {
      const s = String(l).trim().toLowerCase();
      return /\bss\b/.test(s) || /\blsof\b/.test(s);
    });
    const node = getNode(session.root, '/home/justi/stack/service.env');
    const fixed = !!(node && isFile(node) && String(node.content).includes('PORT=3000'));
    return probed && fixed;
  },
  buildTree() {
    return {
      home: {
        justi: {
          stack: {
            'service.env': file('PORT=8080\nHOST=127.0.0.1\n', 'Aug 7 11:00'),
            'service.env.bak': file('PORT=3000\nHOST=127.0.0.1\n', 'Aug 6 11:00'),
          },
        },
      },
    };
  },
};

export const BAD_REDIRECT = {
  id: 'bad-redirect',
  home: '/home/justi',
  startCwd: '/home/justi/cron',
  targetName: 'inventory.json',
  targetLostPath: '/home/justi/cron/inventory.json',
  targetRestoredPath: '/home/justi/cron/inventory.json',
  contentMustInclude: '"sku"',
  skillsFromTracks: [14, 19],
  cronTabLines: ['5 0 * * * /home/justi/cron/run.sh > /home/justi/cron/inventory.json'],
  title: { en: 'Cron job clobbered JSON', es: 'Tarea cron pisó el JSON' },
  stakes: {
    en: 'A cron line used > instead of >> and overwrote inventory.json with a single word. Restore from inventory.json.bak.',
    es: 'Una línea de cron usó > en vez de >> y sobrescribió inventory.json con una palabra. Restaura desde inventory.json.bak.',
  },
  briefing: {
    en: `A nightly cron job overwrote inventory.json using > instead of >>.

1. crontab -l — read the schedule line that runs run.sh
2. cat inventory.json — see the damage (single word)
3. cp inventory.json.bak inventory.json and cat to verify JSON with "sku" keys`,
    es: `Un cron nocturno pisó inventory.json usando > en vez de >>.

1. crontab -l — lee la línea que ejecuta run.sh
2. cat inventory.json — mira el daño (una sola palabra)
3. cp inventory.json.bak inventory.json y cat para verificar JSON con claves "sku"`,
  },
  success: {
    en: 'Data restored. > truncates; >> appends — the redirect you pick matters.',
    es: 'Datos restaurados. > trunca; >> añade — la redirección que eliges importa.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'cat inventory.json (broken)', es: 'cat inventory.json (roto)' },
    { id: 'locate', flag: 'located', en: 'ls *.bak', es: 'ls *.bak' },
    { id: 'restore', flag: 'restored', en: 'cp inventory.json.bak inventory.json', es: 'cp inventory.json.bak inventory.json' },
    { id: 'verify', flag: 'verified', en: 'cat shows JSON skus', es: 'cat muestra JSON con sku' },
  ],
  hints: [
    { en: 'crontab -l', es: 'crontab -l' },
    { en: 'cp inventory.json.bak inventory.json', es: 'cp inventory.json.bak inventory.json' },
    { en: 'cat inventory.json again', es: 'cat inventory.json otra vez' },
  ],
  buildTree() {
    const good = '{"sku":"A1","qty":2}\n';
    return {
      home: {
        justi: {
          cron: {
            'inventory.json': file('OOPS\n', 'Aug 7 05:00'),
            'inventory.json.bak': file(good, 'Aug 6 05:00'),
            'run.sh': file('echo OOPS > inventory.json\n', 'Aug 7 04:00'),
          },
        },
      },
    };
  },
  customWin(session) {
    const hist = session._shell?.history || [];
    const readCron = hist.some((l) => /^\s*crontab\s+-l\s*$/.test(String(l).trim()));
    const copied = hist.some((l) => /cp\s+inventory\.json\.bak\s+inventory\.json/.test(String(l).trim()));
    const node = getNode(session.root, '/home/justi/cron/inventory.json');
    const ok = !!(node && isFile(node) && String(node.content).includes('"sku"'));
    return readCron && copied && ok;
  },
};

export const MERGE_CONFLICT = {
  id: 'merge-conflict',
  home: '/home/justi',
  startCwd: '/home/justi/repo',
  targetName: 'README.md',
  targetLostPath: '/home/justi/repo/README.md',
  targetRestoredPath: '/home/justi/repo/README.md',
  contentMustInclude: 'CLIENT_OK',
  skillsFromTracks: [9, 14],
  title: { en: 'Git merge conflict', es: 'Conflicto de merge en Git' },
  stakes: {
    en: 'Release branch cannot merge: README.md has conflict markers. Resolve and commit.',
    es: 'La rama release no puede fusionarse: README.md tiene marcadores de conflicto. Resuélvelo y haz commit.',
  },
  briefing: {
    en: `You are mid-merge in ~/repo.

1. git status — see unmerged README.md
2. Edit README.md: remove <<<<<<< ======= >>>>>>> markers; keep the line CLIENT_OK
3. git add README.md then git commit -m "Resolve README"

Win = README has CLIENT_OK with no conflict markers and history shows git commit.`,
    es: `Estás en medio de un merge en ~/repo.

1. git status — mira README.md sin fusionar
2. Edita README.md: quita marcadores <<<<<<< ======= >>>>>>>; deja la línea CLIENT_OK
3. git add README.md y git commit -m "Resolve README"

Ganas = README tiene CLIENT_OK sin marcadores y el historial muestra git commit.`,
  },
  success: {
    en: 'Merge resolved and committed. Conflicts are normal — markers are not the final file.',
    es: 'Merge resuelto y commiteado. Los conflictos son normales — los marcadores no son el archivo final.',
  },
  objectives: [
    { id: 'orient', flag: 'oriented', en: 'git status', es: 'git status' },
    { id: 'locate', flag: 'located', en: 'Open README.md conflict', es: 'Abre el conflicto en README.md' },
    { id: 'restore', flag: 'restored', en: 'Write resolved README', es: 'Escribe README resuelto' },
    { id: 'verify', flag: 'verified', en: 'git add && git commit', es: 'git add && git commit' },
  ],
  hints: [
    { en: 'cat README.md', es: 'cat README.md' },
    { en: 'printf or echo to overwrite README without markers', es: 'printf o echo para sobrescribir README sin marcadores' },
    { en: 'git add README.md && git commit -m "Resolve README"', es: 'git add README.md && git commit -m "Resolve README"' },
  ],
  gitSeed: {
    repoRoot: '/home/justi/repo',
    branch: 'main',
    branches: { main: 'm1', release: 'r1' },
    commits: [
      { id: 'm1', message: 'main readme', tree: { 'README.md': 'main line\n' } },
      { id: 'r1', message: 'release line', tree: { 'README.md': 'release CLIENT_OK\n' } },
    ],
    mergeState: {
      theirs: 'release',
      conflicts: {
        'README.md': {
          ours: '<<<<<<< HEAD\nmain line\n=======\nrelease CLIENT_OK\n>>>>>>> release\n',
          theirs: 'release CLIENT_OK\n',
        },
      },
      message: 'Automatic merge failed; fix conflicts and then commit the result.',
    },
    tree: {
      'README.md':
        '<<<<<<< HEAD\nmain line\n=======\nrelease CLIENT_OK\n>>>>>>> release\n',
    },
  },
  buildTree() {
    const conflicted =
      '<<<<<<< HEAD\nmain line\n=======\nrelease CLIENT_OK\n>>>>>>> release\n';
    return {
      home: {
        justi: {
          repo: { 'README.md': file(conflicted, 'Aug 8 09:00'), '.git': { config: file('[core]\n', 'Aug 8 09:00') } },
        },
      },
    };
  },
  customWin(session) {
    const node = getNode(session.root, '/home/justi/repo/README.md');
    if (!node || !isFile(node)) return false;
    const body = String(node.content);
    if (body.includes('<<<<<<<') || body.includes('>>>>>>>')) return false;
    if (!body.includes('CLIENT_OK')) return false;
    const hist = session._shell?.history || [];
    return hist.some((l) => /^\s*git\s+commit\b/.test(String(l).trim()));
  },
};

export const TROUBLESHOOT_MISSIONS = [
  WRONG_CWD,
  LOG_ROTATION,
  DISK_FULL,
  PERMISSION_DENIED,
  LOG_SPIKE,
  BROKEN_PATH,
  PORT_CONFLICT,
  BAD_REDIRECT,
  MERGE_CONFLICT,
];