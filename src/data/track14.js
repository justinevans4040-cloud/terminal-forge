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
  {
    id: 't14-args',
    track: 14,
    icon: '06',
    minutes: 10,
    xp: 55,
    title: { en: 'Positional arguments', es: 'Argumentos posicionales' },
    subtitle: { en: '$1 $2 …', es: '$1 $2 …' },
    what: {
      en: 'Inside a script, $1 is the first argument, $2 the second, and $@ is all of them.',
      es: 'Dentro de un script, $1 es el primer argumento, $2 el segundo y $@ son todos.',
    },
    why: {
      en: 'One script can run on many files without editing the code each time.',
      es: 'Un script puede trabajar en muchos archivos sin editar el código cada vez.',
    },
    where: { en: 'bash scripts. PowerShell uses param().', es: 'scripts bash. PowerShell usa param().' },
    platforms: {
      windows: { en: 'WSL: bash greet.sh Ada', es: 'WSL: bash greet.sh Ada' },
      linux: { en: 'bash greet.sh Ada', es: 'bash greet.sh Ada' },
      termux: { en: 'Same $1 pattern.', es: 'Mismo patrón $1.' },
    },
    breakdown: [
      { part: '$1', meaning: { en: 'first argument', es: 'primer argumento' } },
      { part: 'echo "$1"', meaning: { en: 'print it safely', es: 'imprimirlo con seguridad' } },
    ],
    example: 'bash greet.sh Ada',
    expectedOutput: 'Hello Ada',
    mistakes: [{ en: 'Forgetting quotes when names have spaces.', es: 'Olvidar comillas cuando hay espacios.' }],
    practice: {
      prompt: { en: 'Run greet.sh with argument Ada.', es: 'Ejecuta greet.sh con el argumento Ada.' },
      accept: ['bash greet.sh Ada', './greet.sh Ada'],
      output: 'Hello Ada',
      hint: { en: 'bash greet.sh Ada', es: 'bash greet.sh Ada' },
    },
    check: {
      question: { en: '$1 means…', es: '$1 significa…' },
      choices: [
        { en: 'CPU core count', es: 'Número de núcleos' },
        { en: 'First script argument', es: 'Primer argumento del script' },
        { en: 'Line one of /etc/passwd only', es: 'Solo la línea uno de /etc/passwd' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-functions',
    track: 14,
    icon: '08',
    minutes: 11,
    xp: 60,
    title: { en: 'Functions', es: 'Funciones' },
    subtitle: { en: 'name() { … }', es: 'nombre() { … }' },
    what: {
      en: 'Functions group commands behind a name you can call many times in one script.',
      es: 'Las funciones agrupan comandos bajo un nombre que puedes llamar muchas veces en un script.',
    },
    why: {
      en: 'Readable scripts use small functions instead of copy-paste blocks.',
      es: 'Los scripts legibles usan funciones pequeñas en lugar de bloques copiados.',
    },
    where: { en: 'bash functions before use.', es: 'funciones bash antes de usarlas.' },
    platforms: {
      windows: { en: 'WSL bash functions.', es: 'Funciones bash en WSL.' },
      linux: { en: 'say_hi(){ echo hi; }; say_hi', es: 'say_hi(){ echo hi; }; say_hi' },
      termux: { en: 'Same syntax.', es: 'Misma sintaxis.' },
    },
    breakdown: [
      { part: 'say_hi()', meaning: { en: 'define function', es: 'definir función' } },
      { part: 'say_hi', meaning: { en: 'call it', es: 'llamarla' } },
    ],
    example: 'bash -c \'say_hi(){ echo hi; }; say_hi\'',
    expectedOutput: 'hi',
    mistakes: [{ en: 'Missing () in the function name.', es: 'Falta () en el nombre de la función.' }],
    practice: {
      prompt: { en: 'Run the one-liner that defines and calls say_hi.', es: 'Ejecuta el one-liner que define y llama say_hi.' },
      accept: ['bash -c \'say_hi(){ echo hi; }; say_hi\'', "bash -c \"say_hi(){ echo hi; }; say_hi\""],
      output: 'hi',
      hint: { en: 'bash -c \'say_hi(){ echo hi; }; say_hi\'', es: 'bash -c \'say_hi(){ echo hi; }; say_hi\'' },
    },
    check: {
      question: { en: 'A bash function is declared with…', es: 'Una función bash se declara con…' },
      choices: [
        { en: 'fn name:', es: 'fn nombre:' },
        { en: 'name() { commands; }', es: 'nombre() { comandos; }' },
        { en: 'function=GPU', es: 'function=GPU' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-case',
    track: 14,
    icon: '09',
    minutes: 10,
    xp: 55,
    title: { en: 'case branches', es: 'Ramas case' },
    subtitle: { en: 'case $1 in … esac', es: 'case $1 in … esac' },
    what: {
      en: 'case matches a value against patterns — cleaner than many nested ifs for menus.',
      es: 'case compara un valor con patrones — más limpio que muchos if anidados para menús.',
    },
    why: {
      en: 'CLI tools and deploy scripts often branch on a single flag or subcommand.',
      es: 'Las herramientas CLI y scripts de deploy suelen ramificar por una bandera o subcomando.',
    },
    where: { en: 'bash case/esac.', es: 'bash case/esac.' },
    platforms: {
      windows: { en: 'WSL bash case.', es: 'case en bash WSL.' },
      linux: { en: 'case $1 in start) echo go;; esac', es: 'case $1 in start) echo go;; esac' },
      termux: { en: 'Same case syntax.', es: 'Misma sintaxis case.' },
    },
    breakdown: [
      { part: 'case $1 in', meaning: { en: 'start match', es: 'iniciar comparación' } },
      { part: 'esac', meaning: { en: 'end case', es: 'fin del case' } },
    ],
    example: 'bash -c \'case $1 in start) echo go;; esac\' -- start',
    expectedOutput: 'go',
    mistakes: [{ en: 'Forgetting ;; between patterns.', es: 'Olvidar ;; entre patrones.' }],
    practice: {
      prompt: { en: 'Run the case one-liner with argument start.', es: 'Ejecuta el one-liner case con argumento start.' },
      accept: ['bash -c \'case $1 in start) echo go;; esac\' -- start'],
      output: 'go',
      hint: { en: 'bash -c \'case $1 in start) echo go;; esac\' -- start', es: 'bash -c \'case $1 in start) echo go;; esac\' -- start' },
    },
    check: {
      question: { en: 'case ends with…', es: 'case termina con…' },
      choices: [
        { en: 'endif', es: 'endif' },
        { en: 'esac', es: 'esac' },
        { en: 'donecase', es: 'donecase' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-exit',
    track: 14,
    icon: '10',
    minutes: 8,
    xp: 50,
    title: { en: 'Exit codes', es: 'Códigos de salida' },
    subtitle: { en: 'echo $?', es: 'echo $?' },
    what: {
      en: 'Every command returns an exit code. 0 means success; other numbers mean failure kinds.',
      es: 'Cada comando devuelve un código de salida. 0 es éxito; otros números indican tipos de fallo.',
    },
    why: {
      en: 'Scripts use if cmd; then … and CI stops on non-zero exits.',
      es: 'Los scripts usan if cmd; then … y CI se detiene con salidas distintas de cero.',
    },
    where: { en: 'bash $?. PowerShell: $LASTEXITCODE.', es: 'bash $?. PowerShell: $LASTEXITCODE.' },
    platforms: {
      windows: { en: 'WSL: true; echo $?', es: 'WSL: true; echo $?' },
      linux: { en: 'true; echo $?', es: 'true; echo $?' },
      termux: { en: 'Same $? read.', es: 'Misma lectura $?.' },
    },
    breakdown: [
      { part: 'true', meaning: { en: 'always succeeds', es: 'siempre tiene éxito' } },
      { part: 'echo $?', meaning: { en: 'print last exit code', es: 'imprime el último código' } },
    ],
    example: 'true; echo $?',
    expectedOutput: '0',
    mistakes: [{ en: 'Checking $? before running the command you care about.', es: 'Mirar $? antes del comando que te importa.' }],
    practice: {
      prompt: { en: 'Run true then print exit code with echo $?.', es: 'Ejecuta true y luego imprime el código con echo $?.' },
      accept: ['true; echo $?', 'true && echo $?'],
      output: '0',
      hint: { en: 'true; echo $?', es: 'true; echo $?' },
    },
    check: {
      question: { en: 'Exit code 0 means…', es: 'Código de salida 0 significa…' },
      choices: [
        { en: 'Out of disk space always', es: 'Siempre sin espacio en disco' },
        { en: 'Success', es: 'Éxito' },
        { en: 'Script is still running', es: 'El script sigue ejecutándose' },
      ],
      answer: 1,
    },
  },
  {
    id: 't14-quoting',
    track: 14,
    icon: '11',
    minutes: 10,
    xp: 55,
    title: { en: 'Quoting rules', es: 'Reglas de comillas' },
    subtitle: { en: '"$var" vs $var', es: '"$var" vs $var' },
    what: {
      en: 'Double quotes expand variables but keep words together. Single quotes are literal.',
      es: 'Las comillas dobles expanden variables pero mantienen palabras juntas. Las simples son literales.',
    },
    why: {
      en: 'Most “my script broke on filenames with spaces” bugs are quoting bugs.',
      es: 'La mayoría de “mi script falló con espacios” son bugs de comillas.',
    },
    where: { en: 'bash quoting.', es: 'comillas en bash.' },
    platforms: {
      windows: { en: 'WSL echo with quotes.', es: 'echo con comillas en WSL.' },
      linux: { en: 'echo "$USER"', es: 'echo "$USER"' },
      termux: { en: 'Same quoting.', es: 'Mismas comillas.' },
    },
    breakdown: [
      { part: '"$USER"', meaning: { en: 'expand inside doubles', es: 'expandir dentro de dobles' } },
      { part: "'$USER'", meaning: { en: 'literal $USER text', es: 'texto literal $USER' } },
    ],
    example: 'echo "$USER"',
    expectedOutput: 'justi',
    mistakes: [{ en: 'Unquoted $USER when building paths.', es: '$USER sin comillas al armar rutas.' }],
    practice: {
      prompt: { en: 'Echo your username with double quotes.', es: 'Haz echo de tu usuario con comillas dobles.' },
      accept: ['echo "$USER"', 'echo "${USER}"'],
      output: 'justi',
      hint: { en: 'echo "$USER"', es: 'echo "$USER"' },
    },
    check: {
      question: { en: 'Single-quoted text is…', es: 'Texto entre comillas simples es…' },
      choices: [
        { en: 'Always expanded', es: 'Siempre expandido' },
        { en: 'Always literal', es: 'Siempre literal' },
        { en: 'A JSON object', es: 'Un objeto JSON' },
      ],
      answer: 1,
    },
  },
];
