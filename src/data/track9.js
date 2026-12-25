/** Track 9 — Termux and Android Terminal (product bible) */
export const TRACK9 = [
  {
    id: 't9-what-termux',
    track: 9,
    icon: '01',
    minutes: 8,
    xp: 45,
    title: { en: 'What Termux is', es: 'Qué es Termux' },
    subtitle: { en: 'Linux-style toolkit on Android', es: 'Kit estilo Linux en Android' },
    what: {
      en: 'Termux is an Android app that gives you a Linux-style terminal and package tools on your phone — without requiring root access on the device.',
      es: 'Termux es una app Android que te da una terminal estilo Linux y herramientas de paquetes en el teléfono — sin requerir acceso root en el dispositivo.',
    },
    why: {
      en: 'Phone-side practice unlocks learning without a second PC.',
      es: 'Practicar en el teléfono permite aprender sin una segunda PC.',
    },
    where: {
      en: 'Android via F-Droid / trusted Termux builds. Avoid unknown APK mirrors.',
      es: 'Android vía F-Droid / builds Termux de confianza. Evita espejos APK desconocidos.',
    },
    platforms: {
      windows: { en: 'Use WSL/Windows Terminal on desktop; Termux is phone-side.', es: 'Usa WSL/Windows Terminal en escritorio; Termux es del teléfono.' },
      linux: { en: 'Desktop Linux already has a native terminal.', es: 'Linux de escritorio ya tiene terminal nativa.' },
      termux: { en: 'Open Termux from the app list.', es: 'Abre Termux desde la lista de apps.' },
    },
    breakdown: [
      { part: 'Termux', meaning: { en: 'terminal + pkg environment on Android', es: 'terminal + entorno pkg en Android' } },
    ],
    example: 'uname -a',
    reference: [
      {
        name: 'uname',
        example: 'uname -a',
        purpose: {
          en: 'Termux is an Android app that gives you a Linux-style terminal and package tools on your phone — without requiring root access on the device.',
          es: 'Termux es una app Android que te da una terminal estilo Linux y herramientas de paquetes en el teléfono — sin requerir acceso root en el dispositivo.',
        },
        syntax: {
          en: 'uname [options] [arguments]',
          es: 'uname [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Linux localhost ... aarch64 Android',
    mistakes: [{ en: 'Installing Termux from untrusted random APK sites.', es: 'Instalar Termux desde sitios APK al azar.' }],
    practice: {
      prompt: { en: 'Print system info with uname -a', es: 'Imprime info del sistema con uname -a' },
      accept: ['uname -a', 'uname -mrs'],
      output: 'Linux localhost ... aarch64 Android',
      hint: { en: 'uname -a', es: 'uname -a' },
    },
    check: {
      question: { en: 'Termux is best described as…', es: 'Termux se describe mejor como…' },
      choices: [
        { en: 'A desktop wallpaper pack', es: 'Un pack de fondos de escritorio' },
        { en: 'A Linux-style terminal environment on Android', es: 'Un entorno de terminal estilo Linux en Android' },
        { en: 'A game console firmware', es: 'Firmware de consola' },
      ],
      answer: 1,
    },
  },
  {
    id: 't9-pkg',
    track: 9,
    icon: '02',
    minutes: 10,
    xp: 50,
    title: { en: 'Update and install with pkg', es: 'Actualizar e instalar con pkg' },
    subtitle: { en: 'pkg update / pkg install', es: 'pkg update / pkg install' },
    what: {
      en: 'Termux uses pkg (apt-compatible) to refresh lists and install tools like git, python, openssh.',
      es: 'Termux usa pkg (compatible apt) para refrescar listas e instalar herramientas como git, python, openssh.',
    },
    why: {
      en: 'Phone workflows need the same package discipline as desktop.',
      es: 'Los flujos en el teléfono necesitan la misma disciplina de paquetes que el escritorio.',
    },
    where: {
      en: 'Inside Termux. Desktop uses apt/winget instead.',
      es: 'Dentro de Termux. El escritorio usa apt/winget.',
    },
    platforms: {
      windows: { en: 'Use winget/apt on desktop equivalents.', es: 'Usa winget/apt en equivalentes de escritorio.' },
      linux: { en: 'apt is the cousin workflow.', es: 'apt es el flujo primo.' },
      termux: { en: 'pkg update && pkg install git', es: 'pkg update && pkg install git' },
    },
    breakdown: [
      { part: 'pkg update', meaning: { en: 'refresh package lists', es: 'refrescar listas de paquetes' } },
      { part: 'pkg install', meaning: { en: 'install a package', es: 'instalar un paquete' } },
    ],
    example: 'pkg update',
    reference: [
      {
        name: 'pkg',
        example: 'pkg update',
        purpose: {
          en: 'Termux uses pkg (apt-compatible) to refresh lists and install tools like git, python, openssh.',
          es: 'Termux usa pkg (compatible apt) para refrescar listas e instalar herramientas como git, python, openssh.',
        },
        syntax: {
          en: 'pkg [options] [arguments]',
          es: 'pkg [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) Checking availability... Done',
    mistakes: [
      { en: 'Skipping update then wondering why install cannot find a package.', es: 'Saltar update y preguntarse por qué install no encuentra un paquete.' },
      { en: 'Confusing pkg update (refresh lists) with pkg upgrade (install newer versions).', es: 'Confundir pkg update (refrescar listas) con pkg upgrade (instalar versiones nuevas).' },
    ],
    practice: {
      prompt: { en: 'Refresh package lists with pkg update (not a full pkg upgrade).', es: 'Refresca listas con pkg update (no es un pkg upgrade completo).' },
      accept: ['pkg update'],
      output: '(simulated) Checking availability... Done',
      hint: { en: 'pkg update', es: 'pkg update' },
    },
    check: {
      question: { en: 'pkg is Termux’s…', es: 'pkg es el… de Termux' },
      choices: [
        { en: 'Camera app', es: 'App de cámara' },
        { en: 'Package manager', es: 'Gestor de paquetes' },
        { en: 'Wallpaper editor', es: 'Editor de fondos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't9-storage',
    track: 9,
    icon: '03',
    minutes: 8,
    xp: 45,
    title: { en: 'Shared storage access', es: 'Acceso a almacenamiento compartido' },
    subtitle: { en: 'termux-setup-storage', es: 'termux-setup-storage' },
    what: {
      en: 'Shared Android folders need an explicit grant. termux-setup-storage creates ~/storage links after you approve.',
      es: 'Las carpetas compartidas de Android necesitan permiso explícito. termux-setup-storage crea enlaces ~/storage tras aprobar.',
    },
    why: {
      en: 'Without it, “file not found” is often permission, not a missing file.',
      es: 'Sin eso, “file not found” suele ser permiso, no un archivo ausente.',
    },
    where: {
      en: 'Termux on Android only.',
      es: 'Solo Termux en Android.',
    },
    platforms: {
      windows: { en: 'N/A on desktop.', es: 'N/A en escritorio.' },
      linux: { en: 'N/A on desktop Linux.', es: 'N/A en Linux de escritorio.' },
      termux: { en: 'termux-setup-storage', es: 'termux-setup-storage' },
    },
    breakdown: [
      { part: 'termux-setup-storage', meaning: { en: 'request Android storage permission', es: 'pedir permiso de almacenamiento Android' } },
    ],
    example: 'termux-setup-storage',
    reference: [
      {
        name: 'termux-setup-storage',
        example: 'termux-setup-storage',
        purpose: {
          en: 'Shared Android folders need an explicit grant. termux-setup-storage creates ~/storage links after you approve.',
          es: 'Las carpetas compartidas de Android necesitan permiso explícito. termux-setup-storage crea enlaces ~/storage tras aprobar.',
        },
        syntax: {
          en: 'termux-setup-storage [options] [arguments]',
          es: 'termux-setup-storage [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) storage access requested',
    mistakes: [{ en: 'Assuming Download is already mounted under ~.', es: 'Asumir que Download ya está montado bajo ~.' }],
    practice: {
      prompt: { en: 'Run termux-setup-storage', es: 'Ejecuta termux-setup-storage' },
      accept: ['termux-setup-storage'],
      output: '(simulated) storage access requested',
      hint: { en: 'termux-setup-storage', es: 'termux-setup-storage' },
    },
    check: {
      question: { en: 'termux-setup-storage mainly unlocks…', es: 'termux-setup-storage desbloquea sobre todo…' },
      choices: [
        { en: 'Satellite TV', es: 'TV satelital' },
        { en: 'Shared Android storage paths', es: 'Rutas de almacenamiento compartido de Android' },
        { en: 'BIOS flashing', es: 'Flasheo de BIOS' },
      ],
      answer: 1,
    },
  },
  {
    id: 't9-python-git',
    track: 9,
    icon: '04',
    minutes: 10,
    xp: 50,
    title: { en: 'Install Git and Python on phone', es: 'Instalar Git y Python en el teléfono' },
    subtitle: { en: 'pkg install git python', es: 'pkg install git python' },
    what: {
      en: 'After pkg update, install the tools you need for later tracks: git, python, openssh, editors.',
      es: 'Tras pkg update, instala las herramientas de tracks posteriores: git, python, openssh, editores.',
    },
    why: {
      en: 'Capstones and GitHub work can start on the device in your pocket.',
      es: 'Capstones y trabajo con GitHub pueden empezar en el dispositivo del bolsillo.',
    },
    where: {
      en: 'Termux pkg. Desktop equivalents: apt/winget.',
      es: 'pkg de Termux. Equivalentes de escritorio: apt/winget.',
    },
    platforms: {
      windows: { en: 'winget install Git.Git ; install Python from python.org/winget', es: 'winget install Git.Git ; instala Python desde python.org/winget' },
      linux: { en: 'sudo apt install git python3', es: 'sudo apt install git python3' },
      termux: { en: 'pkg install git python', es: 'pkg install git python' },
    },
    breakdown: [
      { part: 'pkg install', meaning: { en: 'install packages', es: 'instalar paquetes' } },
      { part: 'git python', meaning: { en: 'tools to install', es: 'herramientas a instalar' } },
    ],
    example: 'pkg install git python',
    reference: [
      {
        name: 'pkg',
        example: 'pkg install git python',
        purpose: {
          en: 'After pkg update, install the tools you need for later tracks: git, python, openssh, editors.',
          es: 'Tras pkg update, instala las herramientas de tracks posteriores: git, python, openssh, editores.',
        },
        syntax: {
          en: 'pkg [options] [arguments]',
          es: 'pkg [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) git and python installed',
    mistakes: [{ en: 'Installing random scripts instead of packages from Termux repos.', es: 'Instalar scripts al azar en vez de paquetes de repos Termux.' }],
    practice: {
      prompt: { en: 'Install git and python with pkg', es: 'Instala git y python con pkg' },
      accept: ['pkg install git python', 'pkg install python git'],
      output: '(simulated) git and python installed',
      hint: { en: 'pkg install git python', es: 'pkg install git python' },
    },
    check: {
      question: { en: 'On Termux, git is commonly installed with…', es: 'En Termux, git suele instalarse con…' },
      choices: [
        { en: 'paint.exe', es: 'paint.exe' },
        { en: 'pkg install git', es: 'pkg install git' },
        { en: 'A wallpaper URL', es: 'Una URL de fondo' },
      ],
      answer: 1,
    },
  },
  {
    id: 't9-ssh-phone',
    track: 9,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'SSH from or to the phone', es: 'SSH desde o hacia el teléfono' },
    subtitle: { en: 'openssh package mindset', es: 'mentalidad del paquete openssh' },
    what: {
      en: 'With OpenSSH installed, Termux can act as SSH client (and carefully as a server). Keys beat passwords.',
      es: 'Con OpenSSH instalado, Termux puede ser cliente SSH (y con cuidado servidor). Las claves ganan a las contraseñas.',
    },
    why: {
      en: 'Phone ↔ PC workflows are real field skills for builders.',
      es: 'Flujos teléfono ↔ PC son habilidades reales de campo para builders.',
    },
    where: {
      en: 'Termux + network. Desktop OpenSSH pairs with it.',
      es: 'Termux + red. OpenSSH de escritorio se empareja.',
    },
    platforms: {
      windows: { en: 'OpenSSH Client optional feature / ssh in PowerShell.', es: 'Cliente OpenSSH opcional / ssh en PowerShell.' },
      linux: { en: 'sudo apt install openssh-client', es: 'sudo apt install openssh-client' },
      termux: { en: 'pkg install openssh', es: 'pkg install openssh' },
    },
    breakdown: [
      { part: 'ssh', meaning: { en: 'secure remote shell client', es: 'cliente de shell remoto seguro' } },
      { part: 'user@host', meaning: { en: 'who and which machine', es: 'quién y qué máquina' } },
    ],
    example: 'pkg install openssh',
    reference: [
      {
        name: 'pkg',
        example: 'pkg install openssh',
        purpose: {
          en: 'With OpenSSH installed, Termux can act as SSH client (and carefully as a server). Keys beat passwords.',
          es: 'Con OpenSSH instalado, Termux puede ser cliente SSH (y con cuidado servidor). Las claves ganan a las contraseñas.',
        },
        syntax: {
          en: 'pkg [options] [arguments]',
          es: 'pkg [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) openssh installed',
    mistakes: [{ en: 'Exposing password SSH on public Wi‑Fi without keys or limits.', es: 'Exponer SSH con contraseña en Wi‑Fi pública sin claves ni límites.' }],
    practice: {
      prompt: { en: 'Install openssh with pkg', es: 'Instala openssh con pkg' },
      accept: ['pkg install openssh', 'pkg install openssh-client'],
      output: '(simulated) openssh installed',
      hint: { en: 'pkg install openssh', es: 'pkg install openssh' },
    },
    check: {
      question: { en: 'Preferred SSH login style long-term…', es: 'Estilo de login SSH preferido a largo plazo…' },
      choices: [
        { en: 'Shared password on a sticky note', es: 'Contraseña compartida en un post-it' },
        { en: 'Keys over passwords', es: 'Claves sobre contraseñas' },
        { en: 'No authentication ever', es: 'Sin autenticación nunca' },
      ],
      answer: 1,
    },
  },
];
