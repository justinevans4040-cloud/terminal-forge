/** Track 1 — Terminal Foundations (rich guided lessons) */
export const TRACK1 = [
  {
    id: 't1-what-terminal',
    track: 1,
    icon: '01',
    minutes: 8,
    xp: 40,
    title: { en: 'What a terminal is', es: 'Qué es una terminal' },
    subtitle: { en: 'A text window — not magic', es: 'Una ventana de texto — no magia' },
    what: {
      en: 'A terminal is a text window. You type instructions. The computer answers in text. Behind the scenes, a small program reads what you type — on Windows that is often PowerShell; on Linux and phones it might be bash. Pros call that program a “shell.” You do not need that word yet.',
      es: 'Una terminal es una ventana de texto. Escribes instrucciones. La computadora responde en texto. Por detrás, un programa pequeño lee lo que escribes — en Windows suele ser PowerShell; en Linux y teléfonos puede ser bash. Los pros lo llaman “shell.” Todavía no necesitas esa palabra.',
    },
    why: {
      en: 'Vibe-coded apps, Git, servers, and phone tools often show you this window when something breaks. Reading it is how you understand how your product is really built.',
      es: 'Las apps hechas con IA, Git, servidores y herramientas del teléfono suelen mostrar esta ventana cuando algo falla. Leerla es entender cómo se construye de verdad tu producto.',
    },
    where: {
      en: 'Windows Terminal, PowerShell, the old Command Prompt, Linux terminals, and Termux on Android.',
      es: 'Windows Terminal, PowerShell, el Símbolo del sistema, terminales Linux y Termux en Android.',
    },
    platforms: {
      windows: {
        en: 'Open Windows Terminal or PowerShell from Start. Windows Terminal is nicer (tabs).',
        es: 'Abre Windows Terminal o PowerShell desde Inicio. Windows Terminal es más cómodo (pestañas).',
      },
      linux: {
        en: 'Open the Terminal app, or use WSL inside Windows Terminal.',
        es: 'Abre la app Terminal, o usa WSL dentro de Windows Terminal.',
      },
      termux: {
        en: 'Open Termux from your Android app list. It feels like a tiny Linux box on the phone.',
        es: 'Abre Termux desde la lista de apps. Se siente como una cajita Linux en el teléfono.',
      },
    },
    breakdown: [
      { part: 'waiting line', meaning: { en: 'The line that says “type here” (often ends with $ or >)', es: 'La línea que dice “escribe aquí” (suele terminar en $ o >)' } },
      { part: 'command', meaning: { en: 'The instruction you type', es: 'La instrucción que escribes' } },
      { part: 'reply', meaning: { en: 'What the computer prints back', es: 'Lo que la computadora imprime de vuelta' } },
    ],
    example: 'echo "ready"',
    reference: [
      {
        name: 'echo',
        example: 'echo "ready"',
        purpose: {
          en: 'A terminal is a text window. You type instructions. The computer answers in text. Behind the scenes, a small program reads what you type — on Windows that is often PowerShell; on Linux and phones it might be bash. Pros call that program a “shell.” You do not need that word yet.',
          es: 'Una terminal es una ventana de texto. Escribes instrucciones. La computadora responde en texto. Por detrás, un programa pequeño lee lo que escribes — en Windows suele ser PowerShell; en Linux y teléfonos puede ser bash. Los pros lo llaman “shell.” Todavía no necesitas esa palabra.',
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
    expectedOutput: 'ready',
    mistakes: [
      {
        en: 'Thinking “terminal = only Linux.” Windows has this window too.',
        es: 'Creer que “terminal = solo Linux.” Windows también tiene esta ventana.',
      },
      {
        en: 'Pasting something you do not understand from a chat or blog.',
        es: 'Pegar algo que no entiendes de un chat o un blog.',
      },
    ],
    practice: {
      prompt: {
        en: 'Print the word ready using echo (safe practice box).',
        es: 'Imprime la palabra ready usando echo (caja segura).',
      },
      accept: [
        'echo ready',
        'echo "ready"',
        { cmd: 'Write-Output ready', note: { en: 'PowerShell way to print text.', es: 'Forma PowerShell de imprimir texto.' } },
      ],
      output: 'ready',
      hint: {
        en: 'Try: echo "ready"',
        es: 'Prueba: echo "ready"',
      },
    },
    check: {
      question: {
        en: 'What is a terminal, in plain words?',
        es: '¿Qué es una terminal, en palabras claras?',
      },
      choices: [
        { en: 'Only a place that draws icons', es: 'Solo un sitio que dibuja iconos' },
        { en: 'A text window where you type instructions and read replies', es: 'Una ventana de texto donde escribes instrucciones y lees respuestas' },
        { en: 'A button that deletes all your files', es: 'Un botón que borra todos tus archivos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-prompt',
    track: 1,
    icon: '02',
    minutes: 8,
    xp: 45,
    title: { en: 'Reading the waiting line', es: 'Leer la línea que espera' },
    subtitle: { en: 'Know who and where you are', es: 'Saber quién y dónde estás' },
    what: {
      en: 'Before you type, the computer shows a waiting line. It often tells you who you are, which machine, and which folder. When it ends with $ or >, it is your turn. (Pros call this line the “prompt.” Open the Symbol Index for $ and > anytime.)',
      es: 'Antes de escribir, la computadora muestra una línea que espera. Suele decir quién eres, qué máquina y qué carpeta. Si termina en $ o >, es tu turno. (Los pros llaman a esto “prompt.” Abre el Índice de símbolos para $ y > cuando quieras.)',
    },
    why: {
      en: 'If you ignore that line, you type in the wrong folder and break the wrong thing — including your own projects.',
      es: 'Si ignoras esa línea, escribes en la carpeta equivocada y rompes lo incorrecto — incluso tus propios proyectos.',
    },
    where: {
      en: 'Every terminal window. Looks change: PowerShell, bash, cmd, Termux.',
      es: 'En toda ventana de terminal. Cambia el aspecto: PowerShell, bash, cmd, Termux.',
    },
    platforms: {
      windows: {
        en: 'PowerShell often shows PS C:\\Users\\justi>. The old cmd shows C:\\Users\\justi>.',
        es: 'PowerShell suele mostrar PS C:\\Users\\justi>. El cmd antiguo muestra C:\\Users\\justi>.',
      },
      linux: {
        en: 'Common look: justi@justinlenovo:~/folder$',
        es: 'Aspecto común: justi@justinlenovo:~/carpeta$',
      },
      termux: {
        en: 'Often ends like ~ $ for your Termux home folder.',
        es: 'A menudo termina como ~ $ en la carpeta home de Termux.',
      },
    },
    breakdown: [
      { part: 'justi@justinlenovo', meaning: { en: 'Who you are and which computer', es: 'Quién eres y en qué computadora' } },
      { part: '~ or path', meaning: { en: 'Hint of the folder you are in', es: 'Pista de la carpeta donde estás' } },
      { part: '$ or >', meaning: { en: 'Ready — your turn to type', es: 'Listo — tu turno de escribir' } },
    ],
    example: 'whoami',
    reference: [
      {
        name: 'whoami',
        example: 'whoami',
        purpose: {
          en: 'Before you type, the computer shows a waiting line. It often tells you who you are, which machine, and which folder. When it ends with $ or >, it is your turn. (Pros call this line the “prompt.” Open the Symbol Index for $ and > anytime.)',
          es: 'Antes de escribir, la computadora muestra una línea que espera. Suele decir quién eres, qué máquina y qué carpeta. Si termina en $ o >, es tu turno. (Los pros llaman a esto “prompt.” Abre el Índice de símbolos para $ y > cuando quieras.)',
        },
        syntax: {
          en: 'whoami [options] [arguments]',
          es: 'whoami [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'justi',
    mistakes: [
      {
        en: 'Missing that you are in a powerful “admin” session — extra care needed.',
        es: 'No notar que estás en una sesión “admin” poderosa — hay que tener más cuidado.',
      },
    ],
    practice: {
      prompt: {
        en: 'Ask who you are with whoami.',
        es: 'Pregunta quién eres con whoami.',
      },
      accept: [
        'whoami',
        {
          cmd: 'echo %USERNAME%',
          note: {
            en: 'cmd.exe only — use whoami in bash/PowerShell/WSL.',
            es: 'Solo cmd.exe — usa whoami en bash/PowerShell/WSL.',
          },
        },
      ],
      output: 'justi',
      hint: { en: 'One word: whoami', es: 'Una palabra: whoami' },
    },
    check: {
      question: {
        en: 'What does $ at the end of the waiting line usually mean?',
        es: '¿Qué significa normalmente $ al final de la línea que espera?',
      },
      choices: [
        { en: 'The computer is offline', es: 'La computadora está sin red' },
        { en: 'The computer is waiting for your command', es: 'La computadora espera tu comando' },
        { en: 'A file was deleted', es: 'Se borró un archivo' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-pwd',
    track: 1,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'Where am I?', es: '¿Dónde estoy?' },
    subtitle: { en: 'Print the working directory', es: 'Imprime el directorio de trabajo' },
    what: {
      en: 'pwd prints your current working directory — the folder your next relative commands use.',
      es: 'pwd imprime tu directorio de trabajo actual — la carpeta que usan tus siguientes comandos relativos.',
    },
    why: {
      en: 'Before creating or deleting anything, confirm location. Wrong folder = wrong files.',
      es: 'Antes de crear o borrar, confirma la ubicación. Carpeta incorrecta = archivos incorrectos.',
    },
    where: {
      en: 'bash/zsh/Termux: pwd. PowerShell: Get-Location or pwd alias. cmd: cd (with no args) shows path.',
      es: 'bash/zsh/Termux: pwd. PowerShell: Get-Location o alias pwd. cmd: cd (sin args) muestra la ruta.',
    },
    platforms: {
      windows: {
        en: 'In PowerShell, pwd usually works as an alias to Get-Location.',
        es: 'En PowerShell, pwd suele ser un alias de Get-Location.',
      },
      linux: {
        en: 'pwd is standard. Paths look like /home/justi.',
        es: 'pwd es estándar. Las rutas se ven como /home/justi.',
      },
      termux: {
        en: 'pwd often shows /data/data/com.termux/files/home.',
        es: 'pwd suele mostrar /data/data/com.termux/files/home.',
      },
    },
    breakdown: [
      { part: 'pwd', meaning: { en: 'print working directory', es: 'imprimir directorio de trabajo' } },
    ],
    example: 'pwd',
    reference: [
      {
        name: 'pwd',
        example: 'pwd',
        purpose: {
          en: 'pwd prints your current working directory — the folder your next relative commands use.',
          es: 'pwd imprime tu directorio de trabajo actual — la carpeta que usan tus siguientes comandos relativos.',
        },
        syntax: {
          en: 'pwd [options] [arguments]',
          es: 'pwd [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '/home/justi',
    mistakes: [
      {
        en: 'Confusing home (~) with the folder you actually entered.',
        es: 'Confundir home (~) con la carpeta a la que realmente entraste.',
      },
    ],
    practice: {
      prompt: {
        en: 'Show your current directory.',
        es: 'Muestra tu directorio actual.',
      },
      accept: [
        'pwd',
        { cmd: 'Get-Location', note: { en: 'Native PowerShell cmdlet.', es: 'Cmdlet nativo de PowerShell.' } },
        { cmd: 'gl', note: { en: 'Short PowerShell alias for Get-Location.', es: 'Alias corto de Get-Location.' } },
      ],
      output: '/home/justi',
      hint: { en: 'Three letters: pwd', es: 'Tres letras: pwd' },
    },
    check: {
      question: {
        en: 'pwd tells you…',
        es: 'pwd te dice…',
      },
      choices: [
        { en: 'Your Wi‑Fi password', es: 'Tu contraseña de Wi‑Fi' },
        { en: 'Your current folder path', es: 'La ruta de tu carpeta actual' },
        { en: 'A list of all apps', es: 'Una lista de todas las apps' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-help',
    track: 1,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'Get help safely', es: 'Obtener ayuda con seguridad' },
    subtitle: { en: '--help, man, Get-Help', es: '--help, man, Get-Help' },
    what: {
      en: 'Most commands document themselves. --help, man, or Get-Help shows syntax without changing your system.',
      es: 'La mayoría de comandos se documentan solos. --help, man o Get-Help muestran la sintaxis sin cambiar el sistema.',
    },
    why: {
      en: 'Reading help beats guessing extra options (the little - and -- switches). Guessing is how people wipe folders.',
      es: 'Leer la ayuda supera adivinar opciones extras (los interruptores - y --). Adivinar es cómo se borran carpetas.',
    },
    where: {
      en: 'Linux/Termux: command --help or man. PowerShell: Get-Help. Many Windows tools accept /? or --help.',
      es: 'Linux/Termux: comando --help o man. PowerShell: Get-Help. Muchas herramientas Windows aceptan /? o --help.',
    },
    platforms: {
      windows: {
        en: 'Try Get-Help Get-ChildItem -Full in PowerShell.',
        es: 'Prueba Get-Help Get-ChildItem -Full en PowerShell.',
      },
      linux: {
        en: 'ls --help is quick; man ls is deeper.',
        es: 'ls --help es rápido; man ls es más profundo.',
      },
      termux: {
        en: 'If man is missing you can still try --help on many tools.',
        es: 'Si falta man, igual puedes probar --help en muchas herramientas.',
      },
    },
    breakdown: [
      { part: 'ls', meaning: { en: 'command name', es: 'nombre del comando' } },
      { part: '--help', meaning: { en: 'ask for built-in help', es: 'pedir ayuda integrada' } },
    ],
    example: 'ls --help',
    reference: [
      {
        name: 'ls',
        example: 'ls --help',
        purpose: {
          en: 'Most commands document themselves. --help, man, or Get-Help shows syntax without changing your system.',
          es: 'La mayoría de comandos se documentan solos. --help, man o Get-Help muestran la sintaxis sin cambiar el sistema.',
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
    expectedOutput: 'Usage: ls [OPTION]... [FILE]...\nList information about files.',
    mistakes: [
      {
        en: 'Copying random -options from a blog without reading help first.',
        es: 'Copiar opciones - al azar de un blog sin leer la ayuda primero.',
      },
    ],
    practice: {
      prompt: {
        en: 'Ask ls for its help text.',
        es: 'Pide a ls su texto de ayuda.',
      },
      accept: [
        'ls --help',
        { cmd: 'Get-Help Get-ChildItem', note: { en: 'PowerShell help for the list-files tool.', es: 'Ayuda de PowerShell para la herramienta de listar archivos.' } },
        { cmd: 'dir /?', note: { en: 'Windows cmd help for dir.', es: 'Ayuda de cmd de Windows para dir.' } },
      ],
      output: 'Usage: ls [OPTION]... [FILE]...\nList information about files.',
      hint: { en: 'ls then a space then --help', es: 'ls, un espacio y luego --help' },
    },
    check: {
      question: {
        en: 'Safest first step when you forget an option like -a?',
        es: '¿Primer paso más seguro si olvidas una opción como -a?',
      },
      choices: [
        { en: 'Delete the folder and retry', es: 'Borrar la carpeta y reintentar' },
        { en: 'Read --help / Get-Help / man', es: 'Leer --help / Get-Help / man' },
        { en: 'Disable antivirus', es: 'Desactivar el antivirus' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-clear',
    track: 1,
    icon: '05',
    minutes: 6,
    xp: 35,
    title: { en: 'Clear the screen', es: 'Limpiar la pantalla' },
    subtitle: { en: 'Focus without losing history', es: 'Enfócate sin perder historial' },
    what: {
      en: 'clear (or cls / Clear-Host) cleans the visible screen. Your command history usually remains.',
      es: 'clear (o cls / Clear-Host) limpia la pantalla visible. El historial de comandos suele permanecer.',
    },
    why: {
      en: 'A clean screen reduces mistakes when reading new output.',
      es: 'Una pantalla limpia reduce errores al leer nueva salida.',
    },
    where: {
      en: 'bash/Termux: clear. cmd: cls. PowerShell: cls or Clear-Host.',
      es: 'bash/Termux: clear. cmd: cls. PowerShell: cls o Clear-Host.',
    },
    platforms: {
      windows: {
        en: 'cls works in cmd and PowerShell.',
        es: 'cls funciona en cmd y PowerShell.',
      },
      linux: {
        en: 'clear is standard; Ctrl+L often works too.',
        es: 'clear es estándar; Ctrl+L también suele funcionar.',
      },
      termux: {
        en: 'clear or Ctrl+L.',
        es: 'clear o Ctrl+L.',
      },
    },
    breakdown: [{ part: 'clear', meaning: { en: 'clear visible terminal output', es: 'limpiar la salida visible' } }],
    example: 'clear',
    reference: [
      {
        name: 'clear',
        example: 'clear',
        purpose: {
          en: 'clear (or cls / Clear-Host) cleans the visible screen. Your command history usually remains.',
          es: 'clear (o cls / Clear-Host) limpia la pantalla visible. El historial de comandos suele permanecer.',
        },
        syntax: {
          en: 'clear [options] [arguments]',
          es: 'clear [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(screen cleared)',
    mistakes: [
      {
        en: 'Thinking clear deletes files — it does not.',
        es: 'Creer que clear borra archivos — no lo hace.',
      },
    ],
    practice: {
      prompt: { en: 'Clear the simulated screen.', es: 'Limpia la pantalla simulada.' },
      accept: [
        'clear',
        { cmd: 'cls', note: { en: 'Windows cmd / PowerShell common clear.', es: 'Limpieza común en cmd / PowerShell.' } },
        { cmd: 'Clear-Host', note: { en: 'PowerShell cmdlet name.', es: 'Nombre del cmdlet de PowerShell.' } },
      ],
      output: '(screen cleared)',
      hint: { en: 'clear or cls', es: 'clear o cls' },
    },
    check: {
      question: {
        en: 'Does clear remove your files?',
        es: '¿clear elimina tus archivos?',
      },
      choices: [
        { en: 'Yes — everything in the folder', es: 'Sí — todo en la carpeta' },
        { en: 'No — it only clears the display', es: 'No — solo limpia la pantalla' },
        { en: 'Yes — your entire disk', es: 'Sí — todo el disco' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-history',
    track: 1,
    icon: '06',
    minutes: 8,
    xp: 45,
    title: { en: 'Command history', es: 'Historial de comandos' },
    subtitle: { en: 'Reuse safely, don’t blindly repeat', es: 'Reutiliza con cuidado, no repitas a ciegas' },
    what: {
      en: 'Shells keep recent commands. Arrow-up recalls them; history lists them.',
      es: 'Los shells guardan comandos recientes. Flecha arriba los recupera; history los lista.',
    },
    why: {
      en: 'Speeds work — and can replay a dangerous command if you are not careful.',
      es: 'Acelera el trabajo — y puede repetir un comando peligroso si no tienes cuidado.',
    },
    where: {
      en: 'bash/Termux: history. PowerShell: Get-History. Arrow keys work in most terminals.',
      es: 'bash/Termux: history. PowerShell: Get-History. Las flechas funcionan en la mayoría.',
    },
    platforms: {
      windows: {
        en: 'In PowerShell use Get-History or up-arrow.',
        es: 'En PowerShell usa Get-History o flecha arriba.',
      },
      linux: {
        en: 'history | less to browse safely.',
        es: 'history | less para revisar con calma.',
      },
      termux: {
        en: 'Same as Linux bash history.',
        es: 'Igual que el historial bash de Linux.',
      },
    },
    breakdown: [{ part: 'history', meaning: { en: 'list remembered commands', es: 'listar comandos recordados' } }],
    example: 'history',
    reference: [
      {
        name: 'history',
        example: 'history',
        purpose: {
          en: 'Shells keep recent commands. Arrow-up recalls them; history lists them.',
          es: 'Los shells guardan comandos recientes. Flecha arriba los recupera; history los lista.',
        },
        syntax: {
          en: 'history [options] [arguments]',
          es: 'history [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '1  pwd\n2  ls\n3  echo ready',
    mistakes: [
      {
        en: 'Re-running a destructive command from history without re-reading it.',
        es: 'Reejecutar un comando destructivo del historial sin releerlo.',
      },
    ],
    practice: {
      prompt: { en: 'Show command history.', es: 'Muestra el historial de comandos.' },
      accept: [
        'history',
        { cmd: 'Get-History', note: { en: 'PowerShell history cmdlet.', es: 'Cmdlet de historial de PowerShell.' } },
      ],
      output: '1  pwd\n2  ls\n3  echo ready',
      hint: { en: 'Type history', es: 'Escribe history' },
    },
    check: {
      question: {
        en: 'Before reusing a history command you should…',
        es: 'Antes de reutilizar un comando del historial debes…',
      },
      choices: [
        { en: 'Add sudo for luck', es: 'Añadir sudo por suerte' },
        { en: 'Read it fully', es: 'Leerlo completo' },
        { en: 'Run it twice', es: 'Ejecutarlo dos veces' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-stop',
    track: 1,
    icon: '07',
    minutes: 8,
    xp: 50,
    title: { en: 'Stop a running command', es: 'Detener un comando' },
    subtitle: { en: 'Ctrl+C is your seatbelt', es: 'Ctrl+C es el cinturón' },
    what: {
      en: 'Ctrl+C sends an interrupt to stop most foreground commands. It does not “undo” file changes already made.',
      es: 'Ctrl+C envía una interrupción para detener la mayoría de comandos en primer plano. No “deshace” cambios de archivos ya hechos.',
    },
    why: {
      en: 'Frozen or runaway commands happen. Knowing how to stop them prevents panic clicks.',
      es: 'Hay comandos congelados o desbocados. Saber detenerlos evita clics de pánico.',
    },
    where: {
      en: 'Almost every terminal: Ctrl+C. Some TUIs use q or Esc to quit.',
      es: 'Casi toda terminal: Ctrl+C. Algunas TUI usan q o Esc para salir.',
    },
    platforms: {
      windows: {
        en: 'Ctrl+C works in Windows Terminal, PowerShell, and cmd for most tools.',
        es: 'Ctrl+C funciona en Windows Terminal, PowerShell y cmd en la mayoría de herramientas.',
      },
      linux: {
        en: 'Ctrl+C for SIGINT; Ctrl+Z suspends (different behavior).',
        es: 'Ctrl+C envía SIGINT; Ctrl+Z suspende (otro comportamiento).',
      },
      termux: {
        en: 'Ctrl+C same as Linux. Volume keys can map Ctrl in Termux settings.',
        es: 'Ctrl+C igual que Linux. Las teclas de volumen pueden mapear Ctrl en ajustes de Termux.',
      },
    },
    breakdown: [
      { part: 'Ctrl+C', meaning: { en: 'interrupt the current foreground process', es: 'interrumpir el proceso en primer plano' } },
    ],
    example: 'sleep 999',
    reference: [
      {
        name: 'sleep',
        example: 'sleep 999',
        purpose: {
          en: 'Ctrl+C sends an interrupt to stop most foreground commands. It does not “undo” file changes already made.',
          es: 'Ctrl+C envía una interrupción para detener la mayoría de comandos en primer plano. No “deshace” cambios de archivos ya hechos.',
        },
        syntax: {
          en: 'sleep [options] [arguments]',
          es: 'sleep [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '^C\n(interrupted)',
    mistakes: [
      {
        en: 'Closing the whole window instead of interrupting — loses context.',
        es: 'Cerrar toda la ventana en vez de interrumpir — pierdes contexto.',
      },
    ],
    practice: {
      prompt: {
        en: 'Simulate interrupting a long sleep (type: Ctrl+C as the text ctrl+c).',
        es: 'Simula interrumpir un sleep largo (escribe: ctrl+c).',
      },
      accept: ['ctrl+c', 'Ctrl+C', '^C'],
      output: '^C\n(interrupted)',
      hint: { en: 'Type ctrl+c', es: 'Escribe ctrl+c' },
    },
    check: {
      question: {
        en: 'Ctrl+C primarily…',
        es: 'Ctrl+C principalmente…',
      },
      choices: [
        { en: 'Closes the terminal app immediately', es: 'Cierra la app de terminal al instante' },
        { en: 'Stops the current foreground command', es: 'Detiene el comando en primer plano' },
        { en: 'Sends the command to the background', es: 'Manda el comando al segundo plano' },
      ],
      answer: 1,
    },
  },
  {
    id: 't1-exit',
    track: 1,
    icon: '08',
    minutes: 6,
    xp: 35,
    title: { en: 'Close a session cleanly', es: 'Cerrar una sesión bien' },
    subtitle: { en: 'exit vs killing the window', es: 'exit vs matar la ventana' },
    what: {
      en: 'exit (or logout) ends the shell session cleanly. Prefer it over force-closing when connected over SSH.',
      es: 'exit (o logout) termina la sesión del shell limpiamente. Prefiérelo a forzar cierre en SSH.',
    },
    why: {
      en: 'Clean exits avoid hung remote sessions and half-written configs.',
      es: 'Salidas limpias evitan sesiones remotas colgadas y configs a medias.',
    },
    where: {
      en: 'All shells. SSH sessions especially benefit from exit.',
      es: 'Todos los shells. Las sesiones SSH se benefician especialmente de exit.',
    },
    platforms: {
      windows: {
        en: 'exit works in PowerShell and cmd.',
        es: 'exit funciona en PowerShell y cmd.',
      },
      linux: {
        en: 'exit or Ctrl+D (EOF) often ends the shell.',
        es: 'exit o Ctrl+D (EOF) suelen terminar el shell.',
      },
      termux: {
        en: 'exit leaves the session; swipe away the app is different.',
        es: 'exit sale de la sesión; deslizar la app es otra cosa.',
      },
    },
    breakdown: [{ part: 'exit', meaning: { en: 'end this shell session', es: 'terminar esta sesión de shell' } }],
    example: 'exit',
    reference: [
      {
        name: 'exit',
        example: 'exit',
        purpose: {
          en: 'exit (or logout) ends the shell session cleanly. Prefer it over force-closing when connected over SSH.',
          es: 'exit (o logout) termina la sesión del shell limpiamente. Prefiérelo a forzar cierre en SSH.',
        },
        syntax: {
          en: 'exit [options] [arguments]',
          es: 'exit [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(session closed)',
    mistakes: [
      {
        en: 'Typing exit inside a nested program (like less) — leave that program first.',
        es: 'Escribir exit dentro de un programa anidado (como less) — sal de ese programa primero.',
      },
    ],
    practice: {
      prompt: { en: 'End the simulated session.', es: 'Termina la sesión simulada.' },
      accept: ['exit', 'logout'],
      output: '(session closed)',
      hint: { en: 'Type exit', es: 'Escribe exit' },
    },
    check: {
      question: {
        en: 'Best way to leave an SSH shell?',
        es: '¿Mejor forma de salir de un shell SSH?',
      },
      choices: [
        { en: 'Unplug the router', es: 'Desconectar el router' },
        { en: 'Type exit', es: 'Escribir exit' },
        { en: 'Delete ~/.ssh', es: 'Borrar ~/.ssh' },
      ],
      answer: 1,
    },
  },
];
