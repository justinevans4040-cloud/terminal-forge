/** Track 8 — Linux Essentials (product bible) */
export const TRACK8 = [
  {
    id: 't8-fs-layout',
    track: 8,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'Linux filesystem layout', es: 'Estructura del sistema de archivos' },
    subtitle: { en: '/home /etc /var /tmp', es: '/home /etc /var /tmp' },
    what: {
      en: 'Linux starts at / (root). Common folders: /home (people), /etc (config), /var (logs/data), /tmp (temporary).',
      es: 'Linux empieza en / (raíz). Carpetas comunes: /home (personas), /etc (config), /var (logs/datos), /tmp (temporal).',
    },
    why: {
      en: 'Knowing where things live stops blind searching and dangerous deletes.',
      es: 'Saber dónde viven las cosas evita búsquedas a ciegas y borrados peligrosos.',
    },
    where: {
      en: 'Linux, WSL, many servers. Windows uses drive letters instead.',
      es: 'Linux, WSL, muchos servidores. Windows usa letras de unidad.',
    },
    platforms: {
      windows: { en: 'WSL uses this layout inside the Linux distro.', es: 'WSL usa este layout dentro de la distro Linux.' },
      linux: { en: 'ls /', es: 'ls /' },
      termux: { en: 'Similar ideas; Termux home is not full Android root.', es: 'Ideas similares; el home de Termux no es la raíz completa de Android.' },
    },
    breakdown: [
      { part: '/', meaning: { en: 'root of the filesystem', es: 'raíz del sistema de archivos' } },
      { part: '/home', meaning: { en: 'user home folders', es: 'carpetas home de usuarios' } },
    ],
    example: 'ls /',
    reference: [
      {
        name: 'ls',
        example: 'ls /',
        purpose: {
          en: 'Linux starts at / (root). Common folders: /home (people), /etc (config), /var (logs/data), /tmp (temporary).',
          es: 'Linux empieza en / (raíz). Carpetas comunes: /home (personas), /etc (config), /var (logs/datos), /tmp (temporal).',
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
    expectedOutput: 'bin  etc  home  tmp  usr  var',
    mistakes: [{ en: 'Treating /tmp as permanent storage.', es: 'Tratar /tmp como almacenamiento permanente.' }],
    practice: {
      prompt: { en: 'List the top of the Linux tree with ls /', es: 'Lista la cima del árbol Linux con ls /' },
      accept: ['ls /', 'ls -la /'],
      output: 'bin  etc  home  tmp  usr  var',
      hint: { en: 'ls /', es: 'ls /' },
    },
    check: {
      question: { en: '/home is usually for…', es: '/home suele ser para…' },
      choices: [
        { en: 'Only GPU drivers', es: 'Solo drivers de GPU' },
        { en: 'User personal folders', es: 'Carpetas personales de usuarios' },
        { en: 'Printer ink counters', es: 'Contadores de tinta' },
      ],
      answer: 1,
    },
  },
  {
    id: 't8-whoami-id',
    track: 8,
    icon: '02',
    minutes: 8,
    xp: 45,
    title: { en: 'Users and identity', es: 'Usuarios e identidad' },
    subtitle: { en: 'whoami / id', es: 'whoami / id' },
    what: {
      en: 'whoami prints your username. id shows user and group numbers — useful before sudo or file ownership work.',
      es: 'whoami imprime tu usuario. id muestra números de usuario y grupo — útil antes de sudo o propiedad de archivos.',
    },
    why: {
      en: 'Permission errors often mean “wrong user,” not “broken disk.”',
      es: 'Los errores de permiso suelen significar “usuario equivocado,” no “disco roto.”',
    },
    where: {
      en: 'Linux/WSL/Termux. Windows: whoami also works in cmd/PowerShell.',
      es: 'Linux/WSL/Termux. Windows: whoami también funciona en cmd/PowerShell.',
    },
    platforms: {
      windows: { en: 'whoami', es: 'whoami' },
      linux: { en: 'whoami ; id', es: 'whoami ; id' },
      termux: { en: 'whoami ; id', es: 'whoami ; id' },
    },
    breakdown: [
      { part: 'whoami', meaning: { en: 'print current username', es: 'imprimir usuario actual' } },
      { part: 'id', meaning: { en: 'print uid/gid details', es: 'imprimir detalles uid/gid' } },
    ],
    example: 'id',
    reference: [
      {
        name: 'id',
        example: 'id',
        purpose: {
          en: 'whoami prints your username. id shows user and group numbers — useful before sudo or file ownership work.',
          es: 'whoami imprime tu usuario. id muestra números de usuario y grupo — útil antes de sudo o propiedad de archivos.',
        },
        syntax: {
          en: 'id [options] [arguments]',
          es: 'id [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'uid=1000(justi) gid=1000(justi) groups=1000(justi)',
    mistakes: [{ en: 'Ignoring that root is a different identity with more power.', es: 'Ignorar que root es otra identidad con más poder.' }],
    practice: {
      prompt: { en: 'Show identity details with id', es: 'Muestra detalles de identidad con id' },
      accept: ['id', 'whoami'],
      output: 'uid=1000(justi) gid=1000(justi) groups=1000(justi)',
      hint: { en: 'id', es: 'id' },
    },
    check: {
      question: { en: 'id helps you see…', es: 'id te ayuda a ver…' },
      choices: [
        { en: 'GPU brand only', es: 'Solo marca de GPU' },
        { en: 'User and group identity numbers', es: 'Números de identidad de usuario y grupo' },
        { en: 'Mouse DPI', es: 'DPI del ratón' },
      ],
      answer: 1,
    },
  },
  {
    id: 't8-ps',
    track: 8,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'See running processes', es: 'Ver procesos en ejecución' },
    subtitle: { en: 'ps / top intro', es: 'intro a ps / top' },
    what: {
      en: 'ps lists processes. top/htop watch them live. PIDs identify each running program.',
      es: 'ps lista procesos. top/htop los miran en vivo. Los PID identifican cada programa en ejecución.',
    },
    why: {
      en: 'Frozen apps and runaway CPU start with process visibility.',
      es: 'Apps congeladas y CPU disparada empiezan con visibilidad de procesos.',
    },
    where: {
      en: 'Linux/WSL/Termux. Windows: Get-Process / Task Manager.',
      es: 'Linux/WSL/Termux. Windows: Get-Process / Administrador de tareas.',
    },
    platforms: {
      windows: { en: 'Get-Process | Sort-Object CPU -Descending', es: 'Get-Process | Sort-Object CPU -Descending' },
      linux: { en: 'ps aux | head', es: 'ps aux | head' },
      termux: { en: 'ps aux | head', es: 'ps aux | head' },
    },
    breakdown: [
      { part: 'ps', meaning: { en: 'process status snapshot', es: 'instantánea de estado de procesos' } },
      { part: 'PID', meaning: { en: 'process id number', es: 'número de id de proceso' } },
    ],
    example: 'ps aux',
    reference: [
      {
        name: 'ps',
        example: 'ps aux',
        purpose: {
          en: 'ps lists processes. top/htop watch them live. PIDs identify each running program.',
          es: 'ps lista procesos. top/htop los miran en vivo. Los PID identifican cada programa en ejecución.',
        },
        syntax: {
          en: 'ps [options] [arguments]',
          es: 'ps [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'USER PID %CPU %MEM COMMAND\njusti 1204 0.1 0.4 bash',
    mistakes: [{ en: 'Killing random PIDs without reading the command name.', es: 'Matar PIDs al azar sin leer el nombre del comando.' }],
    practice: {
      prompt: { en: 'List processes with ps aux', es: 'Lista procesos con ps aux' },
      accept: [
        'ps aux',
        'ps -ef',
        { cmd: 'Get-Process', note: { en: 'PowerShell process list.', es: 'Lista de procesos en PowerShell.' } },
      ],
      output: 'USER PID %CPU %MEM COMMAND\njusti 1204 0.1 0.4 bash',
      hint: { en: 'ps aux', es: 'ps aux' },
    },
    check: {
      question: { en: 'A PID is…', es: 'Un PID es…' },
      choices: [
        { en: 'A Wi‑Fi channel', es: 'Un canal Wi‑Fi' },
        { en: 'A number identifying a running process', es: 'Un número que identifica un proceso en ejecución' },
        { en: 'A font size', es: 'Un tamaño de fuente' },
      ],
      answer: 1,
    },
  },
  {
    id: 't8-df-free',
    track: 8,
    icon: '04',
    minutes: 8,
    xp: 45,
    title: { en: 'Disk and memory snapshot', es: 'Instantánea de disco y memoria' },
    subtitle: { en: 'df -h / free -h', es: 'df -h / free -h' },
    what: {
      en: 'df shows disk space. free shows memory. -h makes sizes human-readable.',
      es: 'df muestra espacio en disco. free muestra memoria. -h hace tamaños legibles.',
    },
    why: {
      en: '“Disk full” and “OOM” problems are common — check before guessing.',
      es: '“Disco lleno” y “OOM” son comunes — mira antes de adivinar.',
    },
    where: {
      en: 'Linux/WSL/Termux. Windows: Get-PSDrive / system tools.',
      es: 'Linux/WSL/Termux. Windows: Get-PSDrive / herramientas del sistema.',
    },
    platforms: {
      windows: { en: 'Get-PSDrive -PSProvider FileSystem', es: 'Get-PSDrive -PSProvider FileSystem' },
      linux: { en: 'df -h ; free -h', es: 'df -h ; free -h' },
      termux: { en: 'df -h', es: 'df -h' },
    },
    breakdown: [
      { part: 'df -h', meaning: { en: 'disk free, human sizes', es: 'disco libre, tamaños humanos' } },
      { part: 'free -h', meaning: { en: 'memory summary', es: 'resumen de memoria' } },
    ],
    example: 'df -h',
    reference: [
      {
        name: 'df',
        example: 'df -h',
        purpose: {
          en: 'df shows disk space. free shows memory. -h makes sizes human-readable.',
          es: 'df muestra espacio en disco. free muestra memoria. -h hace tamaños legibles.',
        },
        syntax: {
          en: 'df [options] [arguments]',
          es: 'df [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Filesystem Size Used Avail Use% Mounted on\n/dev/sda1 100G 42G 53G 45% /',
    mistakes: [{ en: 'Ignoring inode exhaustion when df looks fine.', es: 'Ignorar inodos agotados cuando df se ve bien.' }],
    practice: {
      prompt: { en: 'Show disk usage with df -h', es: 'Muestra uso de disco con df -h' },
      accept: [
        'df -h',
        {
          cmd: 'df -H',
          note: {
            en: 'GNU df -H uses powers of 1000 (SI); -h uses 1024 (binary).',
            es: 'GNU df -H usa potencias de 1000 (SI); -h usa 1024 (binario).',
          },
        },
        { cmd: 'Get-PSDrive', note: { en: 'PowerShell drives view.', es: 'Vista de unidades en PowerShell.' } },
      ],
      output: 'Filesystem Size Used Avail Use% Mounted on\n/dev/sda1 100G 42G 53G 45% /',
      hint: { en: 'df -h', es: 'df -h' },
    },
    check: {
      question: { en: 'df -h reports…', es: 'df -h reporta…' },
      choices: [
        { en: 'Only mouse battery', es: 'Solo batería del ratón' },
        { en: 'Disk space by filesystem', es: 'Espacio en disco por sistema de archivos' },
        { en: 'Git commit messages', es: 'Mensajes de commit de Git' },
      ],
      answer: 1,
    },
  },
  {
    id: 't8-logs',
    track: 8,
    icon: '05',
    minutes: 10,
    xp: 50,
    title: { en: 'Read system logs safely', es: 'Leer logs del sistema con cuidado' },
    subtitle: { en: 'journalctl / /var/log intro', es: 'intro journalctl / /var/log' },
    what: {
      en: 'Logs record what happened. On systemd systems journalctl reads the journal; classic files often live under /var/log.',
      es: 'Los logs registran qué pasó. En sistemas systemd journalctl lee el diario; archivos clásicos suelen vivir bajo /var/log.',
    },
    why: {
      en: 'Troubleshooting starts with evidence, not reinstall loops.',
      es: 'El diagnóstico empieza con evidencia, no con bucles de reinstalar.',
    },
    where: {
      en: 'Linux servers/WSL. Windows: Event Viewer / Get-WinEvent.',
      es: 'Servidores Linux/WSL. Windows: Visor de eventos / Get-WinEvent.',
    },
    platforms: {
      windows: { en: 'Get-WinEvent -LogName System -MaxEvents 5', es: 'Get-WinEvent -LogName System -MaxEvents 5' },
      linux: { en: 'journalctl -n 20 --no-pager', es: 'journalctl -n 20 --no-pager' },
      termux: { en: 'App logs vary; start with your own app output.', es: 'Los logs de apps varían; empieza con la salida de tu app.' },
    },
    breakdown: [
      { part: 'journalctl', meaning: { en: 'read the systemd journal', es: 'leer el journal de systemd' } },
      { part: '-n 20', meaning: { en: 'last 20 lines', es: 'últimas 20 líneas' } },
    ],
    example: 'journalctl -n 20 --no-pager',
    reference: [
      {
        name: 'journalctl',
        example: 'journalctl -n 20 --no-pager',
        purpose: {
          en: 'Logs record what happened. On systemd systems journalctl reads the journal; classic files often live under /var/log.',
          es: 'Los logs registran qué pasó. En sistemas systemd journalctl lee el diario; archivos clásicos suelen vivir bajo /var/log.',
        },
        syntax: {
          en: 'journalctl [options] [arguments]',
          es: 'journalctl [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) last 20 journal lines',
    mistakes: [{ en: 'sudo-tailing huge logs into the terminal without a limit.', es: 'hacer sudo-tail de logs enormes sin límite.' }],
    practice: {
      prompt: { en: 'Read last 20 journal lines (lab form).', es: 'Lee las últimas 20 líneas del journal (forma del lab).' },
      accept: [
        'journalctl -n 20 --no-pager',
        'journalctl -n 20',
        { cmd: 'Get-WinEvent -LogName System -MaxEvents 5', note: { en: 'Windows event glance.', es: 'Vistazo a eventos de Windows.' } },
      ],
      output: '(simulated) last 20 journal lines',
      hint: { en: 'journalctl -n 20 --no-pager', es: 'journalctl -n 20 --no-pager' },
    },
    check: {
      question: { en: 'Logs are mainly for…', es: 'Los logs sirven sobre todo para…' },
      choices: [
        { en: 'Changing wallpaper themes', es: 'Cambiar temas de fondo' },
        { en: 'Evidence of what the system did', es: 'Evidencia de lo que hizo el sistema' },
        { en: 'Disabling the network card', es: 'Desactivar la tarjeta de red' },
      ],
      answer: 1,
    },
  },
];
