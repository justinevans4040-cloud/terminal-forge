/** Track 14 — Bash Scripting (product bible) */
export const TRACK14 = [
  {
    id: 't14-shebang',
    track: 14,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'Scripts and the shebang', es: 'Scripts y el shebang' },
    subtitle: { en: '#!/usr/bin/env bash', es: '#!/usr/bin/env bash' },
    what: {
      en: 'A script is a file of commands. The shebang line tells the OS which interpreter should run it.',
      es: 'Un script es un archivo de comandos. La línea shebang dice al SO qué intérprete debe ejecutarlo.',
    },
    why: {
      en: 'Automation starts when you stop retyping the same five lines.',
      es: 'La automatización empieza cuando dejas de teclear las mismas cinco líneas.',
    },
    where: {
      en: 'Linux/WSL/Termux bash. PowerShell uses .ps1 instead.',
      es: 'bash en Linux/WSL/Termux. PowerShell usa .ps1.',
    },
    platforms: {
      windows: { en: 'Prefer PowerShell scripts on native Windows; WSL can run bash.', es: 'Prefiere scripts PowerShell en Windows nativo; WSL puede correr bash.' },
      linux: { en: 'printf "%s\\n" "#!/usr/bin/env bash" > hello.sh', es: 'printf "%s\\n" "#!/usr/bin/env bash" > hello.sh' },
      termux: { en: 'Same shebang pattern.', es: 'Mismo patrón shebang.' },
    },
    breakdown: [
      { part: '#!', meaning: { en: 'shebang marker', es: 'marca shebang' } },
      { part: '/usr/bin/env bash', meaning: { en: 'find bash on PATH', es: 'encontrar bash en PATH' } },
    ],
    example: 'head -n 1 hello.sh',
    reference: [
      {
        name: 'head',
        example: 'head -n 1 hello.sh',
        purpose: {
          en: 'A script is a file of commands. The shebang line tells the OS which interpreter should run it.',
          es: 'Un script es un archivo de comandos. La línea shebang dice al SO qué intérprete debe ejecutarlo.',
        },
        syntax: {
          en: 'head [options] [arguments]',
          es: 'head [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '#!/usr/bin/env bash',
    mistakes: [{ en: 'Windows line endings breaking shebang on Linux.', es: 'Fines de línea Windows rompiendo shebang en Linux.' }],
    practice: {
      prompt: { en: 'Show the shebang line with head -n 1 hello.sh', es: 'Muestra el shebang con head -n 1 hello.sh' },
      accept: ['head -n 1 hello.sh', 'head -1 hello.sh'],
      output: '#!/usr/bin/env bash',
      hint: { en: 'head -n 1 hello.sh', es: 'head -n 1 hello.sh' },
    },
    check: {
      question: { en: 'A shebang selects…', es: 'Un shebang selecciona…' },
      choices: [
        { en: 'Your wallpaper', es: 'Tu fondo' },
        { en: 'Which interpreter runs the script', es: 'Qué intérprete ejecuta el script' },
        { en: 'GPU brand', es: 'Marca de GPU' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-chmod-x',
    track: 14,
    icon: '02',
    minutes: 8,
    xp: 45,
    title: { en: 'Make a script executable', es: 'Hacer un script ejecutable' },
    subtitle: { en: 'chmod +x', es: 'chmod +x' },
    what: {
      en: 'Unix needs execute permission to run ./script.sh directly.',
      es: 'Unix necesita permiso de ejecución para correr ./script.sh directo.',
    },
    why: {
      en: '“Permission denied” on a script is often missing +x, not a broken file.',
      es: '“Permission denied” en un script suele ser falta de +x, no un archivo roto.',
    },
    where: {
      en: 'Linux/WSL/Termux. Windows PowerShell uses execution policy instead.',
      es: 'Linux/WSL/Termux. PowerShell usa execution policy.',
    },
    platforms: {
      windows: { en: 'In WSL: chmod +x hello.sh', es: 'En WSL: chmod +x hello.sh' },
      linux: { en: 'chmod +x hello.sh', es: 'chmod +x hello.sh' },
      termux: { en: 'chmod +x hello.sh', es: 'chmod +x hello.sh' },
    },
    breakdown: [
      { part: 'chmod +x', meaning: { en: 'add execute permission', es: 'añadir permiso de ejecución' } },
      { part: './hello.sh', meaning: { en: 'run script from this folder', es: 'ejecutar script desde esta carpeta' } },
    ],
    example: 'chmod +x hello.sh',
    reference: [
      {
        name: 'chmod',
        example: 'chmod +x hello.sh',
        purpose: {
          en: 'Unix needs execute permission to run ./script.sh directly.',
          es: 'Unix necesita permiso de ejecución para correr ./script.sh directo.',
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
    mistakes: [{ en: 'chmod 777 on scripts “just in case.”', es: 'chmod 777 en scripts “por si acaso.”' }],
    practice: {
      prompt: { en: 'Make hello.sh executable (verify with ls -l).', es: 'Haz hello.sh ejecutable (verifica con ls -l).' },
      accept: ['chmod +x hello.sh', 'chmod u+x hello.sh'],
      output: '(no output on success)',
      hint: { en: 'chmod +x hello.sh', es: 'chmod +x hello.sh' },
    },
    check: {
      question: { en: 'chmod +x is commonly needed to…', es: 'chmod +x suele necesitarse para…' },
      choices: [
        { en: 'Change the desktop theme', es: 'Cambiar el tema del escritorio' },
        { en: 'Allow running the script as a program', es: 'Permitir ejecutar el script como programa' },
        { en: 'Rename GitHub', es: 'Renombrar GitHub' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-vars',
    track: 14,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'Variables', es: 'Variables' },
    subtitle: { en: 'NAME=value ; echo "$NAME"', es: 'NAME=value ; echo "$NAME"' },
    what: {
      en: 'Variables store values you reuse. Quote expansions to survive spaces.',
      es: 'Las variables guardan valores que reutilizas. Pon comillas en expansiones para sobrevivir espacios.',
    },
    why: {
      en: 'Paths, names, and options should not be hard-coded twenty times.',
      es: 'Rutas, nombres y opciones no deberían hardcodearse veinte veces.',
    },
    where: {
      en: 'bash scripts and interactive shells.',
      es: 'scripts bash y shells interactivos.',
    },
    platforms: {
      windows: { en: 'In PowerShell: $Name = "justi"', es: 'En PowerShell: $Name = "justi"' },
      linux: { en: 'NAME=justi ; echo "$NAME"', es: 'NAME=justi ; echo "$NAME"' },
      termux: { en: 'NAME=justi ; echo "$NAME"', es: 'NAME=justi ; echo "$NAME"' },
    },
    breakdown: [
      { part: 'NAME=justi', meaning: { en: 'assign a value', es: 'asignar un valor' } },
      { part: '"$NAME"', meaning: { en: 'expand safely', es: 'expandir con seguridad' } },
    ],
    example: 'NAME=justi; echo "$NAME"',
    reference: [
      {
        name: 'NAME=justi;',
        example: 'NAME=justi; echo "$NAME"',
        purpose: {
          en: 'Variables store values you reuse. Quote expansions to survive spaces.',
          es: 'Las variables guardan valores que reutilizas. Pon comillas en expansiones para sobrevivir espacios.',
        },
        syntax: {
          en: 'NAME=justi; [options] [arguments]',
          es: 'NAME=justi; [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'justi',
    mistakes: [{ en: 'spaces around = in bash assignments.', es: 'espacios alrededor de = en asignaciones bash.' }],
    practice: {
      prompt: { en: 'Set NAME=justi and echo it.', es: 'Pon NAME=justi y haz echo.' },
      accept: [
        'NAME=justi; echo "$NAME"',
        'NAME=justi; echo $NAME',
        'NAME=justi && echo "$NAME"',
      ],
      output: 'justi',
      hint: { en: 'NAME=justi; echo "$NAME"', es: 'NAME=justi; echo "$NAME"' },
    },
    check: {
      question: { en: 'In bash, prefer echoing…', es: 'En bash, prefieres hacer echo de…' },
      choices: [
        { en: 'Unquoted expansions always', es: 'Expansiones sin comillas siempre' },
        { en: '"$NAME" with quotes', es: '"$NAME" con comillas' },
        { en: 'Nothing ever', es: 'Nada nunca' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-if',
    track: 14,
    icon: '04',
    minutes: 12,
    xp: 55,
    title: { en: 'Conditions', es: 'Condiciones' },
    subtitle: { en: 'if [ -f file ]; then', es: 'if [ -f file ]; then' },
    what: {
      en: 'if/then branches let scripts react — file exists, command succeeded, string matches.',
      es: 'if/then deja reaccionar — existe archivo, comando ok, cadena coincide.',
    },
    why: {
      en: 'Safe automation checks before it destroys.',
      es: 'La automatización segura comprueba antes de destruir.',
    },
    where: {
      en: 'bash. PowerShell has if similarly with different syntax.',
      es: 'bash. PowerShell tiene if con otra sintaxis.',
    },
    platforms: {
      windows: { en: 'if (Test-Path note.txt) { "yes" }', es: 'if (Test-Path note.txt) { "yes" }' },
      linux: { en: 'if [ -f note.txt ]; then echo yes; fi', es: 'if [ -f note.txt ]; then echo yes; fi' },
      termux: { en: 'Same bash tests.', es: 'Mismas pruebas bash.' },
    },
    breakdown: [
      { part: '[ -f note.txt ]', meaning: { en: 'test that a regular file exists', es: 'probar que existe un archivo regular' } },
      { part: 'then / fi', meaning: { en: 'branch body delimiters', es: 'delimitadores del cuerpo de la rama' } },
    ],
    example: 'if [ -f note.txt ]; then echo yes; fi',
    reference: [
      {
        name: 'if',
        example: 'if [ -f note.txt ]; then echo yes; fi',
        purpose: {
          en: 'if/then branches let scripts react — file exists, command succeeded, string matches.',
          es: 'if/then deja reaccionar — existe archivo, comando ok, cadena coincide.',
        },
        syntax: {
          en: 'if [options] [arguments]',
          es: 'if [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'yes',
    mistakes: [{ en: 'Forgetting spaces inside [ ].', es: 'Olvidar espacios dentro de [ ].' }],
    practice: {
      prompt: { en: 'Test file note.txt and echo yes if present.', es: 'Prueba note.txt y echo yes si existe.' },
      accept: [
        'if [ -f note.txt ]; then echo yes; fi',
        'if [ -f note.txt ]; then echo "yes"; fi',
        { cmd: 'if (Test-Path note.txt) { "yes" }', note: { en: 'PowerShell form.', es: 'Forma PowerShell.' } },
      ],
      output: 'yes',
      hint: { en: 'if [ -f note.txt ]; then echo yes; fi', es: 'if [ -f note.txt ]; then echo yes; fi' },
    },
    check: {
      question: { en: '[ -f file ] checks…', es: '[ -f file ] comprueba…' },
      choices: [
        { en: 'GPU clock speed', es: 'Reloj de GPU' },
        { en: 'Whether a regular file exists', es: 'Si existe un archivo regular' },
        { en: 'Font kerning', es: 'Kerning de fuentes' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-loop',
    track: 14,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Loops', es: 'Bucles' },
    subtitle: { en: 'for f in *.txt; do', es: 'for f in *.txt; do' },
    what: {
      en: 'Loops repeat work across files or lists — rename batches, check many paths, build reports.',
      es: 'Los bucles repiten trabajo sobre archivos o listas — renombrar lotes, revisar rutas, armar informes.',
    },
    why: {
      en: 'Capstone automation is mostly disciplined loops with checks.',
      es: 'La automatización capstone es sobre todo bucles disciplinados con comprobaciones.',
    },
    where: {
      en: 'bash for/while; PowerShell foreach.',
      es: 'for/while en bash; foreach en PowerShell.',
    },
    platforms: {
      windows: { en: 'foreach ($f in Get-ChildItem *.txt) { $f.Name }', es: 'foreach ($f in Get-ChildItem *.txt) { $f.Name }' },
      linux: { en: 'for f in *.txt; do echo "$f"; done', es: 'for f in *.txt; do echo "$f"; done' },
      termux: { en: 'Same bash for-loop.', es: 'Mismo for de bash.' },
    },
    breakdown: [
      { part: 'for f in *.txt', meaning: { en: 'iterate matching names', es: 'iterar nombres que coinciden' } },
      { part: 'do ... done', meaning: { en: 'loop body', es: 'cuerpo del bucle' } },
    ],
    example: 'for f in *.txt; do echo "$f"; done',
    reference: [
      {
        name: 'for',
        example: 'for f in *.txt; do echo "$f"; done',
        purpose: {
          en: 'Loops repeat work across files or lists — rename batches, check many paths, build reports.',
          es: 'Los bucles repiten trabajo sobre archivos o listas — renombrar lotes, revisar rutas, armar informes.',
        },
        syntax: {
          en: 'for [options] [arguments]',
          es: 'for [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'a.txt\nb.txt',
    mistakes: [{ en: 'Unquoted "$f" when names have spaces.', es: '"$f" sin comillas cuando hay espacios.' }],
    practice: {
      prompt: { en: 'Loop *.txt and echo each name.', es: 'Recorre *.txt y haz echo de cada nombre.' },
      accept: [
        'for f in *.txt; do echo "$f"; done',
        'for f in *.txt; do echo $f; done',
        { cmd: 'foreach ($f in Get-ChildItem *.txt) { $f.Name }', note: { en: 'PowerShell foreach.', es: 'foreach en PowerShell.' } },
      ],
      output: 'a.txt\nb.txt',
      hint: { en: 'for f in *.txt; do echo "$f"; done', es: 'for f in *.txt; do echo "$f"; done' },
    },
    check: {
      question: { en: 'A for-loop is for…', es: 'Un for sirve para…' },
      choices: [
        { en: 'Changing only BIOS color', es: 'Cambiar solo el color del BIOS' },
        { en: 'Repeating work across a list', es: 'Repetir trabajo sobre una lista' },
        { en: 'Deleting PATH permanently', es: 'Borrar PATH para siempre' },
      ],
      answer: 1,
    },
  },
];
