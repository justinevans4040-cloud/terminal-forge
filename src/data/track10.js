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
    reference: [
      {
        name: 'git',
        example: 'git --version',
        purpose: {
          en: 'Git tracks changes to files over time so you can save checkpoints, compare, and recover.',
          es: 'Git rastrea cambios en archivos en el tiempo para guardar puntos, comparar y recuperar.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Stream movies', es: 'Transmitir películas' },
        { en: 'Track file history and checkpoints', es: 'Rastrear historial y puntos de archivos' },
        { en: 'Replace your keyboard', es: 'Reemplazar tu teclado' },
      ],
      answer: 1,
      explain: {
        en: 'Git is version control: commits are checkpoints you can compare and roll back to.',
        es: 'Git es control de versiones: los commits son puntos que puedes comparar y recuperar.',
      },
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
    reference: [
      {
        name: 'git',
        example: 'git status',
        purpose: {
          en: 'git init starts tracking in a folder. git status shows what changed and what is staged.',
          es: 'git init empieza a rastrear en una carpeta. git status muestra qué cambió y qué está en stage.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Your Wi‑Fi password', es: 'Tu contraseña Wi‑Fi' },
        { en: 'What changed and what is staged', es: 'Qué cambió y qué está en stage' },
        { en: 'GPU temperature only', es: 'Solo temperatura de GPU' },
      ],
      answer: 1,
      explain: {
        en: 'status summarizes branch, staged edits, unstaged edits, and untracked files.',
        es: 'status resume rama, cambios en stage, sin stage y archivos sin rastrear.',
      },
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
    reference: [
      {
        name: 'git',
        example: 'git commit -m "Add login page"',
        purpose: {
          en: 'git add stages changes. git commit -m "message" saves a checkpoint with a short note.',
          es: 'git add pone cambios en stage. git commit -m "mensaje" guarda un punto con una nota corta.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Deleted from GitHub forever automatically', es: 'Borrados de GitHub para siempre automáticamente' },
        { en: 'Included in the next commit', es: 'Incluidos en el próximo commit' },
        { en: 'Converted to wallpaper', es: 'Convertidos en fondo' },
      ],
      answer: 1,
      explain: {
        en: 'The index (staging area) holds what will be snapshotted on the next commit.',
        es: 'El índice (staging) guarda lo que irá al siguiente commit.',
      },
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
    reference: [
      {
        name: 'git',
        example: 'git switch -c feature/login',
        purpose: {
          en: 'Branches let you try work without disturbing the main line. Create, switch, then merge when ready.',
          es: 'Las ramas dejan probar trabajo sin molestar la línea principal. Crea, cambia, luego merge cuando esté listo.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Increase mouse DPI', es: 'Subir DPI del ratón' },
        { en: 'Isolate work from the main line', es: 'Aislar trabajo de la línea principal' },
        { en: 'Delete PATH permanently', es: 'Borrar PATH para siempre' },
      ],
      answer: 1,
      explain: {
        en: 'Branches point at commits; switching branches changes which line of history you extend.',
        es: 'Las ramas apuntan a commits; cambiar de rama cambia qué línea de historial extiendes.',
      },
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
    reference: [
      {
        name: 'git',
        example: 'git remote -v',
        purpose: {
          en: 'A remote is another copy of the repo (often GitHub). push sends commits; pull brings updates.',
          es: 'Un remoto es otra copia del repo (a menudo GitHub). push envía commits; pull trae actualizaciones.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Formats your SSD', es: 'Formatea tu SSD' },
        { en: 'Sends your commits to a remote', es: 'Envía tus commits a un remoto' },
        { en: 'Changes keyboard layout only', es: 'Solo cambia el layout del teclado' },
      ],
      answer: 1,
      explain: {
        en: 'push uploads local commits to a remote; pull downloads and merges remote work (often after fetch).',
        es: 'push sube commits locales al remoto; pull baja e integra trabajo remoto (a menudo tras fetch).',
      },
    },
  },
  {
    id: 't10-clone',
    track: 10,
    icon: '06',
    minutes: 11,
    xp: 58,
    title: { en: 'Clone an existing repo', es: 'Clonar un repo existente' },
    subtitle: { en: 'git clone <url>', es: 'git clone <url>' },
    what: {
      en: 'git clone copies a remote repository (for example on GitHub) into a new folder with history.',
      es: 'git clone copia un repositorio remoto (por ejemplo en GitHub) en una carpeta nueva con historial.',
    },
    why: {
      en: 'You start from the team’s project instead of rebuilding files by hand.',
      es: 'Empiezas desde el proyecto del equipo en vez de rehacer archivos a mano.',
    },
    where: {
      en: 'After Git is installed and you have read access to the remote URL.',
      es: 'Cuando Git está instalado y tienes acceso de lectura a la URL remota.',
    },
    platforms: {
      windows: { en: 'git clone https://github.com/you/app.git', es: 'git clone https://github.com/you/app.git' },
      linux: { en: 'git clone https://github.com/you/app.git', es: 'git clone https://github.com/you/app.git' },
      termux: { en: 'Same; use a PAT or SSH URL when the repo is private.', es: 'Igual; usa PAT o URL SSH si el repo es privado.' },
    },
    breakdown: [
      { part: 'git clone', meaning: { en: 'download copy + history', es: 'descargar copia + historial' } },
      { part: 'URL', meaning: { en: 'where the remote lives', es: 'dónde vive el remoto' } },
    ],
    example: 'git clone https://github.com/you/demo.git',
    reference: [
      {
        name: 'git',
        example: 'git clone https://github.com/you/demo.git',
        purpose: {
          en: 'git clone copies a remote repository (for example on GitHub) into a new folder with history.',
          es: 'git clone copia un repositorio remoto (por ejemplo en GitHub) en una carpeta nueva con historial.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: "Cloning into 'demo'...\n done.",
    mistakes: [{ en: 'Cloning into a folder that already has uncommitted work you care about.', es: 'Clonar dentro de una carpeta que ya tiene trabajo sin commit que importa.' }],
    practice: {
      prompt: { en: 'Clone https://github.com/you/demo.git into demo', es: 'Clona https://github.com/you/demo.git en demo' },
      accept: ['git clone https://github.com/you/demo.git demo', 'git clone https://github.com/you/demo.git'],
      output: "Cloning into 'demo'...\n done.",
      hint: { en: 'git clone https://github.com/you/demo.git demo', es: 'git clone https://github.com/you/demo.git demo' },
    },
    check: {
      question: { en: 'git clone mainly…', es: 'git clone principalmente…' },
      choices: [
        { en: 'Erases the remote repository', es: 'Borra el repositorio remoto' },
        { en: 'Changes your BIOS settings', es: 'Cambia la configuración del BIOS' },
        { en: 'Creates a local copy with history from a remote', es: 'Crea una copia local con historial desde un remoto' },
      ],
      answer: 2,
      explain: {
        en: 'clone fetches objects and checks out a working tree; it does not delete the server repo.',
        es: 'clone trae objetos y deja un working tree; no borra el repo del servidor.',
      },
    },
  },
  {
    id: 't10-log-diff',
    track: 10,
    icon: '07',
    minutes: 12,
    xp: 60,
    title: { en: 'History and diffs', es: 'Historial y diffs' },
    subtitle: { en: 'git log --oneline / git diff', es: 'git log --oneline / git diff' },
    what: {
      en: 'git log --oneline lists compact commits. git diff shows line changes between working tree, stage, and HEAD.',
      es: 'git log --oneline lista commits compactos. git diff muestra cambios de línea entre working tree, stage y HEAD.',
    },
    why: {
      en: 'Review before you commit and debug when something broke “yesterday”.',
      es: 'Revisa antes de commit y depura cuando algo se rompió “ayer”.',
    },
    where: {
      en: 'Inside any repository with at least one commit (or pending edits).',
      es: 'Dentro de cualquier repo con al menos un commit (o cambios pendientes).',
    },
    platforms: {
      windows: { en: 'git log --oneline -5', es: 'git log --oneline -5' },
      linux: { en: 'git log --oneline', es: 'git log --oneline' },
      termux: { en: 'Same; pipe to less if the log is long.', es: 'Igual; tubería a less si el log es largo.' },
    },
    breakdown: [
      { part: 'git log --oneline', meaning: { en: 'short commit list', es: 'lista corta de commits' } },
      { part: 'git diff', meaning: { en: 'unstaged edits vs index/HEAD', es: 'cambios sin stage vs índice/HEAD' } },
    ],
    example: 'git log --oneline',
    reference: [
      {
        name: 'git',
        example: 'git log --oneline',
        purpose: {
          en: 'git log --oneline lists compact commits. git diff shows line changes between working tree, stage, and HEAD.',
          es: 'git log --oneline lista commits compactos. git diff muestra cambios de línea entre working tree, stage y HEAD.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'a1b2c3d Add readme\n9f8e7d6 Initial commit',
    mistakes: [{ en: 'Committing without reading diff — surprises in review.', es: 'Commitear sin leer diff — sorpresas en la revisión.' }],
    practice: {
      prompt: { en: 'Show compact commit history', es: 'Muestra historial compacto de commits' },
      accept: ['git log --oneline', 'git log --oneline -5'],
      output: 'a1b2c3d Add readme\n9f8e7d6 Initial commit',
      hint: { en: 'git log --oneline', es: 'git log --oneline' },
    },
    check: {
      question: { en: 'git diff (no flags) usually shows…', es: 'git diff (sin flags) suele mostrar…' },
      choices: [
        { en: 'Only remote branch names', es: 'Solo nombres de ramas remotas' },
        { en: 'Your monitor brightness curve', es: 'La curva de brillo del monitor' },
        { en: 'Changes in the working tree not yet staged', es: 'Cambios en el working tree aún sin stage' },
      ],
      answer: 2,
      explain: {
        en: 'Plain diff compares working files to the index (or HEAD when unstaged); --cached shows staged edits.',
        es: 'diff simple compara archivos de trabajo con el índice (o HEAD); --cached muestra lo en stage.',
      },
    },
  },
  {
    id: 't10-restore-revert',
    track: 10,
    icon: '08',
    minutes: 11,
    xp: 58,
    title: { en: 'Restore and undo paths', es: 'Restaurar y deshacer caminos' },
    subtitle: { en: 'git restore / git revert ideas', es: 'git restore / ideas de git revert' },
    what: {
      en: 'git restore discards local edits (or unstages). git revert (real Git) adds a new commit that undoes an old one.',
      es: 'git restore descarta cambios locales (o quita del stage). git revert (Git real) añade un commit nuevo que deshace uno viejo.',
    },
    why: {
      en: 'Mistakes happen; Git separates “throw away my edit” from “undo a published commit safely”.',
      es: 'Los errores pasan; Git separa “tirar mi cambio” de “deshacer un commit publicado con seguridad”.',
    },
    where: {
      en: 'Local repo before sharing, or team policy for revert on shared history.',
      es: 'Repo local antes de compartir, o política del equipo para revert en historial compartido.',
    },
    platforms: {
      windows: { en: 'git restore file.txt', es: 'git restore file.txt' },
      linux: { en: 'git restore --staged file.txt', es: 'git restore --staged file.txt' },
      termux: { en: 'Same; double-check the path before restoring.', es: 'Igual; revisa la ruta antes de restaurar.' },
    },
    breakdown: [
      { part: 'git restore', meaning: { en: 'reset working tree or unstaged', es: 'reinicia working tree o unstaged' } },
      { part: 'git revert', meaning: { en: 'new commit that backs out an old one', es: 'commit nuevo que deshace uno antiguo' } },
    ],
    example: 'git restore notes.txt',
    reference: [
      {
        name: 'git',
        example: 'git restore notes.txt',
        purpose: {
          en: 'git restore discards local edits (or unstages). git revert (real Git) adds a new commit that undoes an old one.',
          es: 'git restore descarta cambios locales (o quita del stage). git revert (Git real) añade un commit nuevo que deshace uno viejo.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(file notes.txt matches last commit)',
    mistakes: [{ en: 'Using restore on files you still need — copy elsewhere first.', es: 'Usar restore en archivos que aún necesitas — copia antes en otro sitio.' }],
    practice: {
      prompt: { en: 'Discard local edits to notes.txt', es: 'Descarta cambios locales en notes.txt' },
      accept: ['git restore notes.txt', 'git checkout -- notes.txt'],
      output: '(file notes.txt matches last commit)',
      hint: { en: 'git restore notes.txt', es: 'git restore notes.txt' },
    },
    check: {
      question: { en: 'git restore file.txt without --staged mostly…', es: 'git restore file.txt sin --staged sobre todo…' },
      choices: [
        { en: 'Deletes the remote named origin', es: 'Borra el remoto llamado origin' },
        { en: 'Reinstalls the Linux kernel', es: 'Reinstala el kernel de Linux' },
        { en: 'Replaces the working copy with the last staged/committed version', es: 'Reemplaza la copia de trabajo con la última versión en stage/commit' },
      ],
      answer: 2,
      explain: {
        en: 'restore rewinds your editor changes; revert is for undoing commits already in shared history.',
        es: 'restore rebobina cambios del editor; revert sirve para deshacer commits ya compartidos.',
      },
    },
  },
  {
    id: 't10-gitignore',
    track: 10,
    icon: '09',
    minutes: 10,
    xp: 55,
    title: { en: 'Ignore files with .gitignore', es: 'Ignorar archivos con .gitignore' },
    subtitle: { en: 'secrets and build junk', es: 'secretos y basura de build' },
    what: {
      en: '.gitignore lists patterns Git should skip so logs, caches, and .env files never get staged.',
      es: '.gitignore lista patrones que Git omite para que logs, cachés y .env no entren al stage.',
    },
    why: {
      en: 'One leaked API key in a commit can outlive the delete button on GitHub.',
      es: 'Una API key filtrada en un commit puede sobrevivir al botón borrar en GitHub.',
    },
    where: {
      en: 'Repo root .gitignore; tools like git status still mention ignored untracked files only when forced.',
      es: 'Raíz del repo en .gitignore; git status solo muestra ignorados con flags especiales.',
    },
    platforms: {
      windows: { en: 'echo .env>>.gitignore', es: 'echo .env>>.gitignore' },
      linux: { en: '*.log in .gitignore', es: '*.log en .gitignore' },
      termux: { en: 'Same patterns as desktop Git.', es: 'Mismos patrones que Git de escritorio.' },
    },
    breakdown: [
      { part: '.gitignore', meaning: { en: 'ignore rules file', es: 'archivo de reglas ignore' } },
      { part: '*.log', meaning: { en: 'wildcard pattern', es: 'patrón comodín' } },
    ],
    example: 'git status',
    reference: [
      {
        name: 'git',
        example: 'git status',
        purpose: {
          en: '.gitignore lists patterns Git should skip so logs, caches, and .env files never get staged.',
          es: '.gitignore lista patrones que Git omite para que logs, cachés y .env no entren al stage.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'nothing to commit (secrets.log is ignored)',
    mistakes: [{ en: 'Committing .env “just once” — history keeps it.', es: 'Commitear .env “solo una vez” — el historial lo guarda.' }],
    practice: {
      prompt: { en: 'Check status; secrets.log should stay ignored', es: 'Revisa status; secrets.log debe quedar ignorado' },
      accept: ['git status', 'git status -sb'],
      output: 'On branch main\nnothing to commit, working tree clean',
      hint: { en: 'git status', es: 'git status' },
    },
    check: {
      question: { en: 'A tracked pattern in .gitignore means git add…', es: 'Un patrón en .gitignore significa que git add…' },
      choices: [
        { en: 'Always uploads to the cloud instantly', es: 'Siempre sube a la nube al instante' },
        { en: 'Skips matching files unless you force-add', es: 'Omite archivos que coinciden salvo que forces add' },
        { en: 'Encrypts your monitor', es: 'Cifra tu monitor' },
      ],
      answer: 1,
      explain: {
        en: 'Ignored paths stay out of the index; use git add -f only when you truly intend to track them.',
        es: 'Las rutas ignoradas no entran al índice; usa git add -f solo si de verdad quieres rastrearlas.',
      },
    },
  },
  {
    id: 't10-merge-conflict',
    track: 10,
    icon: '10',
    minutes: 13,
    xp: 62,
    title: { en: 'Merge conflict basics', es: 'Bases de conflicto de merge' },
    subtitle: { en: 'markers and resolution', es: 'marcadores y resolución' },
    what: {
      en: 'When two branches edit the same lines, merge stops with conflict markers <<<<<<< ======= >>>>>>> in files.',
      es: 'Cuando dos ramas editan las mismas líneas, merge se detiene con marcadores <<<<<<< ======= >>>>>>> en archivos.',
    },
    why: {
      en: 'Git will not guess your intent — you choose the final text, then commit the merge.',
      es: 'Git no adivina tu intención — eliges el texto final y luego commit del merge.',
    },
    where: {
      en: 'Local merges (git merge feature) or pulls that include divergent commits.',
      es: 'Merges locales (git merge feature) o pulls con commits divergentes.',
    },
    platforms: {
      windows: { en: 'git merge feature ; edit file ; git add ; git commit', es: 'git merge feature ; editar ; git add ; git commit' },
      linux: { en: 'same workflow', es: 'mismo flujo' },
      termux: { en: 'Use a small editor; resolve before pushing.', es: 'Usa un editor pequeño; resuelve antes del push.' },
    },
    breakdown: [
      { part: '<<<<<<<', meaning: { en: 'your side of conflict', es: 'tu lado del conflicto' } },
      { part: '>>>>>>>', meaning: { en: 'incoming branch side', es: 'lado de la rama entrante' } },
    ],
    example: 'git merge feature',
    reference: [
      {
        name: 'git',
        example: 'git merge feature',
        purpose: {
          en: 'When two branches edit the same lines, merge stops with conflict markers <<<<<<< ======= >>>>>>> in files.',
          es: 'Cuando dos ramas editan las mismas líneas, merge se detiene con marcadores <<<<<<< ======= >>>>>>> en archivos.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Automatic merge failed; fix conflicts and then commit the result.',
    mistakes: [{ en: 'Committing with conflict markers still inside the file.', es: 'Commitear con marcadores de conflicto aún dentro del archivo.' }],
    practice: {
      prompt: { en: 'Try merging branch feature (expect conflict)', es: 'Intenta fusionar la rama feature (espera conflicto)' },
      accept: ['git merge feature', 'git merge feature/'],
      output: 'Automatic merge failed; fix conflicts and then commit the result.',
      hint: { en: 'git merge feature', es: 'git merge feature' },
    },
    check: {
      question: { en: 'After a merge conflict, your next safe step is usually…', es: 'Tras un conflicto de merge, tu siguiente paso seguro suele ser…' },
      choices: [
        { en: 'Delete the .git folder', es: 'Borrar la carpeta .git' },
        { en: 'Power off the router', es: 'Apagar el router' },
        { en: 'Edit files to remove markers, git add, then commit', es: 'Editar archivos, quitar marcadores, git add y commit' },
      ],
      answer: 2,
      explain: {
        en: 'Resolve content, stage the fixed paths, and commit completes the merge.',
        es: 'Resuelve el contenido, pon en stage las rutas arregladas y el commit termina el merge.',
      },
    },
  },
  {
    id: 't10-pull-sync',
    track: 10,
    icon: '11',
    minutes: 11,
    xp: 58,
    title: { en: 'Pull and stay in sync', es: 'Pull y mantenerse en sync' },
    subtitle: { en: 'origin / upstream vocabulary', es: 'vocabulario origin / upstream' },
    what: {
      en: 'origin is the default remote name. pull fetches and merges remote work; upstream often means the branch you track on the server.',
      es: 'origin es el nombre remoto por defecto. pull trae y fusiona trabajo remoto; upstream suele ser la rama que rastreas en el servidor.',
    },
    why: {
      en: 'Shared repos move forward daily — pull before you push to avoid nasty surprises.',
      es: 'Los repos compartidos avanzan cada día — pull antes de push para evitar sorpresas feas.',
    },
    where: {
      en: 'Team repos on GitHub/GitLab after git remote add origin …',
      es: 'Repos de equipo en GitHub/GitLab tras git remote add origin …',
    },
    platforms: {
      windows: { en: 'git pull origin main', es: 'git pull origin main' },
      linux: { en: 'git pull --rebase (team policy)', es: 'git pull --rebase (política del equipo)' },
      termux: { en: 'git pull over SSH or HTTPS PAT', es: 'git pull por SSH o PAT HTTPS' },
    },
    breakdown: [
      { part: 'origin', meaning: { en: 'nickname for your main remote', es: 'apodo de tu remoto principal' } },
      { part: 'upstream', meaning: { en: 'remote branch your local branch tracks', es: 'rama remota que tu rama local rastrea' } },
    ],
    example: 'git pull origin main',
    reference: [
      {
        name: 'git',
        example: 'git pull origin main',
        purpose: {
          en: 'origin is the default remote name. pull fetches and merges remote work; upstream often means the branch you track on the server.',
          es: 'origin es el nombre remoto por defecto. pull trae y fusiona trabajo remoto; upstream suele ser la rama que rastreas en el servidor.',
        },
        syntax: {
          en: 'git [options] [arguments]',
          es: 'git [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) Already up to date.',
    mistakes: [{ en: 'Pushing without pulling on active shared branches.', es: 'Push sin pull en ramas compartidas activas.' }],
    practice: {
      prompt: { en: 'Pull latest from origin main', es: 'Haz pull de lo último desde origin main' },
      accept: ['git pull origin main', 'git pull'],
      output: '(simulated) Already up to date.',
      hint: { en: 'git pull origin main', es: 'git pull origin main' },
    },
    check: {
      question: { en: 'In Git vocabulary, origin usually names…', es: 'En vocabulario Git, origin suele nombrar…' },
      choices: [
        { en: 'The CPU fan speed profile', es: 'El perfil de velocidad del ventilador CPU' },
        { en: 'A hidden Windows registry hive', es: 'Una colmena oculta del registro de Windows' },
        { en: 'Your default configured remote', es: 'Tu remoto configurado por defecto' },
      ],
      answer: 2,
      explain: {
        en: 'origin points at where you cloned from; upstream is the remote-tracking branch (e.g. origin/main).',
        es: 'origin apunta de dónde clonaste; upstream es la rama de seguimiento remoto (p. ej. origin/main).',
      },
    },
  },
];
