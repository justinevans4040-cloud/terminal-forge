/** Track 2 — Navigation & Paths */
export const TRACK2 = [
  {
    id: 't2-ls',
    track: 2,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'List directory contents', es: 'Listar el contenido' },
    subtitle: { en: 'ls, dir, Get-ChildItem', es: 'ls, dir, Get-ChildItem' },
    what: {
      en: 'Listing shows files and folders in the current directory so you can see what exists before acting.',
      es: 'Listar muestra archivos y carpetas del directorio actual para ver qué existe antes de actuar.',
    },
    why: {
      en: 'You cannot safely move, delete, or edit what you cannot see.',
      es: 'No puedes mover, borrar o editar con seguridad lo que no ves.',
    },
    where: {
      en: 'Linux/Termux: ls. Windows cmd: dir. PowerShell: Get-ChildItem (aliases ls, dir, gci).',
      es: 'Linux/Termux: ls. Windows cmd: dir. PowerShell: Get-ChildItem (alias ls, dir, gci).',
    },
    platforms: {
      windows: {
        en: 'dir and ls often both work in PowerShell.',
        es: 'dir y ls suelen funcionar ambos en PowerShell.',
      },
      linux: {
        en: 'ls -la shows hidden files and details.',
        es: 'ls -la muestra ocultos y detalles.',
      },
      termux: {
        en: 'Same as Linux ls.',
        es: 'Igual que ls en Linux.',
      },
    },
    breakdown: [
      { part: 'ls', meaning: { en: 'list files', es: 'listar archivos' } },
      { part: '-la', meaning: { en: 'long format + almost all (includes hidden)', es: 'formato largo + casi todos (incluye ocultos)' } },
    ],
    example: 'ls',
    reference: [
      {
        name: 'ls',
        example: 'ls',
        purpose: {
          en: 'Listing shows files and folders in the current directory so you can see what exists before acting.',
          es: 'Listar muestra archivos y carpetas del directorio actual para ver qué existe antes de actuar.',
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
    expectedOutput: 'Documents  Downloads  Projects',
    mistakes: [
      {
        en: 'Assuming a missing name means the disk failed — often you are simply in the wrong folder.',
        es: 'Asumir que un nombre ausente = disco roto — a menudo solo estás en la carpeta equivocada.',
      },
    ],
    practice: {
      prompt: { en: 'List files in the current folder.', es: 'Lista archivos de la carpeta actual.' },
      accept: [
        'ls',
        'ls -la',
        'ls -l',
        {
          cmd: 'dir',
          note: {
            en: 'Windows-style listing; same idea as ls.',
            es: 'Listado estilo Windows; misma idea que ls.',
          },
        },
        {
          cmd: 'Get-ChildItem',
          note: {
            en: 'PowerShell native listing cmdlet.',
            es: 'Cmdlet nativo de listado en PowerShell.',
          },
        },
        { cmd: 'gci', note: { en: 'Short alias for Get-ChildItem.', es: 'Alias corto de Get-ChildItem.' } },
      ],
      output: 'Documents  Downloads  Projects',
      hint: { en: 'Try ls or dir', es: 'Prueba ls o dir' },
    },
    check: {
      question: {
        en: 'ls and Get-ChildItem are…',
        es: 'ls y Get-ChildItem son…',
      },
      choices: [
        { en: 'Ways to format the disk', es: 'Formas de formatear el disco' },
        { en: 'Different names for listing contents', es: 'Nombres distintos para listar contenido' },
        { en: 'Git commit tools', es: 'Herramientas de commit de Git' },
      ],
      answer: 1,
    },
  },
  {
    id: 't2-cd',
    track: 2,
    icon: '02',
    minutes: 10,
    xp: 55,
    title: { en: 'Change directory', es: 'Cambiar de directorio' },
    subtitle: { en: 'cd moves your working folder', es: 'cd mueve tu carpeta de trabajo' },
    what: {
      en: 'cd changes the current working directory. Relative paths start from here; absolute paths start from a root.',
      es: 'cd cambia el directorio de trabajo. Las rutas relativas parten de aquí; las absolutas desde una raíz.',
    },
    why: {
      en: 'Almost every file command is relative to where you are.',
      es: 'Casi todo comando de archivos es relativo a dónde estás.',
    },
    where: {
      en: 'cd exists on Windows, Linux, and Termux (behavior differs with drive letters vs /).',
      es: 'cd existe en Windows, Linux y Termux (cambia con letras de unidad vs /).',
    },
    platforms: {
      windows: {
        en: 'cd Documents or Set-Location Documents. Drive letters: cd D:\\',
        es: 'cd Documents o Set-Location Documents. Letras: cd D:\\',
      },
      linux: {
        en: 'cd ~/Projects — ~ is home.',
        es: 'cd ~/Projects — ~ es el home.',
      },
      termux: {
        en: 'cd storage/shared after termux-setup-storage (when configured).',
        es: 'cd storage/shared tras termux-setup-storage (si está configurado).',
      },
    },
    breakdown: [
      { part: 'cd', meaning: { en: 'change directory', es: 'cambiar directorio' } },
      { part: 'Projects', meaning: { en: 'destination folder name', es: 'nombre de la carpeta destino' } },
    ],
    example: 'cd Projects',
    reference: [
      {
        name: 'cd',
        example: 'cd Projects',
        purpose: {
          en: 'cd changes the current working directory. Relative paths start from here; absolute paths start from a root.',
          es: 'cd cambia el directorio de trabajo. Las rutas relativas parten de aquí; las absolutas desde una raíz.',
        },
        syntax: {
          en: 'cd [options] [arguments]',
          es: 'cd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(now in /home/justi/Projects)',
    mistakes: [
      {
        en: 'Forgetting quotes when a folder name has spaces: cd "My Stuff".',
        es: 'Olvidar comillas si el nombre tiene espacios: cd "My Stuff".',
      },
    ],
    practice: {
      prompt: { en: 'Enter the Projects folder.', es: 'Entra a la carpeta Projects.' },
      accept: [
        'cd Projects',
        'cd ./Projects',
        { cmd: 'Set-Location Projects', note: { en: 'PowerShell form of cd.', es: 'Forma PowerShell de cd.' } },
      ],
      output: '(now in /home/justi/Projects)',
      hint: { en: 'cd Projects', es: 'cd Projects' },
    },
    check: {
      question: {
        en: 'After cd, relative commands run…',
        es: 'Después de cd, los comandos relativos corren…',
      },
      choices: [
        { en: 'Always at disk root only', es: 'Siempre solo en la raíz del disco' },
        { en: 'In the new current folder', es: 'En la nueva carpeta actual' },
        { en: 'On another computer automatically', es: 'En otra computadora automáticamente' },
      ],
      answer: 1,
    },
  },
  {
    id: 't2-cd-up',
    track: 2,
    icon: '03',
    minutes: 8,
    xp: 45,
    title: { en: 'Go up one level', es: 'Subir un nivel' },
    subtitle: { en: 'cd .. parent directory', es: 'cd .. directorio padre' },
    what: {
      en: '.. means the parent folder. cd .. moves up one level.',
      es: '.. significa la carpeta padre. cd .. sube un nivel.',
    },
    why: {
      en: 'You often need to back out after entering a deep path.',
      es: 'A menudo necesitas salir tras entrar a una ruta profunda.',
    },
    where: {
      en: 'Same idea on Windows, Linux, and Termux.',
      es: 'Misma idea en Windows, Linux y Termux.',
    },
    platforms: {
      windows: { en: 'cd .. works in PowerShell and cmd.', es: 'cd .. funciona en PowerShell y cmd.' },
      linux: { en: 'cd .. is universal in bash.', es: 'cd .. es universal en bash.' },
      termux: { en: 'Same as Linux.', es: 'Igual que Linux.' },
    },
    breakdown: [
      { part: 'cd', meaning: { en: 'change directory', es: 'cambiar directorio' } },
      { part: '..', meaning: { en: 'parent directory', es: 'directorio padre' } },
    ],
    example: 'cd ..',
    reference: [
      {
        name: 'cd',
        example: 'cd ..',
        purpose: {
          en: '.. means the parent folder. cd .. moves up one level.',
          es: '.. significa la carpeta padre. cd .. sube un nivel.',
        },
        syntax: {
          en: 'cd [options] [arguments]',
          es: 'cd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(now in /home/justi)',
    mistakes: [
      {
        en: 'Confusing .. (parent) with . (current).',
        es: 'Confundir .. (padre) con . (actual).',
      },
    ],
    practice: {
      prompt: { en: 'Move up one directory.', es: 'Sube un directorio.' },
      accept: ['cd ..', 'cd ../'],
      output: '(now in /home/justi)',
      hint: { en: 'cd ..', es: 'cd ..' },
    },
    check: {
      question: { en: '.. refers to…', es: '.. se refiere a…' },
      choices: [
        { en: 'A hidden virus', es: 'Un virus oculto' },
        { en: 'The parent folder', es: 'La carpeta padre' },
        { en: 'Your desktop wallpaper', es: 'El fondo de escritorio' },
      ],
      answer: 1,
    },
  },
  {
    id: 't2-home',
    track: 2,
    icon: '04',
    minutes: 8,
    xp: 45,
    title: { en: 'Jump to your home folder', es: 'Ir a tu carpeta home' },
    subtitle: { en: 'The ~ mark and cd ~', es: 'La marca ~ y cd ~' },
    what: {
      en: 'Your home folder is your personal starting place. The ~ mark is a short way to say "home" on many Linux-style windows (and often in PowerShell too). Open Symbol Index for ~ anytime.',
      es: 'Tu carpeta home es tu punto de partida personal. La marca ~ es un atajo para decir "home" en muchas ventanas estilo Linux (y a menudo en PowerShell también). Abre el Índice de símbolos para ~ cuando quieras.',
    },
    why: {
      en: 'Your projects and settings often live under home. Knowing ~ keeps you from getting lost.',
      es: 'Tus proyectos y ajustes suelen vivir bajo home. Saber ~ evita que te pierdas.',
    },
    where: {
      en: 'Linux/Termux/WSL: ~. PowerShell: $HOME or ~. Windows user profile is similar to home.',
      es: 'Linux/Termux/WSL: ~. PowerShell: $HOME o ~. El perfil de Windows es similar al home.',
    },
    platforms: {
      windows: {
        en: 'cd ~ or cd $HOME in PowerShell; often C:\\Users\\justi.',
        es: 'cd ~ o cd $HOME en PowerShell; a menudo C:\\Users\\justi.',
      },
      linux: { en: 'cd ~ or just cd with no args.', es: 'cd ~ o solo cd sin argumentos.' },
      termux: { en: '~ is Termux home, not Android shared storage by default.', es: '~ es el home de Termux, no el almacenamiento compartido de Android por defecto.' },
    },
    breakdown: [
      { part: 'cd', meaning: { en: 'change directory', es: 'cambiar directorio' } },
      { part: '~', meaning: { en: 'home directory shortcut', es: 'atajo al directorio home' } },
    ],
    example: 'cd ~',
    reference: [
      {
        name: 'cd',
        example: 'cd ~',
        purpose: {
          en: 'Your home folder is your personal starting place. The ~ mark is a short way to say "home" on many Linux-style windows (and often in PowerShell too). Open Symbol Index for ~ anytime.',
          es: 'Tu carpeta home es tu punto de partida personal. La marca ~ es un atajo para decir "home" en muchas ventanas estilo Linux (y a menudo en PowerShell también). Abre el Índice de símbolos para ~ cuando quieras.',
        },
        syntax: {
          en: 'cd [options] [arguments]',
          es: 'cd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(now in /home/justi)',
    mistakes: [
      {
        en: 'Assuming Termux ~ equals phone Downloads — it does not until storage is set up.',
        es: 'Asumir que ~ de Termux es Descargas del teléfono — no, hasta configurar almacenamiento.',
      },
    ],
    practice: {
      prompt: { en: 'Go to your home directory.', es: 'Ve a tu directorio home.' },
      accept: ['cd ~', 'cd', 'cd $HOME', { cmd: 'Set-Location $HOME', note: { en: 'PowerShell home jump.', es: 'Salto a home en PowerShell.' } }],
      output: '(now in /home/justi)',
      hint: { en: 'cd ~', es: 'cd ~' },
    },
    check: {
      question: { en: '~ usually means…', es: '~ suele significar…' },
      choices: [
        { en: 'Root of another PC', es: 'Raíz de otra PC' },
        { en: 'Home directory', es: 'Directorio home' },
        { en: '/var/tmp', es: '/var/tmp' },
      ],
      answer: 1,
    },
  },
  {
    id: 't2-absolute',
    track: 2,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Full paths (from the start)', es: 'Rutas completas (desde el inicio)' },
    subtitle: { en: 'Start from the top of the drive', es: 'Empezar desde arriba del disco' },
    what: {
      en: 'A full path names a place from the top of the drive (C:\\… or /…), not from the folder you are standing in. Pros say "absolute path."',
      es: 'Una ruta completa nombra un lugar desde arriba del disco (C:\\… o /…), no desde la carpeta donde estás. Los pros dicen "ruta absoluta."',
    },
    why: {
      en: 'Scripts and shortcuts need absolute paths so they work no matter where you started.',
      es: 'Scripts y atajos necesitan rutas absolutas para funcionar sin importar dónde empezaste.',
    },
    where: {
      en: 'Windows: C:\\Users\\justi\\file.txt. Linux/Termux: /home/justi/file.txt.',
      es: 'Windows: C:\\Users\\justi\\file.txt. Linux/Termux: /home/justi/file.txt.',
    },
    platforms: {
      windows: {
        en: 'Drive letter + backslashes are common; PowerShell also accepts /.',
        es: 'Letra de unidad + barras invertidas son comunes; PowerShell también acepta /.',
      },
      linux: { en: 'Paths start with /.', es: 'Las rutas empiezan con /.' },
      termux: { en: 'Still Unix-style / paths inside Termux.', es: 'Siguen siendo rutas estilo Unix con / en Termux.' },
    },
    breakdown: [
      { part: 'cd', meaning: { en: 'change directory', es: 'cambiar directorio' } },
      { part: '/home/justi/Documents', meaning: { en: 'absolute destination', es: 'destino absoluto' } },
    ],
    example: 'cd /home/justi/Documents',
    reference: [
      {
        name: 'cd',
        example: 'cd /home/justi/Documents',
        purpose: {
          en: 'A full path names a place from the top of the drive (C:\\… or /…), not from the folder you are standing in. Pros say "absolute path."',
          es: 'Una ruta completa nombra un lugar desde arriba del disco (C:\\… o /…), no desde la carpeta donde estás. Los pros dicen "ruta absoluta."',
        },
        syntax: {
          en: 'cd [options] [arguments]',
          es: 'cd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(now in /home/justi/Documents)',
    mistakes: [
      {
        en: 'Mixing Windows backslashes into Linux paths casually.',
        es: 'Mezclar barras invertidas de Windows en rutas Linux a la ligera.',
      },
    ],
    practice: {
      prompt: {
        en: 'cd to /home/justi/Documents using an absolute path.',
        es: 'Haz cd a /home/justi/Documents con ruta absoluta.',
      },
      accept: ['cd /home/justi/Documents', 'cd /home/justi/Documents/'],
      output: '(now in /home/justi/Documents)',
      hint: { en: 'Start with /home/...', es: 'Empieza con /home/...' },
    },
    check: {
      question: {
        en: 'Absolute paths…',
        es: 'Las rutas absolutas…',
      },
      choices: [
        { en: 'Only work offline', es: 'Solo funcionan sin internet' },
        { en: 'Do not depend on your current folder', es: 'No dependen de tu carpeta actual' },
        { en: 'Always delete files', es: 'Siempre borran archivos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't2-spaces',
    track: 2,
    icon: '06',
    minutes: 8,
    xp: 50,
    title: { en: 'Paths with spaces', es: 'Rutas con espacios' },
    subtitle: { en: 'Quote the name', es: 'Pon comillas al nombre' },
    what: {
      en: 'Spaces split your words apart. Put quotes around folder names with spaces so the computer treats them as one name.',
      es: 'Los espacios parten tus palabras. Pon comillas alrededor de nombres con espacios para que la computadora los trate como un solo nombre.',
    },
    why: {
      en: 'Unquoted spaces cause “too many arguments” or “not found” errors.',
      es: 'Espacios sin comillas causan errores de “demasiados argumentos” o “no encontrado”.',
    },
    where: {
      en: 'All shells. PowerShell also allows the backtick escape (`) before a space, but quotes are clearest.',
      es: 'Todos los shells. PowerShell también permite escape con backtick (`) antes de un espacio, pero las comillas son más claras.',
    },
    platforms: {
      windows: {
        en: 'cd "My Documents" is the reliable habit.',
        es: 'cd "My Documents" es el hábito fiable.',
      },
      linux: { en: 'Same quoting rules.', es: 'Misma regla de comillas.' },
      termux: { en: 'Same quoting rules.', es: 'Misma regla de comillas.' },
    },
    breakdown: [
      { part: 'cd', meaning: { en: 'change directory', es: 'cambiar directorio' } },
      { part: '"My Notes"', meaning: { en: 'one path argument with a space', es: 'un argumento de ruta con espacio' } },
    ],
    example: 'cd "My Notes"',
    reference: [
      {
        name: 'cd',
        example: 'cd "My Notes"',
        purpose: {
          en: 'Spaces split your words apart. Put quotes around folder names with spaces so the computer treats them as one name.',
          es: 'Los espacios parten tus palabras. Pon comillas alrededor de nombres con espacios para que la computadora los trate como un solo nombre.',
        },
        syntax: {
          en: 'cd [options] [arguments]',
          es: 'cd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(now in /home/justi/My Notes)',
    mistakes: [
      {
        en: 'cd My Notes — shell sees two arguments: My and Notes.',
        es: 'cd My Notes — el shell ve dos argumentos: My y Notes.',
      },
    ],
    practice: {
      prompt: {
        en: 'Enter the folder My Notes (with a space).',
        es: 'Entra a la carpeta My Notes (con espacio).',
      },
      accept: ['cd "My Notes"', "cd 'My Notes'"],
      output: '(now in /home/justi/My Notes)',
      hint: { en: 'Use quotes around My Notes', es: 'Usa comillas alrededor de My Notes' },
    },
    check: {
      question: {
        en: 'Why quote My Notes?',
        es: '¿Por qué poner comillas a My Notes?',
      },
      choices: [
        { en: 'To make it uppercase', es: 'Para ponerlo en mayúsculas' },
        { en: 'So the space stays inside one path', es: 'Para que el espacio quede dentro de una sola ruta' },
        { en: 'To delete it', es: 'Para borrarlo' },
      ],
      answer: 1,
    },
  },
];
