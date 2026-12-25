/** Track 17 — Security and Safe Terminal Use (product bible) */
export const TRACK17 = [
  {
    id: 't17-review',
    track: 17,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'Review before you run', es: 'Revisa antes de ejecutar' },
    subtitle: { en: 'Read pasted commands', es: 'Lee comandos pegados' },
    what: {
      en: 'Every command is a decision. Read flags, paths, and destinations before Enter — especially from chat or random sites.',
      es: 'Cada comando es una decisión. Lee banderas, rutas y destinos antes de Enter — sobre todo de chats o sitios al azar.',
    },
    why: {
      en: 'Social engineering loves rushed paste. Flagship operators pause.',
      es: 'La ingeniería social ama el pegado apresurado. Los operadores insignia pausan.',
    },
    where: {
      en: 'Every shell, every OS.',
      es: 'Todo shell, todo SO.',
    },
    platforms: {
      windows: { en: 'Paste into Notepad first when unsure.', es: 'Pega en Notepad primero si dudas.' },
      linux: { en: 'Same habit — read before run.', es: 'Mismo hábito — lee antes de correr.' },
      termux: { en: 'Phone screens tempt haste — still read.', es: 'Las pantallas de teléfono tientan la prisa — igual lee.' },
    },
    breakdown: [
      { part: 'read', meaning: { en: 'understand intent', es: 'entender la intención' } },
      { part: 'run', meaning: { en: 'only after trust', es: 'solo tras confiar' } },
    ],
    example: 'echo "I read this first"',
    reference: [
      {
        name: 'echo',
        example: 'echo "I read this first"',
        purpose: {
          en: 'Every command is a decision. Read flags, paths, and destinations before Enter — especially from chat or random sites.',
          es: 'Cada comando es una decisión. Lee banderas, rutas y destinos antes de Enter — sobre todo de chats o sitios al azar.',
        },
        syntax: {
          en: 'echo [options] [arguments]',
          es: 'echo [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'I read this first',
    mistakes: [{ en: 'curl | sh from unknown URLs.', es: 'curl | sh desde URLs desconocidas.' }],
    practice: {
      prompt: { en: 'Prove the habit: echo "I read this first"', es: 'Prueba el hábito: echo "I read this first"' },
      accept: ['echo "I read this first"', "echo 'I read this first'"],
      output: 'I read this first',
      hint: { en: 'echo "I read this first"', es: 'echo "I read this first"' },
    },
    check: {
      question: { en: 'Best reaction to a random pasted command…', es: 'Mejor reacción a un comando pegado al azar…' },
      choices: [
        { en: 'Run it twice faster', es: 'Correrlo dos veces más rápido' },
        { en: 'Read and understand before running', es: 'Leer y entender antes de ejecutar' },
        { en: 'Email your private key with it', es: 'Enviar tu clave privada con él' },
      ],
      answer: 1,
    },
  },
  {
    id: 't17-secrets',
    track: 17,
    icon: '02',
    minutes: 10,
    xp: 55,
    title: { en: 'Secrets and keys', es: 'Secretos y claves' },
    subtitle: { en: 'Never commit or paste private material', es: 'Nunca commits ni pegues material privado' },
    what: {
      en: 'API tokens, passwords, and private SSH keys are secrets. Keep them out of git, screenshots, and chat.',
      es: 'Tokens API, contraseñas y claves SSH privadas son secretos. Fuera de git, capturas y chat.',
    },
    why: {
      en: 'Leaked secrets become someone else’s admin session.',
      es: 'Los secretos filtrados se vuelven la sesión admin de otra persona.',
    },
    where: {
      en: 'Repos, env files, password managers, CI secrets — not public repos.',
      es: 'Repos, env files, gestores de contraseñas, secretos CI — no repos públicos.',
    },
    platforms: {
      windows: { en: 'Store secrets outside the repo; use env vars carefully.', es: 'Guarda secretos fuera del repo; usa env vars con cuidado.' },
      linux: { en: 'chmod 600 private keys', es: 'chmod 600 claves privadas' },
      termux: { en: 'Same key hygiene on phone storage.', es: 'Misma higiene de claves en almacenamiento del teléfono.' },
    },
    breakdown: [
      { part: 'private key', meaning: { en: 'never share', es: 'nunca compartir' } },
      { part: 'token', meaning: { en: 'treat like a password', es: 'tratar como contraseña' } },
    ],
    example: 'chmod 600 ~/.ssh/id_ed25519',
    reference: [
      {
        name: 'chmod',
        example: 'chmod 600 ~/.ssh/id_ed25519',
        purpose: {
          en: 'API tokens, passwords, and private SSH keys are secrets. Keep them out of git, screenshots, and chat.',
          es: 'Tokens API, contraseñas y claves SSH privadas son secretos. Fuera de git, capturas y chat.',
        },
        syntax: {
          en: 'chmod [options] [arguments]',
          es: 'chmod [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [{ en: 'git add . without checking for .env / keys.', es: 'git add . sin revisar .env / claves.' }],
    practice: {
      prompt: { en: 'Lock down a private key mode (lab); verify with ls -l.', es: 'Ajusta modo de clave privada (lab); verifica con ls -l.' },
      accept: ['chmod 600 ~/.ssh/id_ed25519', 'chmod 600 id_ed25519'],
      output: '(no output on success)',
      hint: { en: 'chmod 600 ~/.ssh/id_ed25519', es: 'chmod 600 ~/.ssh/id_ed25519' },
    },
    check: {
      question: { en: 'Private SSH keys should be…', es: 'Las claves SSH privadas deben…' },
      choices: [
        { en: 'Posted in Discord for convenience', es: 'Publicarse en Discord por comodidad' },
        { en: 'Kept secret and tightly permissioned', es: 'Mantenerse secretas y con permisos estrictos' },
        { en: 'Committed to public GitHub', es: 'Hacerse commit a GitHub público' },
      ],
      answer: 1,
    },
  },
  {
    id: 't17-dangerous',
    track: 17,
    icon: '03',
    minutes: 10,
    xp: 55,
    title: { en: 'Dangerous deletion patterns', es: 'Patrones peligrosos de borrado' },
    subtitle: { en: 'list → confirm → delete', es: 'listar → confirmar → borrar' },
    what: {
      en: 'Wildcard deletes and recursive removes can erase a career in one line. Always list matches first.',
      es: 'Borrados con comodines y removes recursivos pueden borrar una carrera en una línea. Siempre lista coincidencias primero.',
    },
    why: {
      en: 'Recovery is harder than prevention. This is the Terminal Forge safety spine.',
      es: 'Recuperar es más duro que prevenir. Esta es la columna de seguridad de Terminal Forge.',
    },
    where: {
      en: 'rm, del, Remove-Item — every platform.',
      es: 'rm, del, Remove-Item — toda plataforma.',
    },
    platforms: {
      windows: { en: 'Get-ChildItem *.tmp  # list first', es: 'Get-ChildItem *.tmp  # lista primero' },
      linux: { en: 'ls *.tmp  # list first', es: 'ls *.tmp  # lista primero' },
      termux: { en: 'ls *.tmp before rm', es: 'ls *.tmp antes de rm' },
    },
    breakdown: [
      { part: 'list', meaning: { en: 'see what will be affected', es: 'ver qué será afectado' } },
      { part: 'confirm', meaning: { en: 'check the name/path', es: 'comprobar nombre/ruta' } },
      { part: 'delete', meaning: { en: 'only then remove', es: 'solo entonces borrar' } },
    ],
    example: 'ls *.tmp',
    reference: [
      {
        name: 'ls',
        example: 'ls *.tmp',
        purpose: {
          en: 'Wildcard deletes and recursive removes can erase a career in one line. Always list matches first.',
          es: 'Borrados con comodines y removes recursivos pueden borrar una carrera en una línea. Siempre lista coincidencias primero.',
        },
        syntax: {
          en: 'ls [options] [arguments]',
          es: 'ls [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'cache.tmp\nold.tmp',
    mistakes: [{ en: 'rm -rf / typos and unquoted variables.', es: 'typos de rm -rf / y variables sin comillas.' }],
    practice: {
      prompt: { en: 'List *.tmp before any delete.', es: 'Lista *.tmp antes de borrar.' },
      accept: ['ls *.tmp', 'dir *.tmp', 'Get-ChildItem *.tmp', 'Get-ChildItem -Filter *.tmp'],
      output: 'cache.tmp\nold.tmp',
      hint: { en: 'ls *.tmp', es: 'ls *.tmp' },
    },
    check: {
      question: { en: 'Safe delete order…', es: 'Orden seguro de borrado…' },
      choices: [
        { en: 'Delete first, ask later', es: 'Borrar primero, preguntar después' },
        { en: 'List, confirm name, then delete', es: 'Listar, confirmar nombre, luego borrar' },
        { en: 'Disable backups then delete', es: 'Desactivar respaldos y luego borrar' },
      ],
      answer: 1,
    },
  },
  {
    id: 't17-trust',
    track: 17,
    icon: '04',
    minutes: 8,
    xp: 45,
    title: { en: 'Trusted sources', es: 'Fuentes de confianza' },
    subtitle: { en: 'Packages and downloads', es: 'Paquetes y descargas' },
    what: {
      en: 'Prefer known package managers and official project sites. Verify checksums when stakes are high.',
      es: 'Prefiere gestores conocidos y sitios oficiales. Verifica checksums cuando la apuesta es alta.',
    },
    why: {
      en: 'Supply-chain attacks ride convenience.',
      es: 'Los ataques a la cadena de suministro montan la comodidad.',
    },
    where: {
      en: 'winget/apt/pkg/pip/npm — and browser downloads.',
      es: 'winget/apt/pkg/pip/npm — y descargas del navegador.',
    },
    platforms: {
      windows: { en: 'Prefer winget IDs you recognize.', es: 'Prefiere IDs winget que reconoces.' },
      linux: { en: 'Prefer distro repos before random .deb mirrors.', es: 'Prefiere repos de distro antes que espejos .deb al azar.' },
      termux: { en: 'Prefer Termux repos / F-Droid lineage.', es: 'Prefiere repos Termux / linaje F-Droid.' },
    },
    breakdown: [
      { part: 'checksum', meaning: { en: 'fingerprint of a file', es: 'huella de un archivo' } },
      { part: 'official source', meaning: { en: 'publisher you can name', es: 'publicador que puedes nombrar' } },
    ],
    example: 'winget search Git.Git',
    reference: [
      {
        name: 'winget',
        example: 'winget search Git.Git',
        purpose: {
          en: 'Prefer known package managers and official project sites. Verify checksums when stakes are high.',
          es: 'Prefiere gestores conocidos y sitios oficiales. Verifica checksums cuando la apuesta es alta.',
        },
        syntax: {
          en: 'winget [options] [arguments]',
          es: 'winget [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Name Id Version\nGit Git.Git ...',
    mistakes: [{ en: 'Disabling SmartScreen/antivirus permanently to install one tool.', es: 'Desactivar SmartScreen/antivirus para siempre por una herramienta.' }],
    practice: {
      prompt: { en: 'Search a known package id: winget search Git.Git', es: 'Busca un id conocido: winget search Git.Git' },
      accept: [
        'winget search Git.Git',
        'winget search git',
        'apt search git',
        'pkg search git',
      ],
      output: 'Name Id Version\nGit Git.Git ...',
      hint: { en: 'winget search Git.Git', es: 'winget search Git.Git' },
    },
    check: {
      question: { en: 'When downloading tools, prefer…', es: 'Al descargar herramientas, prefiere…' },
      choices: [
        { en: 'Random mirrored APK blogs', es: 'Blogs APK espejo al azar' },
        { en: 'Known managers / official publishers', es: 'Gestores conocidos / publicadores oficiales' },
        { en: 'Email attachments from strangers', es: 'Adjuntos de desconocidos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't17-incident',
    track: 17,
    icon: '05',
    minutes: 10,
    xp: 50,
    title: { en: 'Incident basics', es: 'Bases de incidente' },
    subtitle: { en: 'Contain, preserve, report', es: 'Contener, preservar, reportar' },
    what: {
      en: 'If something bad happens: disconnect if needed, preserve logs, rotate secrets, tell the right people — do not panic-wipe evidence.',
      es: 'Si pasa algo malo: desconecta si hace falta, preserva logs, rota secretos, avisa a quien corresponde — no borres evidencia en pánico.',
    },
    why: {
      en: 'Recovery and learning need a trail.',
      es: 'La recuperación y el aprendizaje necesitan rastro.',
    },
    where: {
      en: 'Personal machines and teams — scale the response to the stakes.',
      es: 'Máquinas personales y equipos — escala la respuesta a la apuesta.',
    },
    platforms: {
      windows: { en: 'Note Event Viewer / relevant logs before wiping.', es: 'Anota Visor de eventos / logs relevantes antes de borrar.' },
      linux: { en: 'Preserve journalctl / app logs.', es: 'Preserva journalctl / logs de app.' },
      termux: { en: 'Capture command history and app output.', es: 'Captura historial y salida de apps.' },
    },
    breakdown: [
      { part: 'contain', meaning: { en: 'stop the bleeding', es: 'parar el sangrado' } },
      { part: 'preserve', meaning: { en: 'keep evidence', es: 'guardar evidencia' } },
      { part: 'rotate', meaning: { en: 'replace exposed secrets', es: 'reemplazar secretos expuestos' } },
    ],
    example: 'echo "incident notes: time, what, impact"',
    reference: [
      {
        name: 'echo',
        example: 'echo "incident notes: time, what, impact"',
        purpose: {
          en: 'If something bad happens: disconnect if needed, preserve logs, rotate secrets, tell the right people — do not panic-wipe evidence.',
          es: 'Si pasa algo malo: desconecta si hace falta, preserva logs, rota secretos, avisa a quien corresponde — no borres evidencia en pánico.',
        },
        syntax: {
          en: 'echo [options] [arguments]',
          es: 'echo [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'incident notes: time, what, impact',
    mistakes: [{ en: 'Reimaging immediately when logs would explain the breach path.', es: 'Reinstalar de inmediato cuando los logs explicarían el camino del incidente.' }],
    practice: {
      prompt: { en: 'Start an incident note line with echo.', es: 'Empieza una nota de incidente con echo.' },
      accept: [
        'echo "incident notes: time, what, impact"',
        "echo 'incident notes: time, what, impact'",
      ],
      output: 'incident notes: time, what, impact',
      hint: { en: 'echo "incident notes: time, what, impact"', es: 'echo "incident notes: time, what, impact"' },
    },
    check: {
      question: { en: 'After a suspected compromise…', es: 'Tras un compromiso sospechado…' },
      choices: [
        { en: 'Post private keys publicly for help', es: 'Publicar claves privadas para pedir ayuda' },
        { en: 'Contain, preserve evidence, rotate secrets', es: 'Contener, preservar evidencia, rotar secretos' },
        { en: 'Ignore it and hope', es: 'Ignorarlo y esperar' },
      ],
      answer: 1,
    },
  },
  {
  "id": "t17-sandbox",
  "track": 17,
  "icon": "06",
  "minutes": 10,
  "xp": 50,
  "title": {
    "en": "Safe test environments",
    "es": "Entornos de prueba seguros"
  },
  "subtitle": {
    "en": "VM / container / lab mindset",
    "es": "mentalidad VM / contenedor / lab"
  },
  "what": {
    "en": "Try risky commands in disposable VMs, containers, or this simulator — not on production or your only copy of data.",
    "es": "Prueba comandos arriesgados en VMs desechables, contenedores o este simulador — no en producción ni en tu única copia."
  },
  "why": {
    "en": "rm -rf and chmod mistakes are how careers of data get lost in one afternoon.",
    "es": "rm -rf y errores chmod pierden carreras de datos en una tarde."
  },
  "where": {
    "en": "WSL distros, Docker, cloud sandboxes, Terminal Forge lab.",
    "es": "Distros WSL, Docker, sandboxes cloud, lab Terminal Forge."
  },
  "platforms": {
    "windows": {
      "en": "wsl --install Ubuntu   # disposable Linux",
      "es": "wsl --install Ubuntu   # Linux desechable"
    },
    "linux": {
      "en": "docker run -it --rm alpine",
      "es": "docker run -it --rm alpine"
    },
    "termux": {
      "en": "proot-distro for isolated roots",
      "es": "proot-distro para raíces aisladas"
    }
  },
  "breakdown": [
    {
      "part": "--rm",
      "meaning": {
        "en": "throw away container when exit",
        "es": "tirar contenedor al salir"
      }
    },
    {
      "part": "snapshot",
      "meaning": {
        "en": "VM restore point before experiments",
        "es": "punto de restauración VM antes de experimentos"
      }
    }
  ],
  "example": "docker run -it --rm alpine",
  "expectedOutput": "/ #",
  "mistakes": [
    {
      "en": "Testing destructive scripts on the company file server “because it is faster”",
      "es": "Probar scripts destructivos en el servidor de la empresa “porque es más rápido”"
    }
  ],
  "practice": {
    "prompt": {
      "en": "Start a throwaway container (docker run -it --rm alpine, lab).",
      "es": "Inicia contenedor desechable (docker run -it --rm alpine, lab)."
    },
    "accept": [
      "docker run -it --rm alpine",
      "docker run --rm alpine"
    ],
    "output": "/ #",
    "hint": {
      "en": "docker run -it --rm alpine",
      "es": "docker run -it --rm alpine"
    }
  },
  "check": {
    "question": {
      "en": "Before running unknown scripts you should…",
      "es": "Antes de scripts desconocidos deberías…"
    },
    "choices": [
      {
        "en": "Always use production first",
        "es": "Usar siempre producción primero"
      },
      {
        "en": "Use a sandbox with nothing critical to lose",
        "es": "Usar sandbox sin nada crítico que perder"
      },
      {
        "en": "Disable all backups",
        "es": "Desactivar todos los respaldos"
      }
    ],
    "answer": 1
  }
}
];
