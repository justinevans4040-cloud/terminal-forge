/** Track 10 — Git and GitHub (product bible) */
export const TRACK10 = [
  {
    id: 't10-what-git',
    track: 10,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'What Git is for', es: 'Para qué sirve Git' },
    subtitle: { en: 'Version control, not a chat app', es: 'Control de versiones, no un chat' },
    what: {
      en: 'Git tracks changes to files over time so you can save checkpoints, compare, and recover.',
      es: 'Git rastrea cambios en archivos en el tiempo para guardar puntos, comparar y recuperar.',
    },
    why: {
      en: 'Every serious product workflow uses version control. Guessing over copies of “final-final” folders does not scale.',
      es: 'Todo flujo serio de producto usa control de versiones. Adivinar entre carpetas “final-final” no escala.',
    },
    where: {
      en: 'Any machine with Git installed. GitHub is a popular remote host.',
      es: 'Cualquier máquina con Git. GitHub es un remoto popular.',
    },
    platforms: {
      windows: { en: 'git --version after winget/install', es: 'git --version tras winget/instalación' },
      linux: { en: 'git --version', es: 'git --version' },
      termux: { en: 'git --version after pkg install git', es: 'git --version tras pkg install git' },
    },
    breakdown: [
      { part: 'repository', meaning: { en: 'a project folder tracked by Git', es: 'carpeta de proyecto rastreada por Git' } },
      { part: 'commit', meaning: { en: 'a saved checkpoint with a message', es: 'un punto guardado con mensaje' } },
    ],
    example: 'git --version',
    expectedOutput: 'git version 2.45.0',
    mistakes: [{ en: 'Thinking Git automatically uploads to GitHub without a remote.', es: 'Pensar que Git sube solo a GitHub sin remoto.' }],
    practice: {
      prompt: { en: 'Confirm Git with git --version', es: 'Confirma Git con git --version' },
      accept: ['git --version', 'git -v'],
      output: 'git version 2.45.0',
      hint: { en: 'git --version', es: 'git --version' },
    },
    check: {
      question: { en: 'Git’s main job is…', es: 'El trabajo principal de Git es…' },
      choices: [
        { en: 'Track file history and checkpoints', es: 'Rastrear historial y puntos de archivos' },
        { en: 'Stream movies', es: 'Transmitir películas' },
        { en: 'Replace your keyboard', es: 'Reemplazar tu teclado' },
      ],
      answer: 0,
    },
  },
  {
    id: 't10-init-status',
    track: 10,
    icon: '02',
    minutes: 10,
    xp: 55,
    title: { en: 'Create a repo and check status', es: 'Crear un repo y ver status' },
    subtitle: { en: 'git init / git status', es: 'git init / git status' },
    what: {
      en: 'git init starts tracking in a folder. git status shows what changed and what is staged.',
      es: 'git init empieza a rastrear en una carpeta. git status muestra qué cambió y qué está en stage.',
    },
    why: {
      en: 'Status is your map before every commit.',
      es: 'Status es tu mapa antes de cada commit.',
    },
    where: {
      en: 'Inside a project folder on any OS with Git.',
      es: 'Dentro de una carpeta de proyecto en cualquier SO con Git.',
    },
    platforms: {
      windows: { en: 'git init ; git status', es: 'git init ; git status' },
      linux: { en: 'git init ; git status', es: 'git init ; git status' },
      termux: { en: 'git init ; git status', es: 'git init ; git status' },
    },
    breakdown: [
      { part: 'git init', meaning: { en: 'create a new repository here', es: 'crear un repositorio nuevo aquí' } },
      { part: 'git status', meaning: { en: 'show working tree state', es: 'mostrar estado del working tree' } },
    ],
    example: 'git status',
    expectedOutput: 'On branch main\nnothing to commit, working tree clean',
    mistakes: [{ en: 'Running git init in your home folder by accident.', es: 'Ejecutar git init en el home por accidente.' }],
    practice: {
      prompt: { en: 'Check repository status', es: 'Revisa el status del repositorio' },
      accept: ['git status', 'git status -sb'],
      output: 'On branch main\nnothing to commit, working tree clean',
      hint: { en: 'git status', es: 'git status' },
    },
    check: {
      question: { en: 'git status tells you…', es: 'git status te dice…' },
      choices: [
        { en: 'What changed and what is staged', es: 'Qué cambió y qué está en stage' },
        { en: 'Your Wi‑Fi password', es: 'Tu contraseña Wi‑Fi' },
        { en: 'GPU temperature only', es: 'Solo temperatura de GPU' },
      ],
      answer: 0,
    },
  },
  {
    id: 't10-add-commit',
    track: 10,
    icon: '03',
    minutes: 12,
    xp: 60,
    title: { en: 'Stage and commit', es: 'Stage y commit' },
    subtitle: { en: 'git add / git commit -m', es: 'git add / git commit -m' },
    what: {
      en: 'git add stages changes. git commit -m "message" saves a checkpoint with a short note.',
      es: 'git add pone cambios en stage. git commit -m "mensaje" guarda un punto con una nota corta.',
    },
    why: {
      en: 'Small clear commits are how teams review and recover.',
      es: 'Commits pequeños y claros son cómo los equipos revisan y recuperan.',
    },
    where: {
      en: 'Any Git repo. Message style matters more than cleverness.',
      es: 'Cualquier repo Git. El estilo del mensaje importa más que la gracia.',
    },
    platforms: {
      windows: { en: 'git add . ; git commit -m "Add login page"', es: 'git add . ; git commit -m "Add login page"' },
      linux: { en: 'git add . ; git commit -m "Add login page"', es: 'git add . ; git commit -m "Add login page"' },
      termux: { en: 'Same commands after identity is set.', es: 'Mismos comandos tras configurar identidad.' },
    },
    breakdown: [
      { part: 'git add', meaning: { en: 'stage files for the next commit', es: 'poner archivos en stage para el próximo commit' } },
      { part: 'git commit -m', meaning: { en: 'save checkpoint with message', es: 'guardar punto con mensaje' } },
    ],
    example: 'git commit -m "Add login page"',
    expectedOutput: '[main 9f3a1c2] Add login page\n 1 file changed',
    mistakes: [{ en: 'Huge vague commits like “stuff” with fifty unrelated files.', es: 'Commits enormes vagos tipo “cosas” con cincuenta archivos sin relación.' }],
    practice: {
      prompt: { en: 'Make a commit with message Add login page', es: 'Haz un commit con mensaje Add login page' },
      accept: [
        'git commit -m "Add login page"',
        "git commit -m 'Add login page'",
      ],
      output: '[main 9f3a1c2] Add login page\n 1 file changed',
      hint: { en: 'git commit -m "Add login page"', es: 'git commit -m "Add login page"' },
    },
    check: {
      question: { en: 'git add prepares files to be…', es: 'git add prepara archivos para ser…' },
      choices: [
        { en: 'Included in the next commit', es: 'Incluidos en el próximo commit' },
        { en: 'Deleted from GitHub forever automatically', es: 'Borrados de GitHub para siempre automáticamente' },
        { en: 'Converted to wallpaper', es: 'Convertidos en fondo' },
      ],
      answer: 0,
    },
  },
  {
    id: 't10-branch',
    track: 10,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'Branches', es: 'Ramas' },
    subtitle: { en: 'git branch / git switch', es: 'git branch / git switch' },
    what: {
      en: 'Branches let you try work without disturbing the main line. Create, switch, then merge when ready.',
      es: 'Las ramas dejan probar trabajo sin molestar la línea principal. Crea, cambia, luego merge cuando esté listo.',
    },
    why: {
      en: 'Features and fixes stay isolated until they are safe.',
      es: 'Features y fixes quedan aislados hasta que son seguros.',
    },
    where: {
      en: 'Local Git first; remotes come next.',
      es: 'Git local primero; remotos después.',
    },
    platforms: {
      windows: { en: 'git switch -c feature/login', es: 'git switch -c feature/login' },
      linux: { en: 'git switch -c feature/login', es: 'git switch -c feature/login' },
      termux: { en: 'git switch -c feature/login', es: 'git switch -c feature/login' },
    },
    breakdown: [
      { part: 'git switch -c', meaning: { en: 'create and switch to a branch', es: 'crear y cambiar a una rama' } },
      { part: 'feature/login', meaning: { en: 'branch name', es: 'nombre de la rama' } },
    ],
    example: 'git switch -c feature/login',
    expectedOutput: 'Switched to a new branch feature/login',
    mistakes: [{ en: 'Committing experimental work straight to main forever.', es: 'Commitear trabajo experimental directo a main para siempre.' }],
    practice: {
      prompt: { en: 'Create and switch to feature/login', es: 'Crea y cambia a feature/login' },
      accept: [
        'git switch -c feature/login',
        'git checkout -b feature/login',
      ],
      output: 'Switched to a new branch feature/login',
      hint: { en: 'git switch -c feature/login', es: 'git switch -c feature/login' },
    },
    check: {
      question: { en: 'A branch is useful to…', es: 'Una rama es útil para…' },
      choices: [
        { en: 'Isolate work from the main line', es: 'Aislar trabajo de la línea principal' },
        { en: 'Increase mouse DPI', es: 'Subir DPI del ratón' },
        { en: 'Delete PATH permanently', es: 'Borrar PATH para siempre' },
      ],
      answer: 0,
    },
  },
  {
    id: 't10-remote',
    track: 10,
    icon: '05',
    minutes: 12,
    xp: 60,
    title: { en: 'Remotes, push, pull', es: 'Remotos, push, pull' },
    subtitle: { en: 'git remote / push / pull', es: 'git remote / push / pull' },
    what: {
      en: 'A remote is another copy of the repo (often GitHub). push sends commits; pull brings updates.',
      es: 'Un remoto es otra copia del repo (a menudo GitHub). push envía commits; pull trae actualizaciones.',
    },
    why: {
      en: 'Backups, collaboration, and GitHub Pages all need remotes.',
      es: 'Respaldos, colaboración y GitHub Pages necesitan remotos.',
    },
    where: {
      en: 'After a remote URL is added and auth (HTTPS token or SSH) works.',
      es: 'Cuando hay URL remota y auth (token HTTPS o SSH) funciona.',
    },
    platforms: {
      windows: { en: 'git remote -v ; git push -u origin main', es: 'git remote -v ; git push -u origin main' },
      linux: { en: 'git remote -v ; git push -u origin main', es: 'git remote -v ; git push -u origin main' },
      termux: { en: 'Same; SSH keys are common on phone.', es: 'Igual; claves SSH son comunes en el teléfono.' },
    },
    breakdown: [
      { part: 'origin', meaning: { en: 'common remote name', es: 'nombre común del remoto' } },
      { part: 'git push', meaning: { en: 'send local commits to remote', es: 'enviar commits locales al remoto' } },
      { part: 'git pull', meaning: { en: 'fetch and integrate remote updates', es: 'traer e integrar actualizaciones remotas' } },
    ],
    example: 'git remote -v',
    expectedOutput: 'origin  https://github.com/you/project.git (fetch)\norigin  https://github.com/you/project.git (push)',
    mistakes: [{ en: 'Force-pushing to shared main without understanding the blast radius.', es: 'Force-push a main compartido sin entender el radio de daño.' }],
    practice: {
      prompt: { en: 'List remotes with git remote -v', es: 'Lista remotos con git remote -v' },
      accept: ['git remote -v', 'git remote --verbose'],
      output: 'origin  https://github.com/you/project.git (fetch)\norigin  https://github.com/you/project.git (push)',
      hint: { en: 'git remote -v', es: 'git remote -v' },
    },
    check: {
      question: { en: 'git push typically…', es: 'git push típicamente…' },
      choices: [
        { en: 'Sends your commits to a remote', es: 'Envía tus commits a un remoto' },
        { en: 'Formats your SSD', es: 'Formatea tu SSD' },
        { en: 'Changes keyboard layout only', es: 'Solo cambia el layout del teclado' },
      ],
      answer: 0,
    },
  },
];
