/** Track 18 — Capstone Projects (product bible) */
export const TRACK18 = [
  {
    id: 't18-wt-workspace',
    track: 18,
    icon: '01',
    minutes: 12,
    xp: 70,
    title: { en: 'Capstone: Windows Terminal workspace', es: 'Capstone: workspace Windows Terminal' },
    subtitle: { en: 'Profiles ready for daily ops', es: 'Perfiles listos para ops diarias' },
    what: {
      en: 'Assemble a usable Windows Terminal setup: PowerShell + WSL profiles, clear starting directories, and a habit of checking the tab before you type.',
      es: 'Arma un Windows Terminal usable: perfiles PowerShell + WSL, directorios de inicio claros y el hábito de mirar la pestaña antes de escribir.',
    },
    why: {
      en: 'Flagship operators do not fight their tools — they configure them once and move fast safely.',
      es: 'Los operadores insignia no pelean con sus herramientas — las configuran una vez y avanzan seguro.',
    },
    where: {
      en: 'Windows desktop with Windows Terminal installed.',
      es: 'Escritorio Windows con Windows Terminal instalado.',
    },
    platforms: {
      windows: { en: 'Get-Host  # confirm profile shell', es: 'Get-Host  # confirmar shell del perfil' },
      linux: { en: 'Use your desktop terminal profiles analogously.', es: 'Usa perfiles de terminal de escritorio de forma análoga.' },
      termux: { en: 'Organize sessions/habits on phone as your “profiles.”', es: 'Organiza sesiones/hábitos en el teléfono como tus “perfiles.”' },
    },
    breakdown: [
      { part: 'profile', meaning: { en: 'shell identity per tab', es: 'identidad de shell por pestaña' } },
      { part: 'cwd', meaning: { en: 'starting folder discipline', es: 'disciplina de carpeta de inicio' } },
    ],
    example: 'Get-Host',
    expectedOutput: 'Name             : ConsoleHost',
    mistakes: [{ en: 'One messy profile for everything forever.', es: 'Un perfil caótico para todo para siempre.' }],
    practice: {
      prompt: { en: 'Confirm the host with Get-Host', es: 'Confirma el host con Get-Host' },
      accept: ['Get-Host', 'get-host'],
      output: 'Name             : ConsoleHost',
      hint: { en: 'Get-Host', es: 'Get-Host' },
    },
    check: {
      question: { en: 'A good workspace starts with…', es: 'Un buen workspace empieza con…' },
      choices: [
        { en: 'Deleting PATH', es: 'Borrar PATH' },
        { en: 'Clear profiles and knowing which shell you are in', es: 'Perfiles claros y saber en qué shell estás' },
        { en: 'Sharing private keys', es: 'Compartir claves privadas' },
      ],
      answer: 1,
    },
  },
  {
    id: 't18-github-site',
    track: 18,
    icon: '02',
    minutes: 12,
    xp: 70,
    title: { en: 'Capstone: GitHub-hosted site flow', es: 'Capstone: flujo de sitio en GitHub' },
    subtitle: { en: 'repo → commit → remote', es: 'repo → commit → remoto' },
    what: {
      en: 'Practice the skeleton of shipping a static site: status clean, commit message clear, remote visible — Pages comes after the Git hygiene is real.',
      es: 'Practica el esqueleto de publicar un sitio estático: status limpio, mensaje claro, remoto visible — Pages viene después de higiene Git real.',
    },
    why: {
      en: 'Product pages and docs are how ForgeFront ships in public.',
      es: 'Las product pages y docs son cómo ForgeFront publica.',
    },
    where: {
      en: 'A Git repo linked to GitHub.',
      es: 'Un repo Git ligado a GitHub.',
    },
    platforms: {
      windows: { en: 'git status ; git remote -v', es: 'git status ; git remote -v' },
      linux: { en: 'git status ; git remote -v', es: 'git status ; git remote -v' },
      termux: { en: 'Same Git flow on phone.', es: 'Mismo flujo Git en el teléfono.' },
    },
    breakdown: [
      { part: 'git status', meaning: { en: 'know local state', es: 'conocer estado local' } },
      { part: 'git remote -v', meaning: { en: 'confirm where push goes', es: 'confirmar a dónde va el push' } },
    ],
    example: 'git remote -v',
    expectedOutput: 'origin  https://github.com/you/site.git (fetch)',
    mistakes: [{ en: 'Force-pushing over teammates to “make Pages work.”', es: 'Force-push sobre compañeros para “hacer que Pages funcione.”' }],
    practice: {
      prompt: { en: 'Show remotes for the site repo', es: 'Muestra remotos del repo del sitio' },
      accept: ['git remote -v', 'git remote --verbose'],
      output: 'origin  https://github.com/you/site.git (fetch)',
      hint: { en: 'git remote -v', es: 'git remote -v' },
    },
    check: {
      question: { en: 'Before enabling Pages you need…', es: 'Antes de activar Pages necesitas…' },
      choices: [
        { en: 'A broken local history on purpose', es: 'Un historial local roto a propósito' },
        { en: 'Solid Git commits and a correct remote', es: 'Commits Git sólidos y un remoto correcto' },
        { en: 'Private keys in the repo', es: 'Claves privadas en el repo' },
      ],
      answer: 1,
    },
  },
  {
    id: 't18-backup',
    track: 18,
    icon: '03',
    minutes: 12,
    xp: 70,
    title: { en: 'Capstone: backup habit', es: 'Capstone: hábito de respaldo' },
    subtitle: { en: 'copy → verify → schedule mindset', es: 'copiar → verificar → mentalidad de horario' },
    what: {
      en: 'A backup is not a feeling — it is a copy you can restore. List destination, copy, then verify the files exist.',
      es: 'Un respaldo no es un sentimiento — es una copia que puedes restaurar. Lista destino, copia, verifica que existan.',
    },
    why: {
      en: 'Security and ops fail without recovery paths.',
      es: 'Seguridad y ops fallan sin caminos de recuperación.',
    },
    where: {
      en: 'Local disks, external drives, or remote scp — always verify.',
      es: 'Discos locales, externos o scp remoto — siempre verifica.',
    },
    platforms: {
      windows: { en: 'Copy-Item -Recurse .\\project .\\backup\\project ; Get-ChildItem .\\backup\\project', es: 'Copy-Item -Recurse .\\project .\\backup\\project ; Get-ChildItem .\\backup\\project' },
      linux: { en: 'cp -r project backup/project ; ls backup/project', es: 'cp -r project backup/project ; ls backup/project' },
      termux: { en: 'cp -r project backup/project ; ls backup/project', es: 'cp -r project backup/project ; ls backup/project' },
    },
    breakdown: [
      { part: 'copy', meaning: { en: 'duplicate data', es: 'duplicar datos' } },
      { part: 'verify', meaning: { en: 'confirm the copy', es: 'confirmar la copia' } },
    ],
    example: 'ls backup/project',
    expectedOutput: 'README.md\nsrc',
    mistakes: [{ en: 'Only backup when something already broke.', es: 'Solo respaldar cuando algo ya se rompió.' }],
    practice: {
      prompt: { en: 'Verify a backup folder listing: ls backup/project', es: 'Verifica listado de respaldo: ls backup/project' },
      accept: [
        'ls backup/project',
        'dir backup\\project',
        'Get-ChildItem backup\\project',
        'Get-ChildItem backup/project',
      ],
      output: 'README.md\nsrc',
      hint: { en: 'ls backup/project', es: 'ls backup/project' },
    },
    check: {
      question: { en: 'A backup is complete when…', es: 'Un respaldo está completo cuando…' },
      choices: [
        { en: 'You intended to copy someday', es: 'Tenías la intención de copiar algún día' },
        { en: 'You can restore from a verified copy', es: 'Puedes restaurar desde una copia verificada' },
        { en: 'You deleted the original first', es: 'Borraste el original primero' },
      ],
      answer: 1,
    },
  },
  {
    id: 't18-diag',
    track: 18,
    icon: '04',
    minutes: 12,
    xp: 70,
    title: { en: 'Capstone: diagnostic report', es: 'Capstone: informe de diagnóstico' },
    subtitle: { en: 'identity + disk + connectivity', es: 'identidad + disco + conectividad' },
    what: {
      en: 'Collect a minimal operator report: who you are, disk pressure, and a connectivity check — then save it.',
      es: 'Reúne un informe mínimo de operador: quién eres, presión de disco y conectividad — luego guárdalo.',
    },
    why: {
      en: 'Support tickets with evidence close faster.',
      es: 'Los tickets de soporte con evidencia cierran más rápido.',
    },
    where: {
      en: 'Any machine you administer.',
      es: 'Cualquier máquina que administras.',
    },
    platforms: {
      windows: { en: 'whoami ; Get-PSDrive ; Test-Connection 1.1.1.1 -Count 1', es: 'whoami ; Get-PSDrive ; Test-Connection 1.1.1.1 -Count 1' },
      linux: { en: 'whoami ; df -h ; ping -c 1 1.1.1.1', es: 'whoami ; df -h ; ping -c 1 1.1.1.1' },
      termux: { en: 'whoami ; df -h ; ping -c 1 1.1.1.1', es: 'whoami ; df -h ; ping -c 1 1.1.1.1' },
    },
    breakdown: [
      { part: 'whoami', meaning: { en: 'identity', es: 'identidad' } },
      { part: 'df / Get-PSDrive', meaning: { en: 'storage', es: 'almacenamiento' } },
      { part: 'ping / Test-Connection', meaning: { en: 'network pulse', es: 'pulso de red' } },
    ],
    example: 'whoami',
    expectedOutput: 'justi',
    mistakes: [{ en: 'Reports with screenshots of secrets.', es: 'Informes con capturas de secretos.' }],
    practice: {
      prompt: { en: 'Start the report with whoami', es: 'Empieza el informe con whoami' },
      accept: ['whoami'],
      output: 'justi',
      hint: { en: 'whoami', es: 'whoami' },
    },
    check: {
      question: { en: 'A diagnostic report should include…', es: 'Un informe de diagnóstico debería incluir…' },
      choices: [
        { en: 'Only vibes', es: 'Solo vibes' },
        { en: 'Evidence: identity, resources, connectivity', es: 'Evidencia: identidad, recursos, conectividad' },
        { en: 'Private keys in plaintext', es: 'Claves privadas en texto plano' },
      ],
      answer: 1,
    },
  },
  {
    id: 't18-final',
    track: 18,
    icon: '05',
    minutes: 15,
    xp: 80,
    title: { en: 'Final operator mission', es: 'Misión final de operador' },
    subtitle: { en: 'Navigate, inspect, leave no mess', es: 'Navega, inspecciona, no dejes desorden' },
    what: {
      en: 'Operate like a pro: know where you are, list before you change, prefer safe tools, exit clean. This is the Terminal Forge operator standard.',
      es: 'Opera como pro: sabe dónde estás, lista antes de cambiar, prefiere herramientas seguras, sal limpio. Este es el estándar de operador de Terminal Forge.',
    },
    why: {
      en: 'The inventory flagship is judged by whether learners can drive machines without drama.',
      es: 'La insignia del inventario se juzga por si los learners pueden conducir máquinas sin drama.',
    },
    where: {
      en: 'Simulated lab here; real machines with the same habits.',
      es: 'Lab simulado aquí; máquinas reales con los mismos hábitos.',
    },
    platforms: {
      windows: {
        en: 'Get-Location (PowerShell) / pwd (WSL). echo %cd% is cmd-only — not PowerShell.',
        es: 'Get-Location (PowerShell) / pwd (WSL). echo %cd% es solo cmd — no PowerShell.',
      },
      linux: { en: 'pwd ; ls ; exit', es: 'pwd ; ls ; exit' },
      termux: { en: 'pwd ; ls ; exit', es: 'pwd ; ls ; exit' },
    },
    breakdown: [
      { part: 'pwd', meaning: { en: 'where am I', es: 'dónde estoy' } },
      { part: 'ls', meaning: { en: 'what is here', es: 'qué hay aquí' } },
      { part: 'exit', meaning: { en: 'leave clean', es: 'salir limpio' } },
    ],
    example: 'pwd',
    expectedOutput: '/home/justi',
    mistakes: [
      { en: 'Calling yourself done after watching videos without practice.', es: 'Decirte listo tras ver videos sin práctica.' },
      {
        en: 'echo %cd% works in cmd.exe only — use Get-Location or pwd elsewhere.',
        es: 'echo %cd% funciona solo en cmd.exe — usa Get-Location o pwd en el resto.',
      },
    ],
    practice: {
      prompt: { en: 'Prove location awareness with pwd', es: 'Prueba conciencia de ubicación con pwd' },
      accept: ['pwd', 'Get-Location'],
      output: '/home/justi',
      hint: { en: 'pwd', es: 'pwd' },
    },
    check: {
      question: { en: 'Terminal Forge operator standard…', es: 'Estándar de operador Terminal Forge…' },
      choices: [
        { en: 'Paste anything from the internet', es: 'Pegar cualquier cosa de internet' },
        { en: 'Know where you are, list first, change carefully, exit clean', es: 'Saber dónde estás, listar primero, cambiar con cuidado, salir limpio' },
        { en: 'Disable all safety checks', es: 'Desactivar todas las comprobaciones de seguridad' },
      ],
      answer: 1,
    },
  },
];
