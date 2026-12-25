/** Track 6 — Package and Software Management (product bible) */
export const TRACK6 = [
  {
    id: 't6-what-pkg',
    track: 6,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'What a package manager is', es: 'Qué es un gestor de paquetes' },
    subtitle: { en: 'Trusted install / update / remove', es: 'Instalar / actualizar / quitar con confianza' },
    what: {
      en: 'A package manager installs software from known repositories, tracks versions, and helps update or remove cleanly — better than random download buttons.',
      es: 'Un gestor de paquetes instala software desde repositorios conocidos, sigue versiones y ayuda a actualizar o quitar limpio — mejor que botones de descarga al azar.',
    },
    why: {
      en: 'Pros almost never “hunt .exe forever.” They use winget, apt, pkg, pip, npm — then verify.',
      es: 'Los pros casi nunca “buscan .exe para siempre.” Usan winget, apt, pkg, pip, npm — y luego verifican.',
    },
    where: {
      en: 'Windows: winget. Debian/Ubuntu/WSL: apt. Termux: pkg. Language tools: pip, npm. PowerShell: modules.',
      es: 'Windows: winget. Debian/Ubuntu/WSL: apt. Termux: pkg. Lenguajes: pip, npm. PowerShell: módulos.',
    },
    platforms: {
      windows: {
        en: 'winget search git   then   winget install --id Git.Git',
        es: 'winget search git   luego   winget install --id Git.Git',
      },
      linux: {
        en: 'sudo apt update && sudo apt install git',
        es: 'sudo apt update && sudo apt install git',
      },
      termux: {
        en: 'pkg update && pkg install git',
        es: 'pkg update && pkg install git',
      },
    },
    breakdown: [
      { part: 'winget / apt / pkg', meaning: { en: 'the package tool', es: 'la herramienta de paquetes' } },
      { part: 'search / install', meaning: { en: 'find then add software', es: 'buscar y luego añadir software' } },
    ],
    example: 'winget search git',
    reference: [
      {
        name: 'winget',
        example: 'winget search git',
        purpose: {
          en: 'A package manager installs software from known repositories, tracks versions, and helps update or remove cleanly — better than random download buttons.',
          es: 'Un gestor de paquetes instala software desde repositorios conocidos, sigue versiones y ayuda a actualizar o quitar limpio — mejor que botones de descarga al azar.',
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
    expectedOutput: 'Name  Id       Version\nGit   Git.Git  ...',
    mistakes: [
      {
        en: 'Installing from unknown sites when a package manager already has the tool.',
        es: 'Instalar desde sitios desconocidos cuando el gestor ya tiene la herramienta.',
      },
    ],
    practice: {
      prompt: {
        en: 'Search for git with winget (lab form).',
        es: 'Busca git con winget (forma del lab).',
      },
      accept: [
        'winget search git',
        {
          cmd: 'apt search git',
          note: { en: 'apt search on Linux/WSL.', es: 'apt search en Linux/WSL.' },
        },
        {
          cmd: 'pkg search git',
          note: { en: 'Termux pkg search.', es: 'pkg search en Termux.' },
        },
      ],
      output: 'Name  Id       Version\nGit   Git.Git  ...',
      hint: { en: 'winget search git', es: 'winget search git' },
    },
    check: {
      question: {
        en: 'Package managers mainly help you…',
        es: 'Los gestores de paquetes te ayudan sobre todo a…',
      },
      choices: [
        { en: 'Design logos', es: 'Diseñar logos' },
        {
          en: 'Install, update, and remove software from known sources',
          es: 'Instalar, actualizar y quitar software de fuentes conocidas',
        },
        { en: 'Change only the mouse color', es: 'Cambiar solo el color del ratón' },
      ],
      answer: 1,
    },
  },
  {
    id: 't6-update',
    track: 6,
    icon: '02',
    minutes: 10,
    xp: 50,
    title: { en: 'Refresh package lists', es: 'Actualizar listas de paquetes' },
    subtitle: { en: 'update before install', es: 'actualizar antes de instalar' },
    what: {
      en: 'Many managers need a refresh so they know what versions exist. On apt that is apt update. On Termux: pkg update.',
      es: 'Muchos gestores necesitan refrescar para saber qué versiones existen. En apt es apt update. En Termux: pkg update.',
    },
    why: {
      en: 'Installing from a stale list means old packages or “not found” errors that are really “you did not refresh.”',
      es: 'Instalar desde una lista vieja significa paquetes antiguos o errores “not found” que en realidad son “no refrescaste.”',
    },
    where: {
      en: 'apt update (Linux). pkg update (Termux). winget source update (Windows, when needed).',
      es: 'apt update (Linux). pkg update (Termux). winget source update (Windows, cuando haga falta).',
    },
    platforms: {
      windows: {
        en: 'winget source update',
        es: 'winget source update',
      },
      linux: {
        en: 'sudo apt update',
        es: 'sudo apt update',
      },
      termux: {
        en: 'pkg update',
        es: 'pkg update',
      },
    },
    breakdown: [
      { part: 'apt update', meaning: { en: 'refresh package metadata', es: 'refrescar metadatos de paquetes' } },
    ],
    example: 'sudo apt update',
    reference: [
      {
        name: 'sudo',
        example: 'sudo apt update',
        purpose: {
          en: 'Many managers need a refresh so they know what versions exist. On apt that is apt update. On Termux: pkg update.',
          es: 'Muchos gestores necesitan refrescar para saber qué versiones existen. En apt es apt update. En Termux: pkg update.',
        },
        syntax: {
          en: 'sudo [options] [arguments]',
          es: 'sudo [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) package lists refreshed',
    mistakes: [
      {
        en: 'Confusing apt update (refresh lists) with apt upgrade (install newer packages).',
        es: 'Confundir apt update (refrescar listas) con apt upgrade (instalar paquetes más nuevos).',
      },
    ],
    practice: {
      prompt: {
        en: 'Refresh apt package lists (lab: sudo apt update).',
        es: 'Refresca listas apt (lab: sudo apt update).',
      },
      accept: [
        'sudo apt update',
        'apt update',
        {
          cmd: 'pkg update',
          note: { en: 'Termux refresh.', es: 'Refresco en Termux.' },
        },
        {
          cmd: 'winget source update',
          note: { en: 'Windows winget sources.', es: 'Fuentes winget en Windows.' },
        },
      ],
      output: '(simulated) package lists refreshed',
      hint: { en: 'sudo apt update', es: 'sudo apt update' },
    },
    check: {
      question: {
        en: 'apt update primarily…',
        es: 'apt update principalmente…',
      },
      choices: [
        { en: 'Deletes your home folder', es: 'Borra tu carpeta home' },
        { en: 'Refreshes the known package list', es: 'Refresca la lista conocida de paquetes' },
        { en: 'Installs every package immediately', es: 'Instala todos los paquetes de inmediato' },
      ],
      answer: 1,
    },
  },
  {
    id: 't6-install',
    track: 6,
    icon: '03',
    minutes: 12,
    xp: 55,
    title: { en: 'Install a package', es: 'Instalar un paquete' },
    subtitle: { en: 'install git (example)', es: 'instalar git (ejemplo)' },
    what: {
      en: 'After you know the package name/id, install pulls it and its dependencies into your system (simulated here).',
      es: 'Cuando conoces el nombre/id del paquete, install lo trae con dependencias a tu sistema (aquí simulado).',
    },
    why: {
      en: 'Git, curl, Python, OpenSSH — almost every later track assumes these tools can be installed cleanly.',
      es: 'Git, curl, Python, OpenSSH — casi todo track posterior asume que estas herramientas se pueden instalar limpio.',
    },
    where: {
      en: 'winget install, apt install, pkg install — syntax differs; idea is the same.',
      es: 'winget install, apt install, pkg install — cambia la sintaxis; la idea es la misma.',
    },
    platforms: {
      windows: {
        en: 'winget install --id Git.Git -e',
        es: 'winget install --id Git.Git -e',
      },
      linux: {
        en: 'sudo apt install git',
        es: 'sudo apt install git',
      },
      termux: {
        en: 'pkg install git',
        es: 'pkg install git',
      },
    },
    breakdown: [
      { part: 'install', meaning: { en: 'add the package', es: 'añadir el paquete' } },
      { part: 'git', meaning: { en: 'package name in this example', es: 'nombre del paquete en este ejemplo' } },
    ],
    example: 'sudo apt install git',
    reference: [
      {
        name: 'sudo',
        example: 'sudo apt install git',
        purpose: {
          en: 'After you know the package name/id, install pulls it and its dependencies into your system (simulated here).',
          es: 'Cuando conoces el nombre/id del paquete, install lo trae con dependencias a tu sistema (aquí simulado).',
        },
        syntax: {
          en: 'sudo [options] [arguments]',
          es: 'sudo [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) git installed',
    mistakes: [
      {
        en: 'Installing untrusted packages because a random site said so.',
        es: 'Instalar paquetes no confiables porque un sitio al azar lo dijo.',
      },
    ],
    practice: {
      prompt: {
        en: 'Install git with apt (lab form).',
        es: 'Instala git con apt (forma del lab).',
      },
      accept: [
        'sudo apt install git',
        'apt install git',
        {
          cmd: 'pkg install git',
          note: { en: 'Termux install.', es: 'Instalación Termux.' },
        },
        {
          cmd: 'winget install --id Git.Git -e',
          note: { en: 'Windows winget install.', es: 'Instalación winget en Windows.' },
        },
        {
          cmd: 'winget install Git.Git',
          note: { en: 'Shorter winget form.', es: 'Forma corta de winget.' },
        },
      ],
      output: '(simulated) git installed',
      hint: { en: 'sudo apt install git', es: 'sudo apt install git' },
    },
    check: {
      question: {
        en: 'Before installing from a new source you should…',
        es: 'Antes de instalar desde una fuente nueva deberías…',
      },
      choices: [
        { en: 'Disable all backups forever', es: 'Desactivar todos los respaldos para siempre' },
        { en: 'Know why you trust it', es: 'Saber por qué confías en ella' },
        { en: 'Skip reading the name', es: 'No leer el nombre' },
      ],
      answer: 1,
    },
  },
  {
    id: 't6-verify',
    track: 6,
    icon: '04',
    minutes: 8,
    xp: 45,
    title: { en: 'Verify the install', es: 'Verificar la instalación' },
    subtitle: { en: 'git --version / where / Get-Command', es: 'git --version / where / Get-Command' },
    what: {
      en: 'After install, prove the tool is on PATH and runnable. Version flags and “where is this binary?” questions save hours.',
      es: 'Tras instalar, prueba que la herramienta está en PATH y se puede ejecutar. Las banderas de versión y “¿dónde está el binario?” ahorran horas.',
    },
    why: {
      en: 'Installers can succeed while your current terminal still cannot see the tool until PATH refreshes.',
      es: 'El instalador puede triunfar y tu terminal actual aún no ver la herramienta hasta refrescar PATH.',
    },
    where: {
      en: 'git --version everywhere. Windows: where.exe / Get-Command. Linux: which / command -v.',
      es: 'git --version en todos lados. Windows: where.exe / Get-Command. Linux: which / command -v.',
    },
    platforms: {
      windows: {
        en: 'git --version ; Get-Command git',
        es: 'git --version ; Get-Command git',
      },
      linux: {
        en: 'git --version ; which git',
        es: 'git --version ; which git',
      },
      termux: {
        en: 'git --version',
        es: 'git --version',
      },
    },
    breakdown: [
      { part: 'git', meaning: { en: 'the program', es: 'el programa' } },
      { part: '--version', meaning: { en: 'print version and confirm it runs', es: 'imprimir versión y confirmar que corre' } },
    ],
    example: 'git --version',
    reference: [
      {
        name: 'git',
        example: 'git --version',
        purpose: {
          en: 'After install, prove the tool is on PATH and runnable. Version flags and “where is this binary?” questions save hours.',
          es: 'Tras instalar, prueba que la herramienta está en PATH y se puede ejecutar. Las banderas de versión y “¿dónde está el binario?” ahorran horas.',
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
    mistakes: [
      {
        en: 'Assuming install failed because an old terminal window still lacks PATH.',
        es: 'Asumir que falló la instalación porque una ventana vieja aún no tiene PATH.',
      },
    ],
    practice: {
      prompt: {
        en: 'Check that git runs and prints a version.',
        es: 'Comprueba que git corre e imprime una versión.',
      },
      accept: [
        'git --version',
        'git -v',
        {
          cmd: 'Get-Command git',
          note: { en: 'PowerShell location check.', es: 'Comprobación de ubicación en PowerShell.' },
        },
        {
          cmd: 'which git',
          note: { en: 'Linux/Termux path check.', es: 'Comprobación de ruta en Linux/Termux.' },
        },
      ],
      output: 'git version 2.45.0',
      hint: { en: 'git --version', es: 'git --version' },
    },
    check: {
      question: {
        en: 'git --version is useful after install because…',
        es: 'git --version es útil tras instalar porque…',
      },
      choices: [
        { en: 'It formats your drive', es: 'Formatea tu disco' },
        {
          en: 'It proves the tool is reachable and runnable',
          es: 'Prueba que la herramienta es alcanzable y ejecutable',
        },
        { en: 'It only works offline forever', es: 'Solo funciona sin red para siempre' },
      ],
      answer: 1,
    },
  },
  {
    id: 't6-pip-npm',
    track: 6,
    icon: '05',
    minutes: 10,
    xp: 50,
    title: { en: 'Language package managers', es: 'Gestores de paquetes de lenguaje' },
    subtitle: { en: 'pip / npm (plus PowerShell modules)', es: 'pip / npm (y módulos PowerShell)' },
    what: {
      en: 'Besides OS packages, languages have their own managers: pip for Python, npm for Node, and Install-Module for PowerShell.',
      es: 'Además de paquetes del SO, los lenguajes tienen gestores propios: pip para Python, npm para Node e Install-Module para PowerShell.',
    },
    why: {
      en: 'Track 16 (Python) and automation tracks depend on this mental model — OS packages vs language packages.',
      es: 'El track 16 (Python) y los de automatización dependen de este modelo mental — paquetes del SO vs del lenguaje.',
    },
    where: {
      en: 'pip / pip3, npm, Install-Module. Prefer virtual environments for Python projects (deep dive in Track 16).',
      es: 'pip / pip3, npm, Install-Module. Prefiere entornos virtuales en proyectos Python (profundidad en Track 16).',
    },
    platforms: {
      windows: {
        en: 'python -m pip install requests   ;   npm install -g npm',
        es: 'python -m pip install requests   ;   npm install -g npm',
      },
      linux: {
        en: 'python3 -m pip install requests',
        es: 'python3 -m pip install requests',
      },
      termux: {
        en: 'pip install requests   (after Python is installed via pkg)',
        es: 'pip install requests   (después de instalar Python con pkg)',
      },
    },
    breakdown: [
      { part: 'python -m pip', meaning: { en: 'run pip for that Python', es: 'ejecutar pip de ese Python' } },
      { part: 'install requests', meaning: { en: 'add the requests library', es: 'añadir la librería requests' } },
    ],
    example: 'python -m pip install requests',
    reference: [
      {
        name: 'python',
        example: 'python -m pip install requests',
        purpose: {
          en: 'Besides OS packages, languages have their own managers: pip for Python, npm for Node, and Install-Module for PowerShell.',
          es: 'Además de paquetes del SO, los lenguajes tienen gestores propios: pip para Python, npm para Node e Install-Module para PowerShell.',
        },
        syntax: {
          en: 'python [options] [arguments]',
          es: 'python [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) Successfully installed requests',
    mistakes: [
      {
        en: 'Mixing system Python packages with project needs — use venvs when you go deeper.',
        es: 'Mezclar paquetes del Python del sistema con necesidades del proyecto — usa venvs cuando profundices.',
      },
    ],
    practice: {
      prompt: {
        en: 'Install the requests library with pip (lab form).',
        es: 'Instala la librería requests con pip (forma del lab).',
      },
      accept: [
        'python -m pip install requests',
        'python3 -m pip install requests',
        'pip install requests',
        'pip3 install requests',
        {
          cmd: 'npm install lodash',
          note: {
            en: 'npm installs Node packages — example only; this lesson targets pip + requests.',
            es: 'npm instala paquetes de Node — solo ejemplo; esta lección apunta a pip + requests.',
          },
        },
        {
          cmd: 'npm install -g npm',
          note: { en: 'npm updating itself — Node ecosystem, not Python.', es: 'npm actualizándose — ecosistema Node, no Python.' },
        },
      ],
      output: '(simulated) Successfully installed requests',
      hint: { en: 'python -m pip install requests', es: 'python -m pip install requests' },
    },
    check: {
      question: {
        en: 'pip is mainly for…',
        es: 'pip es principalmente para…',
      },
      choices: [
        { en: 'Only printer drivers', es: 'Solo controladores de impresora' },
        { en: 'Python packages', es: 'Paquetes de Python' },
        { en: 'Changing BIOS wallpaper', es: 'Cambiar el fondo del BIOS' },
      ],
      answer: 1,
    },
  },
  {
  "id": "t6-cleanup",
  "track": 6,
  "icon": "06",
  "minutes": 10,
  "xp": 50,
  "title": {
    "en": "Fix broken installs",
    "es": "Arreglar instalaciones rotas"
  },
  "subtitle": {
    "en": "remove / repair / purge",
    "es": "quitar / reparar / purgar"
  },
  "what": {
    "en": "When installs fail half-way, remove the broken package, refresh indexes, reinstall cleanly — avoid Frankenstein toolchains.",
    "es": "Cuando una instalación falla a medias, quita el paquete roto, refresca índices, reinstala limpio — evita toolchains frankenstein."
  },
  "why": {
    "en": "Support tickets often start with “it worked until I forced an upgrade.”",
    "es": "Tickets de soporte empiezan con “funcionaba hasta que forcé una actualización”."
  },
  "where": {
    "en": "apt --purge, winget uninstall, pip uninstall, npm uninstall.",
    "es": "apt --purge, winget uninstall, pip uninstall, npm uninstall."
  },
  "platforms": {
    "windows": {
      "en": "winget uninstall Git.Git",
      "es": "winget uninstall Git.Git"
    },
    "linux": {
      "en": "sudo apt remove --purge broken-pkg",
      "es": "sudo apt remove --purge broken-pkg"
    },
    "termux": {
      "en": "pkg uninstall broken-pkg",
      "es": "pkg uninstall broken-pkg"
    }
  },
  "breakdown": [
    {
      "part": "remove --purge",
      "meaning": {
        "en": "delete package and config",
        "es": "borrar paquete y config"
      }
    },
    {
      "part": "autoremove",
      "meaning": {
        "en": "drop unused dependencies",
        "es": "quitar dependencias sin uso"
      }
    }
  ],
  "example": "sudo apt autoremove",
  "expectedOutput": "(simulated) 0 upgraded, 0 newly installed, 2 to remove",
  "mistakes": [
    {
      "en": "Layering fixes without removing the broken package first",
      "es": "Apilar arreglos sin quitar primero el paquete roto"
    }
  ],
  "practice": {
    "prompt": {
      "en": "Clean unused dependencies (apt autoremove, lab).",
      "es": "Limpia dependencias sin uso (apt autoremove, lab)."
    },
    "accept": [
      "sudo apt autoremove",
      "apt autoremove"
    ],
    "output": "(simulated) 0 upgraded, 0 newly installed, 2 to remove",
    "hint": {
      "en": "sudo apt autoremove",
      "es": "sudo apt autoremove"
    }
  },
  "check": {
    "question": {
      "en": "After a failed package install you should…",
      "es": "Tras un fallo de instalación deberías…"
    },
    "choices": [
      {
        "en": "Ignore errors and keep forcing installs",
        "es": "Ignorar errores y seguir forzando instalaciones"
      },
      {
        "en": "Remove/repair the broken package before retrying",
        "es": "Quitar/reparar el paquete roto antes de reintentar"
      },
      {
        "en": "Delete your entire home folder",
        "es": "Borrar toda tu carpeta home"
      }
    ],
    "answer": 1
  }
}
];
