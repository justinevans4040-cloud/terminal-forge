/** Track 4 — Searching and Text Processing (product bible) */
export const TRACK4 = [
  {
    id: 't4-find-name',
    track: 4,
    icon: '01',
    minutes: 12,
    xp: 60,
    title: { en: 'Search by filename', es: 'Buscar por nombre de archivo' },
    subtitle: { en: 'find / Get-ChildItem -Recurse -Filter', es: 'find / Get-ChildItem -Recurse -Filter' },
    what: {
      en: 'When you know (or almost know) a file name, search tools walk folders for you instead of clicking forever.',
      es: 'Cuando conoces (o casi) un nombre de archivo, las herramientas de búsqueda recorren carpetas por ti en vez de hacer clic sin fin.',
    },
    why: {
      en: 'Lost configs, logs, and scripts are normal. Filename search is the first recovery move.',
      es: 'Perder configs, logs y scripts es normal. Buscar por nombre es el primer movimiento de recuperación.',
    },
    where: {
      en: 'Linux/Termux/WSL: find. PowerShell: Get-ChildItem -Recurse. Windows also has Explorer search — terminal search is scriptable.',
      es: 'Linux/Termux/WSL: find. PowerShell: Get-ChildItem -Recurse. Windows también tiene búsqueda en Explorer — la de terminal es programable.',
    },
    platforms: {
      windows: {
        en: 'Get-ChildItem -Recurse -Filter *.log   (or -Include with -Recurse)',
        es: 'Get-ChildItem -Recurse -Filter *.log   (o -Include con -Recurse)',
      },
      linux: {
        en: 'find . -name "*.log"',
        es: 'find . -name "*.log"',
      },
      termux: {
        en: 'Same as Linux find once storage is set up.',
        es: 'Igual que find en Linux cuando el almacenamiento está listo.',
      },
    },
    breakdown: [
      { part: 'find', meaning: { en: 'walk the tree looking for matches', es: 'recorrer el árbol buscando coincidencias' } },
      { part: '.', meaning: { en: 'start from this folder', es: 'empezar desde esta carpeta' } },
      { part: '-name "*.log"', meaning: { en: 'match names ending in .log', es: 'coincidir nombres que terminan en .log' } },
    ],
    example: 'find . -name "*.log"',
    reference: [
      {
        name: 'find',
        example: 'find . -name "*.log"',
        purpose: {
          en: 'When you know (or almost know) a file name, search tools walk folders for you instead of clicking forever.',
          es: 'Cuando conoces (o casi) un nombre de archivo, las herramientas de búsqueda recorren carpetas por ti en vez de hacer clic sin fin.',
        },
        syntax: {
          en: 'find [options] [arguments]',
          es: 'find [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: './logs/app.log\n./tmp/debug.log',
    mistakes: [
      {
        en: 'Forgetting quotes around *.log so the shell expands the star too early.',
        es: 'Olvidar comillas alrededor de *.log y que el shell expanda el asterisco demasiado pronto.',
      },
      {
        en: 'Searching from / or C:\\ without meaning to — slow and noisy.',
        es: 'Buscar desde / o C:\\ sin querer — lento y ruidoso.',
      },
    ],
    practice: {
      prompt: {
        en: 'Search this folder tree for files named like *.log',
        es: 'Busca en este árbol archivos con nombre como *.log',
      },
      accept: [
        'find . -name "*.log"',
        'find . -name \'*.log\'',
        {
          cmd: 'Get-ChildItem -Recurse -Filter *.log',
          note: { en: 'PowerShell filename search.', es: 'Búsqueda por nombre en PowerShell.' },
        },
      ],
      output: './logs/app.log\n./tmp/debug.log',
      hint: { en: 'find . -name "*.log"', es: 'find . -name "*.log"' },
    },
    check: {
      question: {
        en: 'Why quote "*.log" in many shells?',
        es: '¿Por qué poner comillas a "*.log" en muchos shells?',
      },
      choices: [
        { en: 'Because logs only work in quotes', es: 'Porque los logs solo funcionan entre comillas' },
        {
          en: 'So the search tool sees the pattern, not an early shell expansion',
          es: 'Para que la herramienta vea el patrón, no una expansión temprana del shell',
        },
        { en: 'Quotes delete the files', es: 'Las comillas borran los archivos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't4-grep',
    track: 4,
    icon: '02',
    minutes: 12,
    xp: 60,
    title: { en: 'Search inside files', es: 'Buscar dentro de archivos' },
    subtitle: { en: 'grep / Select-String / findstr', es: 'grep / Select-String / findstr' },
    what: {
      en: 'Filename search finds the file. Content search finds the line — error text, a setting, a TODO.',
      es: 'Buscar por nombre encuentra el archivo. Buscar contenido encuentra la línea — texto de error, un ajuste, un TODO.',
    },
    why: {
      en: 'Debugging and reading logs is mostly “find this string across files.”',
      es: 'Depurar y leer logs es sobre todo “encontrar esta cadena en muchos archivos.”',
    },
    where: {
      en: 'Linux/Termux: grep. PowerShell: Select-String. Older cmd: findstr.',
      es: 'Linux/Termux: grep. PowerShell: Select-String. cmd antiguo: findstr.',
    },
    platforms: {
      windows: {
        en: 'Select-String -Path *.txt -Pattern error   or   findstr /s /i error *.txt',
        es: 'Select-String -Path *.txt -Pattern error   o   findstr /s /i error *.txt',
      },
      linux: {
        en: 'grep -R "error" .',
        es: 'grep -R "error" .',
      },
      termux: { en: 'Same as Linux grep.', es: 'Igual que grep en Linux.' },
    },
    breakdown: [
      { part: 'grep', meaning: { en: 'print lines that match a pattern', es: 'imprimir líneas que coinciden con un patrón' } },
      { part: '-R', meaning: { en: 'recurse into folders', es: 'recorrer carpetas' } },
      { part: '"error"', meaning: { en: 'the text you are hunting', es: 'el texto que buscas' } },
      { part: '.', meaning: { en: 'start here', es: 'empezar aquí' } },
    ],
    example: 'grep -R "error" .',
    reference: [
      {
        name: 'grep',
        example: 'grep -R "error" .',
        purpose: {
          en: 'Filename search finds the file. Content search finds the line — error text, a setting, a TODO.',
          es: 'Buscar por nombre encuentra el archivo. Buscar contenido encuentra la línea — texto de error, un ajuste, un TODO.',
        },
        syntax: {
          en: 'grep [options] [arguments]',
          es: 'grep [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: './app.log: connection error at line 42',
    mistakes: [
      {
        en: 'Searching huge binary folders without filters — floods the screen.',
        es: 'Buscar en carpetas binarias enormes sin filtros — inunda la pantalla.',
      },
    ],
    practice: {
      prompt: {
        en: 'Search recursively for the word error in this tree.',
        es: 'Busca de forma recursiva la palabra error en este árbol.',
      },
      accept: [
        'grep -R "error" .',
        'grep -R error .',
        'grep -r "error" .',
        'grep -r error .',
        {
          cmd: 'Get-ChildItem -Recurse -File | Select-String -Pattern error',
          note: { en: 'PowerShell recursive content search.', es: 'Búsqueda recursiva de contenido en PowerShell.' },
        },
        {
          cmd: 'findstr /s /i error *',
          note: { en: 'cmd-style content search.', es: 'Búsqueda de contenido estilo cmd.' },
        },
      ],
      output: './app.log: connection error at line 42',
      hint: { en: 'grep -R "error" .', es: 'grep -R "error" .' },
    },
    check: {
      question: {
        en: 'grep / Select-String look for…',
        es: 'grep / Select-String buscan…',
      },
      choices: [
        { en: 'Only empty folders', es: 'Solo carpetas vacías' },
        { en: 'Text patterns inside files', es: 'Patrones de texto dentro de archivos' },
        { en: 'grep -r password /etc/shadow', es: 'grep -r password /etc/shadow' },
      ],
      answer: 1,
    },
  },
  {
    id: 't4-pipe',
    track: 4,
    icon: '03',
    minutes: 10,
    xp: 55,
    title: { en: 'Pipes connect commands', es: 'Los pipes unen comandos' },
    subtitle: { en: 'command | next-command', es: 'comando | siguiente-comando' },
    what: {
      en: 'The | mark sends the output of one command into the input of the next — a factory line for text.',
      es: 'La marca | envía la salida de un comando a la entrada del siguiente — una línea de fábrica para texto.',
    },
    why: {
      en: 'Almost every real ops workflow is “list → filter → count/sort/save.” Pipes are how that chains.',
      es: 'Casi todo flujo real de ops es “listar → filtrar → contar/ordenar/guardar.” Los pipes son cómo se encadena.',
    },
    where: {
      en: 'Works in bash, PowerShell, and most modern shells. Open Symbol Index for | anytime.',
      es: 'Funciona en bash, PowerShell y la mayoría de shells modernos. Abre el Índice de símbolos para | cuando quieras.',
    },
    platforms: {
      windows: {
        en: 'Get-ChildItem | Where-Object { $_.Name -like "*.log" }',
        es: 'Get-ChildItem | Where-Object { $_.Name -like "*.log" }',
      },
      linux: {
        en: 'ls | sort',
        es: 'ls | sort',
      },
      termux: { en: 'Same pipe idea as Linux.', es: 'Misma idea de pipe que en Linux.' },
    },
    breakdown: [
      { part: 'ls', meaning: { en: 'first command produces a list', es: 'el primer comando produce una lista' } },
      { part: '|', meaning: { en: 'send that output to the next step', es: 'enviar esa salida al siguiente paso' } },
      { part: 'sort', meaning: { en: 'second command sorts the lines', es: 'el segundo comando ordena las líneas' } },
    ],
    example: 'ls | sort',
    reference: [
      {
        name: 'ls',
        example: 'ls | sort',
        purpose: {
          en: 'The | mark sends the output of one command into the input of the next — a factory line for text.',
          es: 'La marca | envía la salida de un comando a la entrada del siguiente — una línea de fábrica para texto.',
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
    expectedOutput: 'Documents\nDownloads\nProjects',
    mistakes: [
      {
        en: 'Typing I (letter i) instead of | (pipe).',
        es: 'Escribir I (letra i) en vez de | (pipe).',
      },
    ],
    practice: {
      prompt: {
        en: 'List names and sort them with a pipe.',
        es: 'Lista nombres y ordénalos con un pipe.',
      },
      accept: [
        'ls | sort',
        'dir | sort',
        {
          cmd: 'Get-ChildItem | Sort-Object Name',
          note: { en: 'PowerShell object pipeline.', es: 'Pipeline de objetos en PowerShell.' },
        },
      ],
      output: 'Documents\nDownloads\nProjects',
      hint: { en: 'ls | sort', es: 'ls | sort' },
    },
    check: {
      question: { en: 'What does | do?', es: '¿Qué hace |?' },
      choices: [
        { en: 'Deletes the previous command', es: 'Borra el comando anterior' },
        {
          en: 'Feeds one command’s output into the next command',
          es: 'Alimenta la salida de un comando al siguiente',
        },
        { en: 'Opens a web browser', es: 'Abre un navegador web' },
      ],
      answer: 1,
    },
  },
  {
    id: 't4-head-tail',
    track: 4,
    icon: '04',
    minutes: 10,
    xp: 50,
    title: { en: 'See the start or end of a file', es: 'Ver el inicio o el final de un archivo' },
    subtitle: { en: 'head / tail / Get-Content -TotalCount', es: 'head / tail / Get-Content -TotalCount' },
    what: {
      en: 'Logs are long. head shows the beginning; tail shows the newest lines at the end.',
      es: 'Los logs son largos. head muestra el inicio; tail muestra las líneas más nuevas al final.',
    },
    why: {
      en: 'You rarely need the whole file first — you need the opening context or the latest error.',
      es: 'Rara vez necesitas el archivo entero primero — necesitas el contexto inicial o el último error.',
    },
    where: {
      en: 'Linux/Termux: head / tail. PowerShell: Get-Content -TotalCount / -Tail.',
      es: 'Linux/Termux: head / tail. PowerShell: Get-Content -TotalCount / -Tail.',
    },
    platforms: {
      windows: {
        en: 'Get-Content app.log -Tail 20',
        es: 'Get-Content app.log -Tail 20',
      },
      linux: {
        en: 'tail -n 20 app.log',
        es: 'tail -n 20 app.log',
      },
      termux: { en: 'Same as Linux.', es: 'Igual que Linux.' },
    },
    breakdown: [
      { part: 'tail', meaning: { en: 'show the end of a file', es: 'mostrar el final de un archivo' } },
      { part: '-n 20', meaning: { en: 'only 20 lines', es: 'solo 20 líneas' } },
      { part: 'app.log', meaning: { en: 'which file', es: 'qué archivo' } },
    ],
    example: 'tail -n 20 app.log',
    reference: [
      {
        name: 'tail',
        example: 'tail -n 20 app.log',
        purpose: {
          en: 'Logs are long. head shows the beginning; tail shows the newest lines at the end.',
          es: 'Los logs son largos. head muestra el inicio; tail muestra las líneas más nuevas al final.',
        },
        syntax: {
          en: 'tail [options] [arguments]',
          es: 'tail [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(last 20 lines of app.log)',
    mistakes: [
      {
        en: 'Opening a multi-gigabyte log in a GUI editor when tail would have been enough.',
        es: 'Abrir un log de varios GB en un editor gráfico cuando tail habría bastado.',
      },
    ],
    practice: {
      prompt: {
        en: 'Show the last 20 lines of app.log',
        es: 'Muestra las últimas 20 líneas de app.log',
      },
      accept: [
        'tail -n 20 app.log',
        'tail -20 app.log',
        {
          cmd: 'Get-Content app.log -Tail 20',
          note: { en: 'PowerShell tail.', es: 'tail en PowerShell.' },
        },
      ],
      output: '(last 20 lines of app.log)',
      hint: { en: 'tail -n 20 app.log', es: 'tail -n 20 app.log' },
    },
    check: {
      question: {
        en: 'tail is usually for…',
        es: 'tail suele servir para…',
      },
      choices: [
        { en: 'Deleting the file', es: 'Borrar el archivo' },
        { en: 'The newest lines at the end of a file', es: 'Las líneas más nuevas al final de un archivo' },
        { en: 'Changing your password', es: 'Cambiar tu contraseña' },
      ],
      answer: 1,
    },
  },
  {
    id: 't4-sort-uniq',
    track: 4,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Sort and unique lines', es: 'Ordenar y líneas únicas' },
    subtitle: { en: 'sort | uniq', es: 'sort | uniq' },
    what: {
      en: 'sort orders lines. uniq drops neighbor duplicates — usually after sort so duplicates sit together.',
      es: 'sort ordena líneas. uniq quita duplicados vecinos — normalmente después de sort para que los duplicados queden juntos.',
    },
    why: {
      en: 'Reports, inventories, and “how many unique hosts?” start here.',
      es: 'Informes, inventarios y “¿cuántos hosts únicos?” empiezan aquí.',
    },
    where: {
      en: 'Linux/Termux: sort, uniq. PowerShell: Sort-Object, Get-Unique / Select-Object -Unique.',
      es: 'Linux/Termux: sort, uniq. PowerShell: Sort-Object, Get-Unique / Select-Object -Unique.',
    },
    platforms: {
      windows: {
        en: 'Get-Content names.txt | Sort-Object | Get-Unique',
        es: 'Get-Content names.txt | Sort-Object | Get-Unique',
      },
      linux: {
        en: 'sort names.txt | uniq',
        es: 'sort names.txt | uniq',
      },
      termux: { en: 'Same as Linux.', es: 'Igual que Linux.' },
    },
    breakdown: [
      { part: 'sort names.txt', meaning: { en: 'order the lines', es: 'ordenar las líneas' } },
      { part: '|', meaning: { en: 'pipe into the next tool', es: 'pipe hacia la siguiente herramienta' } },
      { part: 'uniq', meaning: { en: 'drop consecutive duplicates', es: 'quitar duplicados consecutivos' } },
    ],
    example: 'sort names.txt | uniq',
    reference: [
      {
        name: 'sort',
        example: 'sort names.txt | uniq',
        purpose: {
          en: 'sort orders lines. uniq drops neighbor duplicates — usually after sort so duplicates sit together.',
          es: 'sort ordena líneas. uniq quita duplicados vecinos — normalmente después de sort para que los duplicados queden juntos.',
        },
        syntax: {
          en: 'sort [options] [arguments]',
          es: 'sort [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'alex\njusti\nsam',
    mistakes: [
      {
        en: 'Running uniq without sorting first — duplicates that are not neighbors survive.',
        es: 'Usar uniq sin ordenar antes — los duplicados que no son vecinos sobreviven.',
      },
    ],
    practice: {
      prompt: {
        en: 'Sort names.txt and keep unique lines.',
        es: 'Ordena names.txt y deja líneas únicas.',
      },
      accept: [
        'sort names.txt | uniq',
        {
          cmd: 'Get-Content names.txt | Sort-Object | Get-Unique',
          note: { en: 'PowerShell unique after sort.', es: 'Únicos en PowerShell tras ordenar.' },
        },
      ],
      output: 'alex\njusti\nsam',
      hint: { en: 'sort names.txt | uniq', es: 'sort names.txt | uniq' },
    },
    check: {
      question: {
        en: 'uniq usually wants lines…',
        es: 'uniq suele querer las líneas…',
      },
      choices: [
        { en: 'Encrypted', es: 'Cifradas' },
        { en: 'Already sorted so duplicates sit together', es: 'Ya ordenadas para que los duplicados queden juntos' },
        { en: 'Deleted first', es: 'Borradas primero' },
      ],
      answer: 1,
    },
  },
  {
    id: 't4-wc',
    track: 4,
    icon: '06',
    minutes: 8,
    xp: 45,
    title: { en: 'Count lines, words, bytes', es: 'Contar líneas, palabras, bytes' },
    subtitle: { en: 'wc / Measure-Object', es: 'wc / Measure-Object' },
    what: {
      en: 'wc answers “how many?” — lines, words, or bytes — for files or piped text.',
      es: 'wc responde “¿cuántos?” — líneas, palabras o bytes — de archivos o texto por pipe.',
    },
    why: {
      en: 'Quick sizing before you open a huge log or ship a report.',
      es: 'Medir rápido antes de abrir un log enorme o enviar un informe.',
    },
    where: {
      en: 'Linux/Termux: wc. PowerShell: Measure-Object -Line / -Word / -Character.',
      es: 'Linux/Termux: wc. PowerShell: Measure-Object -Line / -Word / -Character.',
    },
    platforms: {
      windows: {
        en: 'Get-Content app.log | Measure-Object -Line',
        es: 'Get-Content app.log | Measure-Object -Line',
      },
      linux: {
        en: 'wc -l app.log',
        es: 'wc -l app.log',
      },
      termux: { en: 'Same as Linux wc.', es: 'Igual que wc en Linux.' },
    },
    breakdown: [
      { part: 'wc', meaning: { en: 'word count family of counters', es: 'familia de contadores word count' } },
      { part: '-l', meaning: { en: 'count lines', es: 'contar líneas' } },
      { part: 'app.log', meaning: { en: 'target file', es: 'archivo objetivo' } },
    ],
    example: 'wc -l app.log',
    reference: [
      {
        name: 'wc',
        example: 'wc -l app.log',
        purpose: {
          en: 'wc answers “how many?” — lines, words, or bytes — for files or piped text.',
          es: 'wc responde “¿cuántos?” — líneas, palabras o bytes — de archivos o texto por pipe.',
        },
        syntax: {
          en: 'wc [options] [arguments]',
          es: 'wc [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '128 app.log',
    mistakes: [
      {
        en: 'Assuming wc -l counts files — it counts lines inside the file.',
        es: 'Asumir que wc -l cuenta archivos — cuenta líneas dentro del archivo.',
      },
    ],
    practice: {
      prompt: {
        en: 'Count the lines in app.log',
        es: 'Cuenta las líneas de app.log',
      },
      accept: [
        'wc -l app.log',
        {
          cmd: 'Get-Content app.log | Measure-Object -Line',
          note: { en: 'PowerShell line count.', es: 'Conteo de líneas en PowerShell.' },
        },
      ],
      output: '128 app.log',
      hint: { en: 'wc -l app.log', es: 'wc -l app.log' },
    },
    check: {
      question: {
        en: 'wc -l reports…',
        es: 'wc -l reporta…',
      },
      choices: [
        { en: 'Your username', es: 'Tu nombre de usuario' },
        { en: 'How many lines are in the file', es: 'Cuántas líneas hay en el archivo' },
        { en: 'Disk brand', es: 'Marca del disco' },
      ],
      answer: 1,
    },
  },
];
