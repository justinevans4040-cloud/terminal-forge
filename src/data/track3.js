/** Track 3 — Files & Folders (core) */
export const TRACK3 = [
  {
    id: 't3-mkdir',
    track: 3,
    icon: '01',
    minutes: 10,
    xp: 55,
    title: { en: 'Create a folder', es: 'Crear una carpeta' },
    subtitle: { en: 'mkdir projects', es: 'mkdir projects' },
    what: {
      en: 'mkdir creates a new directory. projects is the new folder name. It is created inside your current working directory unless you give an absolute path.',
      es: 'mkdir crea un directorio nuevo. projects es el nombre. Se crea dentro del directorio actual salvo que des una ruta absoluta.',
    },
    why: {
      en: 'Organized folders keep projects, backups, and scripts from mixing.',
      es: 'Carpetas organizadas evitan mezclar proyectos, respaldos y scripts.',
    },
    where: {
      en: 'mkdir on Linux/Termux/PowerShell. cmd also has mkdir / md.',
      es: 'mkdir en Linux/Termux/PowerShell. cmd también tiene mkdir / md.',
    },
    platforms: {
      windows: {
        en: 'mkdir projects or New-Item -ItemType Directory projects.',
        es: 'mkdir projects o New-Item -ItemType Directory projects.',
      },
      linux: {
        en: 'mkdir projects. Use mkdir -p a/b/c to create parents.',
        es: 'mkdir projects. Usa mkdir -p a/b/c para crear padres.',
      },
      termux: { en: 'Same as Linux mkdir.', es: 'Igual que mkdir en Linux.' },
    },
    breakdown: [
      { part: 'mkdir', meaning: { en: 'make directory', es: 'crear directorio' } },
      { part: 'projects', meaning: { en: 'new folder name', es: 'nombre de la carpeta nueva' } },
    ],
    example: 'mkdir projects',
    reference: [
      {
        name: 'mkdir',
        example: 'mkdir projects',
        purpose: {
          en: 'mkdir creates a new directory. projects is the new folder name. It is created inside your current working directory unless you give an absolute path.',
          es: 'mkdir crea un directorio nuevo. projects es el nombre. Se crea dentro del directorio actual salvo que des una ruta absoluta.',
        },
        syntax: {
          en: 'mkdir [options] [arguments]',
          es: 'mkdir [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [
      {
        en: 'If the folder already exists, many shells error — that is normal, not a broken disk.',
        es: 'Si la carpeta ya existe, muchos shells dan error — es normal, no un disco roto.',
      },
      {
        en: 'Creating folders in the wrong place because you skipped pwd.',
        es: 'Crear carpetas en el lugar equivocado por saltarte pwd.',
      },
    ],
    practice: {
      prompt: {
        en: 'Create a folder named projects. (No output is normal — verify with ls.)',
        es: 'Crea una carpeta llamada projects. (Sin salida es normal — verifica con ls.)',
      },
      accept: [
        'mkdir projects',
        {
          cmd: 'md projects',
          note: { en: 'cmd shorthand for mkdir.', es: 'Abreviatura de mkdir en cmd.' },
        },
        {
          cmd: 'New-Item -ItemType Directory projects',
          note: { en: 'Verbose PowerShell form.', es: 'Forma verbosa de PowerShell.' },
        },
      ],
      output: '(no output on success)',
      hint: { en: 'mkdir projects', es: 'mkdir projects' },
    },
    check: {
      question: {
        en: 'Where is projects created by default?',
        es: '¿Dónde se crea projects por defecto?',
      },
      choices: [
        { en: 'Always on another PC', es: 'Siempre en otra PC' },
        { en: 'Inside the current working directory', es: 'Dentro del directorio de trabajo actual' },
        { en: 'Inside ~/.cache only', es: 'Solo dentro de ~/.cache' },
      ],
      answer: 1,
    },
  },
  {
    id: 't3-touch',
    track: 3,
    icon: '02',
    minutes: 8,
    xp: 45,
    title: { en: 'Create an empty file', es: 'Crear un archivo vacío' },
    subtitle: { en: 'touch notes.txt', es: 'touch notes.txt' },
    what: {
      en: 'touch creates an empty file (or updates timestamps). On Windows PowerShell you often use New-Item.',
      es: 'touch crea un archivo vacío (o actualiza marcas de tiempo). En PowerShell de Windows suele usarse New-Item.',
    },
    why: {
      en: 'Placeholders and starter files are how projects begin.',
      es: 'Los archivos iniciales son cómo empiezan los proyectos.',
    },
    where: {
      en: 'Linux/Termux: touch. PowerShell: New-Item file.txt. cmd: type nul > file.txt.',
      es: 'Linux/Termux: touch. PowerShell: New-Item file.txt. cmd: type nul > file.txt.',
    },
    platforms: {
      windows: {
        en: 'New-Item notes.txt is the PowerShell-native approach.',
        es: 'New-Item notes.txt es el enfoque nativo de PowerShell.',
      },
      linux: { en: 'touch notes.txt', es: 'touch notes.txt' },
      termux: { en: 'touch notes.txt', es: 'touch notes.txt' },
    },
    breakdown: [
      { part: 'touch', meaning: { en: 'create/update a file', es: 'crear/actualizar un archivo' } },
      { part: 'notes.txt', meaning: { en: 'filename including extension', es: 'nombre de archivo con extensión' } },
    ],
    example: 'touch notes.txt',
    reference: [
      {
        name: 'touch',
        example: 'touch notes.txt',
        purpose: {
          en: 'touch creates an empty file (or updates timestamps). On Windows PowerShell you often use New-Item.',
          es: 'touch crea un archivo vacío (o actualiza marcas de tiempo). En PowerShell de Windows suele usarse New-Item.',
        },
        syntax: {
          en: 'touch [options] [arguments]',
          es: 'touch [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [
      {
        en: 'Overwriting content — touch on an existing file usually keeps content but updates time.',
        es: 'Sobrescribir contenido — touch en un archivo existente suele conservar contenido y actualizar la hora.',
      },
    ],
    practice: {
      prompt: {
        en: 'Create notes.txt. (No output is normal — verify with ls.)',
        es: 'Crea notes.txt. (Sin salida es normal — verifica con ls.)',
      },
      accept: [
        'touch notes.txt',
        {
          cmd: 'New-Item notes.txt',
          note: { en: 'PowerShell file creation.', es: 'Creación de archivo en PowerShell.' },
        },
        { cmd: 'ni notes.txt', note: { en: 'Alias for New-Item.', es: 'Alias de New-Item.' } },
      ],
      output: '(no output on success)',
      hint: { en: 'touch notes.txt', es: 'touch notes.txt' },
    },
    check: {
      question: {
        en: 'touch notes.txt primarily…',
        es: 'touch notes.txt principalmente…',
      },
      choices: [
        { en: 'mount /dev/sdb1', es: 'mount /dev/sdb1' },
        { en: 'Creates an empty notes.txt (or updates its time)', es: 'Crea notes.txt vacío (o actualiza su hora)' },
        { en: 'mail -s hi user@example.com', es: 'mail -s hi user@example.com' },
      ],
      answer: 1,
    },
  },
  {
    id: 't3-cp',
    track: 3,
    icon: '03',
    minutes: 10,
    xp: 55,
    title: { en: 'Copy a file', es: 'Copiar un archivo' },
    subtitle: { en: 'cp / copy / Copy-Item', es: 'cp / copy / Copy-Item' },
    what: {
      en: 'Copying duplicates a file to a new location while leaving the original.',
      es: 'Copiar duplica un archivo en una nueva ubicación y deja el original.',
    },
    why: {
      en: 'Backups and experiments start with copies — not editing the only original.',
      es: 'Respaldos y experimentos empiezan con copias — no editando el único original.',
    },
    where: {
      en: 'Linux/Termux: cp. Windows cmd: copy. PowerShell: Copy-Item (alias cp, copy).',
      es: 'Linux/Termux: cp. Windows cmd: copy. PowerShell: Copy-Item (alias cp, copy).',
    },
    platforms: {
      windows: {
        en: 'Copy-Item notes.txt projects\\ or copy notes.txt projects\\',
        es: 'Copy-Item notes.txt projects\\ o copy notes.txt projects\\',
      },
      linux: { en: 'cp notes.txt projects/', es: 'cp notes.txt projects/' },
      termux: { en: 'cp notes.txt projects/', es: 'cp notes.txt projects/' },
    },
    breakdown: [
      { part: 'cp', meaning: { en: 'copy', es: 'copiar' } },
      { part: 'notes.txt', meaning: { en: 'source file', es: 'archivo origen' } },
      { part: 'projects/', meaning: { en: 'destination folder', es: 'carpeta destino' } },
    ],
    example: 'cp notes.txt projects/',
    reference: [
      {
        name: 'cp',
        example: 'cp notes.txt projects/',
        purpose: {
          en: 'Copying duplicates a file to a new location while leaving the original.',
          es: 'Copiar duplica un archivo en una nueva ubicación y deja el original.',
        },
        syntax: {
          en: 'cp [options] [arguments]',
          es: 'cp [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [
      {
        en: 'Swapping source and destination.',
        es: 'Intercambiar origen y destino.',
      },
    ],
    practice: {
      prompt: {
        en: 'Copy notes.txt into the projects folder. (Verify with ls projects/.)',
        es: 'Copia notes.txt dentro de la carpeta projects. (Verifica con ls projects/.)',
      },
      accept: [
        'cp notes.txt projects/',
        'cp notes.txt projects/notes.txt',
        {
          cmd: 'copy notes.txt projects\\',
          note: { en: 'cmd-style copy.', es: 'Copia estilo cmd.' },
        },
        {
          cmd: 'Copy-Item notes.txt projects\\',
          note: { en: 'PowerShell Copy-Item.', es: 'Copy-Item de PowerShell.' },
        },
      ],
      output: '(no output on success)',
      hint: { en: 'cp notes.txt projects/', es: 'cp notes.txt projects/' },
    },
    check: {
      question: {
        en: 'After a successful copy…',
        es: 'Tras una copia exitosa…',
      },
      choices: [
        { en: 'The original is always deleted', es: 'El original siempre se borra' },
        { en: 'The original still exists', es: 'El original sigue existiendo' },
        { en: 'The disk is reformatted', es: 'El disco se reformatea' },
      ],
      answer: 1,
    },
  },
  {
    id: 't3-mv',
    track: 3,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'Move or rename', es: 'Mover o renombrar' },
    subtitle: { en: 'mv does both jobs', es: 'mv hace ambos trabajos' },
    what: {
      en: 'mv moves a file to another folder or renames it in place. Windows uses move / Rename-Item.',
      es: 'mv mueve un archivo a otra carpeta o lo renombra. Windows usa move / Rename-Item.',
    },
    why: {
      en: 'Organization without leaving duplicate clutter.',
      es: 'Organizar sin dejar duplicados innecesarios.',
    },
    where: {
      en: 'Linux/Termux: mv. Windows: move, ren, Rename-Item, Move-Item.',
      es: 'Linux/Termux: mv. Windows: move, ren, Rename-Item, Move-Item.',
    },
    platforms: {
      windows: {
        en: 'Move-Item a.txt b.txt renames; Move-Item a.txt folder\\ moves.',
        es: 'Move-Item a.txt b.txt renombra; Move-Item a.txt folder\\ mueve.',
      },
      linux: { en: 'mv old.txt new.txt or mv file.txt folder/', es: 'mv old.txt new.txt o mv file.txt folder/' },
      termux: { en: 'Same as Linux mv.', es: 'Igual que mv en Linux.' },
    },
    breakdown: [
      { part: 'mv', meaning: { en: 'move/rename', es: 'mover/renombrar' } },
      { part: 'draft.txt', meaning: { en: 'source', es: 'origen' } },
      { part: 'final.txt', meaning: { en: 'new name', es: 'nombre nuevo' } },
    ],
    example: 'mv draft.txt final.txt',
    reference: [
      {
        name: 'mv',
        example: 'mv draft.txt final.txt',
        purpose: {
          en: 'mv moves a file to another folder or renames it in place. Windows uses move / Rename-Item.',
          es: 'mv mueve un archivo a otra carpeta o lo renombra. Windows usa move / Rename-Item.',
        },
        syntax: {
          en: 'mv [options] [arguments]',
          es: 'mv [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [
      {
        en: 'Overwriting an existing destination without noticing.',
        es: 'Sobrescribir un destino existente sin notarlo.',
      },
    ],
    practice: {
      prompt: {
        en: 'Rename draft.txt to final.txt. (Verify with ls.)',
        es: 'Renombra draft.txt a final.txt. (Verifica con ls.)',
      },
      accept: [
        'mv draft.txt final.txt',
        {
          cmd: 'ren draft.txt final.txt',
          note: { en: 'cmd rename.', es: 'Renombrar en cmd.' },
        },
        {
          cmd: 'Rename-Item draft.txt final.txt',
          note: { en: 'PowerShell rename.', es: 'Renombrar en PowerShell.' },
        },
      ],
      output: '(no output on success)',
      hint: { en: 'mv draft.txt final.txt', es: 'mv draft.txt final.txt' },
    },
    check: {
      question: {
        en: 'mv can…',
        es: 'mv puede…',
      },
      choices: [
        { en: 'Only print the weather', es: 'Solo imprimir el clima' },
        { en: 'Rename or relocate a file', es: 'Renombrar o reubicar un archivo' },
        { en: 'mv -R games/ /', es: 'mv -R games/ /' },
      ],
      answer: 1,
    },
  },
  {
    id: 't3-rm-safe',
    track: 3,
    icon: '05',
    minutes: 12,
    xp: 70,
    title: { en: 'Delete carefully', es: 'Borrar con cuidado' },
    subtitle: { en: 'rm / del — confirm first', es: 'rm / del — confirma primero' },
    what: {
      en: 'Deletion removes a file from the working tree. Many terminal deletes skip the Recycle Bin.',
      es: 'Borrar quita un archivo del árbol de trabajo. Muchos borrados de terminal no pasan por la Papelera.',
    },
    why: {
      en: 'Terminal Forge teaches safe habits: list, confirm name, then delete — especially before -r / -rf.',
      es: 'Terminal Forge enseña hábitos seguros: listar, confirmar nombre y luego borrar — sobre todo antes de -r / -rf.',
    },
    where: {
      en: 'Linux/Termux: rm. Windows: del / Remove-Item. Avoid rm -rf until you understand it (sim only here).',
      es: 'Linux/Termux: rm. Windows: del / Remove-Item. Evita rm -rf hasta entenderlo (aquí solo sim).',
    },
    platforms: {
      windows: {
        en: 'Remove-Item old.txt or del old.txt. -Recurse is powerful — respect it.',
        es: 'Remove-Item old.txt o del old.txt. -Recurse es poderoso — respétalo.',
      },
      linux: {
        en: 'rm old.txt. Never practice rm -rf / on a real machine.',
        es: 'rm old.txt. Nunca practiques rm -rf / en una máquina real.',
      },
      termux: {
        en: 'Same danger model as Linux. Simulation only in this app.',
        es: 'Mismo modelo de peligro que Linux. Solo simulación en esta app.',
      },
    },
    breakdown: [
      { part: 'rm', meaning: { en: 'remove file', es: 'eliminar archivo' } },
      { part: 'old.txt', meaning: { en: 'target name — double-check it', es: 'nombre objetivo — verifícalo dos veces' } },
    ],
    example: 'rm old.txt',
    reference: [
      {
        name: 'rm',
        example: 'rm old.txt',
        purpose: {
          en: 'Deletion removes a file from the working tree. Many terminal deletes skip the Recycle Bin.',
          es: 'Borrar quita un archivo del árbol de trabajo. Muchos borrados de terminal no pasan por la Papelera.',
        },
        syntax: {
          en: 'rm [options] [arguments]',
          es: 'rm [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(no output on success)',
    mistakes: [
      {
        en: 'Using wildcards (* ) carelessly.',
        es: 'Usar comodines (*) sin cuidado.',
      },
      {
        en: 'Assuming deletes are undoable like the Desktop Recycle Bin.',
        es: 'Asumir que el borrado se deshace como la Papelera del Escritorio.',
      },
    ],
    practice: {
      prompt: {
        en: 'Delete old.txt in the simulation (list first, then rm — verify with ls).',
        es: 'Borra old.txt en la simulación (lista primero, luego rm — verifica con ls).',
      },
      accept: [
        'rm old.txt',
        { cmd: 'del old.txt', note: { en: 'cmd delete.', es: 'Borrado en cmd.' } },
        {
          cmd: 'Remove-Item old.txt',
          note: { en: 'PowerShell delete.', es: 'Borrado en PowerShell.' },
        },
      ],
      output: '(no output on success)',
      hint: { en: 'rm old.txt', es: 'rm old.txt' },
    },
    check: {
      question: {
        en: 'Before rm/del you should…',
        es: 'Antes de rm/del debes…',
      },
      choices: [
        { en: 'Add -rf to every command', es: 'Añadir -rf a cada comando' },
        { en: 'Confirm the exact name and location', es: 'Confirmar el nombre y la ubicación exactos' },
        { en: 'Disable all backups forever', es: 'Desactivar todos los respaldos para siempre' },
      ],
      answer: 1,
    },
  },
  {
    id: 't3-confirm-ls',
    track: 3,
    icon: '06',
    minutes: 8,
    xp: 45,
    title: { en: 'Verify after changes', es: 'Verificar después de cambios' },
    subtitle: { en: 'List again to confirm', es: 'Lista de nuevo para confirmar' },
    what: {
      en: 'After mkdir/cp/mv/rm, list the directory again. Verification is part of the skill — not optional polish.',
      es: 'Tras mkdir/cp/mv/rm, lista el directorio otra vez. Verificar es parte de la habilidad — no un adorno.',
    },
    why: {
      en: 'Silent failures and wrong folders are caught by verification.',
      es: 'Los fallos silenciosos y carpetas equivocadas se atrapan verificando.',
    },
    where: {
      en: 'Use ls / dir / Get-ChildItem after every meaningful change.',
      es: 'Usa ls / dir / Get-ChildItem tras cada cambio importante.',
    },
    platforms: {
      windows: { en: 'dir or Get-ChildItem', es: 'dir o Get-ChildItem' },
      linux: { en: 'ls -la', es: 'ls -la' },
      termux: { en: 'ls -la', es: 'ls -la' },
    },
    breakdown: [{ part: 'ls', meaning: { en: 're-check what exists now', es: 'volver a comprobar qué existe' } }],
    example: 'ls',
    reference: [
      {
        name: 'ls',
        example: 'ls',
        purpose: {
          en: 'After mkdir/cp/mv/rm, list the directory again. Verification is part of the skill — not optional polish.',
          es: 'Tras mkdir/cp/mv/rm, lista el directorio otra vez. Verificar es parte de la habilidad — no un adorno.',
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
    expectedOutput: 'Documents  Downloads  Projects  notes.txt',
    mistakes: [
      {
        en: 'Trusting a command succeeded because it printed nothing — always verify.',
        es: 'Confiar en que un comando funcionó porque no imprimió nada — siempre verifica.',
      },
    ],
    practice: {
      prompt: {
        en: 'List the folder to verify your work.',
        es: 'Lista la carpeta para verificar tu trabajo.',
      },
      accept: ['ls', 'ls -la', 'dir', 'Get-ChildItem', 'gci'],
      output: 'Documents  Downloads  Projects  notes.txt',
      hint: { en: 'ls', es: 'ls' },
    },
    check: {
      question: {
        en: 'Best habit after file changes?',
        es: '¿Mejor hábito tras cambios de archivos?',
      },
      choices: [
        { en: 'Reboot immediately', es: 'Reiniciar de inmediato' },
        { en: 'List and confirm the result', es: 'Listar y confirmar el resultado' },
        { en: 'Ignore all errors', es: 'Ignorar todos los errores' },
      ],
      answer: 1,
    },
  },
];
