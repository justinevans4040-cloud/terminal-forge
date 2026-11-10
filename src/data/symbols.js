/**
 * Symbol Index — plain-language guide to marks you see in the terminal.
 * Levels: Fundamentals (start) → Applied (growing) → Production (confident).
 * Audience: vibe coders + anyone entering tech. No jargon in start/growing copy.
 */

/** @typedef {{ en: string, es: string }} Bi */

/**
 * @typedef {object} SymbolEntry
 * @property {string} id
 * @property {string} symbol
 * @property {string} category  path|prompt|quotes|options|join|wild|redirect|power|danger
 * @property {'start'|'growing'|'confident'} level
 * @property {Bi} name
 * @property {Bi} plain   What it means in everyday words
 * @property {Bi} why     Why you care
 * @property {Bi} example
 * @property {Bi} [alsoCalled]  Real industry name — only for confident, or optional label
 * @property {Bi} [watchOut]
 * @property {Bi} [windows]
 * @property {Bi} [linux]
 */

export const SYMBOL_CATEGORIES = [
  { id: 'all', title: { en: 'All symbols', es: 'Todos los símbolos' } },
  { id: 'prompt', title: { en: 'The waiting line', es: 'La línea que espera' } },
  { id: 'path', title: { en: 'Folders & paths', es: 'Carpetas y rutas' } },
  { id: 'quotes', title: { en: 'Quotes & grouping', es: 'Comillas y grupos' } },
  { id: 'options', title: { en: 'Switches (- and --)', es: 'Opciones (- y --)' } },
  { id: 'join', title: { en: 'Joining commands', es: 'Unir comandos' } },
  { id: 'wild', title: { en: 'Match many names', es: 'Coincidir con muchos nombres' } },
  { id: 'redirect', title: { en: 'Send output somewhere', es: 'Enviar la salida a otro sitio' } },
  { id: 'power', title: { en: 'Stronger tools', es: 'Herramientas más fuertes' } },
  { id: 'words', title: { en: 'Words you will see', es: 'Palabras que verás' } },
  { id: 'danger', title: { en: 'Handle with care', es: 'Manejar con cuidado' } },
];

export const LEVEL_LABELS = {
  start: { en: 'Fundamentals', es: 'Fundamentos' },
  growing: { en: 'Applied', es: 'Aplicado' },
  confident: { en: 'Production', es: 'Producción' },
};

/** @type {SymbolEntry[]} */
export const SYMBOLS = [
  {
    id: 'wsl-linux-on-windows',
    symbol: 'WSL',
    category: 'power',
    level: 'start',
    name: {
      en: 'Linux tools on Windows',
      es: 'Herramientas Linux en Windows',
    },
    plain: {
      en: 'WSL means Windows Subsystem for Linux — real Linux tools living inside Windows. You keep your Windows desktop, and still run Linux-style commands when a tutorial expects them.',
      es: 'WSL significa Subsistema de Windows para Linux — herramientas Linux reales dentro de Windows. Mantienes tu escritorio Windows y aún así puedes seguir tutoriales que esperan comandos estilo Linux.',
    },
    why: {
      en: 'A lot of learning material assumes Linux. WSL is how Windows learners follow those steps without buying a second computer.',
      es: 'Mucho material de aprendizaje asume Linux. WSL es cómo seguir esos pasos desde Windows sin otra computadora.',
    },
    example: {
      en: 'Open Windows Terminal, then choose your Linux profile.',
      es: 'Abre Windows Terminal y luego elige tu perfil de Linux.',
    },
    alsoCalled: {
      en: 'Full name: Windows Subsystem for Linux (WSL).',
      es: 'Nombre completo: Subsistema de Windows para Linux (WSL).',
    },
  },
  {
    id: 'shell-word',
    symbol: 'shell',
    category: 'prompt',
    level: 'start',
    name: { en: 'Command reader program', es: 'Programa que lee comandos' },
    plain: {
      en: 'The small program behind the window that reads what you type and decides what to run. You talk to the window; this program does the listening.',
      es: 'El programa pequeño detrás de la ventana que lee lo que escribes y decide qué ejecutar. Tú hablas a la ventana; este programa escucha.',
    },
    why: {
      en: 'If two windows “feel different,” it is often because they use different command-reader programs.',
      es: 'Si dos ventanas “se sienten distintas,” a menudo es porque usan distintos programas lectores de comandos.',
    },
    example: {
      en: 'PowerShell and bash are both command-reader programs.',
      es: 'PowerShell y bash son programas lectores de comandos.',
    },
    alsoCalled: {
      en: 'Industry word: shell.',
      es: 'Palabra de la industria: shell.',
    },
  },
  {
    id: 'prompt-word',
    symbol: '$ >',
    category: 'prompt',
    level: 'start',
    name: { en: 'Waiting line', es: 'Línea que espera' },
    plain: {
      en: 'The line that shows it is your turn to type — like a blinking “I’m listening.” It often shows who you are and which folder you are in.',
      es: 'La línea que muestra que es tu turno de escribir — como un “te escucho” intermitente. Suele mostrar quién eres y en qué carpeta estás.',
    },
    why: {
      en: 'Read it before you type. It saves you from running a command in the wrong place.',
      es: 'Léela antes de escribir. Te evita ejecutar un comando en el lugar equivocado.',
    },
    example: {
      en: 'PowerShell:  PS C:\\Users\\justi>\nWSL / Linux: justi@justinlenovo:~$',
      es: 'PowerShell:  PS C:\\Users\\justi>\nWSL / Linux: justi@justinlenovo:~$',
    },
    alsoCalled: {
      en: 'Industry word: prompt.',
      es: 'Palabra de la industria: prompt.',
    },
  },
  {
    id: 'dollar-prompt',
    symbol: '$',
    category: 'prompt',
    level: 'start',
    name: { en: 'Ready for your command', es: 'Listo para tu comando' },
    plain: {
      en: 'When you see $ at the start of a line, the computer is waiting for you to type. It is not part of the command you copy — leave it out when you type.',
      es: 'Cuando ves $ al inicio de una línea, la computadora espera que escribas. No forma parte del comando: no lo copies al escribir.',
    },
    why: {
      en: 'Tutorials show $ so you know “this is what you type after.” Beginners often paste the $ by mistake and get an error.',
      es: 'Los tutoriales muestran $ para decir “escribe después de esto”. Quien empieza a menudo pega el $ y obtiene un error.',
    },
    example: {
      en: 'You see:  $ pwd\nYou type:  pwd',
      es: 'Ves:  $ pwd\nEscribes:  pwd',
    },
    watchOut: {
      en: 'Do not type the $ unless a lesson specifically asks for it.',
      es: 'No escribas el $ salvo que la lección lo pida.',
    },
    windows: {
      en: 'PowerShell often shows > or PS ...> instead of $. Same idea: waiting for you.',
      es: 'PowerShell suele mostrar > o PS ...> en vez de $. Misma idea: te espera.',
    },
    linux: {
      en: 'Common on Linux, WSL, and Mac terminals.',
      es: 'Común en Linux, WSL y terminales Mac.',
    },
  },
  {
    id: 'hash-prompt',
    symbol: '#',
    category: 'prompt',
    level: 'growing',
    name: { en: 'Admin / powerful session (or a comment)', es: 'Sesión admin / poderosa (o un comentario)' },
    plain: {
      en: 'Two common jobs: (1) At the start of the waiting line, # often means “you have extra power — be careful.” (2) Inside a script, # starts a note the computer ignores (a comment).',
      es: 'Dos usos comunes: (1) Al inicio de la línea de espera, # suele significar “tienes más poder — ten cuidado.” (2) Dentro de un script, # inicia una nota que la computadora ignora (comentario).',
    },
    why: {
      en: 'Extra power can change the whole machine. Comments help humans, not the computer.',
      es: 'El poder extra puede cambiar toda la máquina. Los comentarios ayudan a humanos, no a la computadora.',
    },
    example: {
      en: '# This line is a note\npwd   # this also has a note after the command',
      es: '# Esta línea es una nota\npwd   # esto también tiene una nota después del comando',
    },
    watchOut: {
      en: 'If your waiting line shows #, pause before running anything you do not understand.',
      es: 'Si tu línea de espera muestra #, párate antes de ejecutar algo que no entiendas.',
    },
    alsoCalled: {
      en: 'Industry words you will hear later: root prompt, comment character.',
      es: 'Palabras de la industria que oirás después: root prompt, carácter de comentario.',
    },
  },
  {
    id: 'tilde',
    symbol: '~',
    category: 'path',
    level: 'start',
    name: { en: 'Your home folder shortcut', es: 'Atajo a tu carpeta personal' },
    plain: {
      en: '~ means “my personal home folder” — the place that belongs to your user account. It is shorter than typing the full path.',
      es: '~ significa “mi carpeta personal” — el lugar de tu cuenta de usuario. Es más corto que escribir la ruta completa.',
    },
    why: {
      en: 'Projects, settings, and keys often live under home. Knowing ~ keeps you from getting lost.',
      es: 'Proyectos, ajustes y claves suelen vivir bajo home. Conocer ~ evita que te pierdas.',
    },
    example: {
      en: 'cd ~\n(goes to your home folder)',
      es: 'cd ~\n(va a tu carpeta personal)',
    },
    windows: {
      en: 'In PowerShell, ~ usually works. Your home is often like C:\\Users\\justi.',
      es: 'En PowerShell, ~ suele funcionar. Tu home suele ser como C:\\Users\\justi.',
    },
    linux: {
      en: 'On Linux / WSL / Termux, ~ is standard.',
      es: 'En Linux / WSL / Termux, ~ es estándar.',
    },
  },
  {
    id: 'dot',
    symbol: '.',
    category: 'path',
    level: 'start',
    name: { en: 'This folder (right here)', es: 'Esta carpeta (aquí mismo)' },
    plain: {
      en: 'A single . means “the folder I am in right now.” It is a short way to point at the current place.',
      es: 'Un solo . significa “la carpeta en la que estoy ahora.” Es una forma corta de señalar el lugar actual.',
    },
    why: {
      en: 'Useful when a command needs a path and you mean “here.”',
      es: 'Útil cuando un comando necesita una ruta y quieres decir “aquí”.',
    },
    example: {
      en: 'ls .\n(list what is in this folder)',
      es: 'ls .\n(lista lo que hay en esta carpeta)',
    },
  },
  {
    id: 'dotdot',
    symbol: '..',
    category: 'path',
    level: 'start',
    name: { en: 'The folder above', es: 'La carpeta de arriba' },
    plain: {
      en: '.. means “go up one level” — the folder that contains the one you are in.',
      es: '.. significa “sube un nivel” — la carpeta que contiene la que estás usando.',
    },
    why: {
      en: 'You will use this constantly to back out of folders.',
      es: 'Lo usarás todo el tiempo para salir de carpetas.',
    },
    example: {
      en: 'cd ..\n(move up one folder)',
      es: 'cd ..\n(sube una carpeta)',
    },
    watchOut: {
      en: 'Do not confuse . (here) with .. (up one).',
      es: 'No confundas . (aquí) con .. (un nivel arriba).',
    },
  },
  {
    id: 'slash',
    symbol: '/',
    category: 'path',
    level: 'start',
    name: { en: 'Path divider (and top of Linux-style disks)', es: 'Divisor de ruta (y cima en discos estilo Linux)' },
    plain: {
      en: '/ separates folder names in a path on Linux, Mac, WSL, and Termux. Alone, / can mean “the very top of the disk tree.”',
      es: '/ separa nombres de carpetas en una ruta en Linux, Mac, WSL y Termux. Solo, / puede significar “la cima del árbol del disco”.',
    },
    why: {
      en: 'Paths are how you name exact places. Wrong slash or wrong place = “not found.”',
      es: 'Las rutas nombran lugares exactos. Barra o lugar incorrecto = “no encontrado”.',
    },
    example: {
      en: '/home/justi/Documents\n(Documents folder under user justi’s home)',
      es: '/home/justi/Documents\n(carpeta Documents bajo el home de justi)',
    },
    windows: {
      en: 'Windows often uses \\ between folders (C:\\Users\\justi). Many modern tools also accept /.',
      es: 'Windows suele usar \\ entre carpetas (C:\\Users\\justi). Muchas herramientas modernas también aceptan /.',
    },
  },
  {
    id: 'backslash',
    symbol: '\\',
    category: 'path',
    level: 'start',
    name: { en: 'Windows path divider (also “escape” in some tools)', es: 'Divisor de ruta en Windows (también “escape” en algunas herramientas)' },
    plain: {
      en: 'On Windows, \\ often separates folders in a path. In some tools, \\ also means “the next character is special — treat it carefully.”',
      es: 'En Windows, \\ suele separar carpetas en una ruta. En algunas herramientas, \\ también significa “el siguiente carácter es especial — trátalo con cuidado”.',
    },
    why: {
      en: 'Copying a Linux path into Windows (or the reverse) without fixing slashes is a classic beginner trip-up.',
      es: 'Copiar una ruta de Linux a Windows (o al revés) sin arreglar las barras es un tropiezo clásico.',
    },
    example: {
      en: 'C:\\Users\\justi\\Projects',
      es: 'C:\\Users\\justi\\Projects',
    },
    windows: {
      en: 'Normal for File Explorer-style paths.',
      es: 'Normal en rutas estilo Explorador de archivos.',
    },
    linux: {
      en: 'Less common as a path divider; more often an escape mark.',
      es: 'Menos común como divisor de ruta; más como marca de escape.',
    },
  },
  {
    id: 'space-in-path',
    symbol: '" "',
    category: 'quotes',
    level: 'start',
    name: { en: 'Quotes keep a name with spaces together', es: 'Las comillas mantienen unido un nombre con espacios' },
    plain: {
      en: 'The terminal splits words on spaces. If a folder is called My Notes, wrap it in quotes so it stays one name.',
      es: 'La terminal separa palabras por espacios. Si una carpeta se llama My Notes, ponla entre comillas para que sea un solo nombre.',
    },
    why: {
      en: 'Without quotes, the computer thinks you gave two names: My and Notes.',
      es: 'Sin comillas, la computadora cree que diste dos nombres: My y Notes.',
    },
    example: {
      en: 'cd "My Notes"',
      es: 'cd "My Notes"',
    },
  },
  {
    id: 'double-quotes',
    symbol: '"..."',
    category: 'quotes',
    level: 'start',
    name: { en: 'Double quotes', es: 'Comillas dobles' },
    plain: {
      en: 'Double quotes group text. Inside them, some special marks (like $ for a saved value) can still be filled in.',
      es: 'Las comillas dobles agrupan texto. Dentro, algunas marcas especiales (como $ para un valor guardado) aún pueden rellenarse.',
    },
    why: {
      en: 'You need them for paths with spaces and for messages with spaces.',
      es: 'Las necesitas para rutas con espacios y mensajes con espacios.',
    },
    example: {
      en: 'echo "Hello from Terminal Forge"',
      es: 'echo "Hola desde Terminal Forge"',
    },
  },
  {
    id: 'single-quotes',
    symbol: "'...'",
    category: 'quotes',
    level: 'growing',
    name: { en: 'Single quotes (take text exactly)', es: 'Comillas simples (texto exacto)' },
    plain: {
      en: 'Single quotes usually mean “use these characters exactly as typed” — do not fill in special marks inside.',
      es: 'Las comillas simples suelen significar “usa estos caracteres tal cual” — no rellenes marcas especiales dentro.',
    },
    why: {
      en: 'Useful when you want a dollar sign or other mark to stay literal.',
      es: 'Útil cuando quieres que un signo de dólar u otra marca se quede literal.',
    },
    example: {
      en: "echo '$HOME stays as text'",
      es: "echo '$HOME se queda como texto'",
    },
  },
  {
    id: 'dash',
    symbol: '-',
    category: 'options',
    level: 'start',
    name: { en: 'Short switch / option', es: 'Opción corta' },
    plain: {
      en: 'A single dash before a letter turns on a setting for a command. Think of it as a light switch for that tool.',
      es: 'Un guion antes de una letra activa un ajuste del comando. Piénsalo como un interruptor de esa herramienta.',
    },
    why: {
      en: 'Almost every real command has switches. Reading --help shows which ones exist.',
      es: 'Casi todo comando real tiene opciones. Leer --help muestra cuáles existen.',
    },
    example: {
      en: 'ls -l\n(list with more detail)',
      es: 'ls -l\n(listar con más detalle)',
    },
    alsoCalled: {
      en: 'Later you will hear: flag, option, switch.',
      es: 'Después oirás: flag, option, switch.',
    },
  },
  {
    id: 'double-dash',
    symbol: '--',
    category: 'options',
    level: 'start',
    name: { en: 'Long switch / option', es: 'Opción larga' },
    plain: {
      en: 'Two dashes start a longer, clearer option name — easier to read than a single letter.',
      es: 'Dos guiones inician un nombre de opción más largo y claro — más fácil de leer que una sola letra.',
    },
    why: {
      en: 'ls --help is how you ask a command to explain itself.',
      es: 'ls --help es cómo pides a un comando que se explique.',
    },
    example: {
      en: 'ls --help',
      es: 'ls --help',
    },
  },
  {
    id: 'pipe',
    symbol: '|',
    category: 'join',
    level: 'growing',
    name: { en: 'Pass output to the next command', es: 'Pasar la salida al siguiente comando' },
    plain: {
      en: 'The | mark sends the result of the left command into the right command — like handing notes to the next person in a chain.',
      es: 'La marca | envía el resultado del comando de la izquierda al de la derecha — como pasar notas a la siguiente persona en una cadena.',
    },
    why: {
      en: 'This is how small tools combine into powerful workflows without giant programs.',
      es: 'Así se combinan herramientas pequeñas en flujos potentes sin programas gigantes.',
    },
    example: {
      en: 'history | more\n(show history one screen at a time — idea)',
      es: 'history | more\n(mostrar historial por pantallas — idea)',
    },
    alsoCalled: {
      en: 'Industry word: pipe.',
      es: 'Palabra de la industria: pipe (tubería).',
    },
  },
  {
    id: 'and-and',
    symbol: '&&',
    category: 'join',
    level: 'growing',
    name: { en: 'Do the next thing only if this worked', es: 'Haz lo siguiente solo si esto funcionó' },
    plain: {
      en: '&& means “run the next command only if the previous one succeeded.”',
      es: '&& significa “ejecuta el siguiente comando solo si el anterior tuvo éxito”.',
    },
    why: {
      en: 'Stops a chain of steps when an early step fails — safer than running everything blindly.',
      es: 'Detiene una cadena cuando un paso falla — más seguro que ejecutar todo a ciegas.',
    },
    example: {
      en: 'mkdir projects && cd projects',
      es: 'mkdir projects && cd projects',
    },
  },
  {
    id: 'or-or',
    symbol: '||',
    category: 'join',
    level: 'growing',
    name: { en: 'Do this if the last thing failed', es: 'Haz esto si lo anterior falló' },
    plain: {
      en: '|| means “if the left command failed, try the right one.”',
      es: '|| significa “si el comando de la izquierda falló, prueba el de la derecha”.',
    },
    why: {
      en: 'Handy for fallbacks: try one approach, then another.',
      es: 'Útil para planes B: prueba un enfoque, luego otro.',
    },
    example: {
      en: 'cd projects || mkdir projects',
      es: 'cd projects || mkdir projects',
    },
  },
  {
    id: 'semicolon',
    symbol: ';',
    category: 'join',
    level: 'growing',
    name: { en: 'Run one after another', es: 'Ejecutar uno tras otro' },
    plain: {
      en: '; runs the next command after the previous one finishes — even if the first failed.',
      es: '; ejecuta el siguiente comando cuando termine el anterior — aunque el primero haya fallado.',
    },
    why: {
      en: 'Different from &&. Use when you truly want both steps either way.',
      es: 'Distinto de &&. Úsalo cuando de verdad quieras ambos pasos de todos modos.',
    },
    example: {
      en: 'pwd ; ls',
      es: 'pwd ; ls',
    },
    watchOut: {
      en: 'Do not use ; for “only if success” — that is &&.',
      es: 'No uses ; para “solo si tuvo éxito” — eso es &&.',
    },
  },
  {
    id: 'star',
    symbol: '*',
    category: 'wild',
    level: 'growing',
    name: { en: 'Match many names', es: 'Coincidir con muchos nombres' },
    plain: {
      en: '* is a stand-in for “any characters.” *.txt means “all names ending in .txt.”',
      es: '* sustituye “cualquier carácter.” *.txt significa “todos los nombres que terminan en .txt.”',
    },
    why: {
      en: 'Saves typing when working with many files — and can touch more files than you expect.',
      es: 'Ahorra escribir con muchos archivos — y puede tocar más de los que esperas.',
    },
    example: {
      en: 'ls *.txt',
      es: 'ls *.txt',
    },
    watchOut: {
      en: 'Never combine * with delete commands until you are sure what it matches. Practice in the simulator first.',
      es: 'Nunca combines * con comandos de borrar hasta estar seguro de qué coincide. Practica primero en el simulador.',
    },
    alsoCalled: {
      en: 'Industry word: wildcard.',
      es: 'Palabra de la industria: comodín (wildcard).',
    },
  },
  {
    id: 'question-wild',
    symbol: '?',
    category: 'wild',
    level: 'growing',
    name: { en: 'Match exactly one character', es: 'Coincidir con exactamente un carácter' },
    plain: {
      en: '? stands for one single character. file?.txt might match file1.txt but not file10.txt.',
      es: '? representa un solo carácter. file?.txt puede coincidir con file1.txt pero no con file10.txt.',
    },
    why: {
      en: 'More precise than * when you know the length.',
      es: 'Más preciso que * cuando conoces la longitud.',
    },
    example: {
      en: 'ls file?.txt',
      es: 'ls file?.txt',
    },
  },
  {
    id: 'redirect-out',
    symbol: '>',
    category: 'redirect',
    level: 'growing',
    name: { en: 'Send output into a file (replace)', es: 'Enviar la salida a un archivo (reemplazar)' },
    plain: {
      en: '> takes what a command would print on screen and writes it into a file instead. If the file exists, it is usually replaced.',
      es: '> toma lo que un comando imprimiría en pantalla y lo escribe en un archivo. Si el archivo existe, suele reemplazarlo.',
    },
    why: {
      en: 'How you save reports and logs. Also how you accidentally wipe a file if you aim wrong.',
      es: 'Así se guardan reportes y registros. También así se borra un archivo por error si apuntas mal.',
    },
    example: {
      en: 'echo hello > note.txt',
      es: 'echo hello > note.txt',
    },
    watchOut: {
      en: 'One > can overwrite. Use >> to add to the end instead.',
      es: 'Un > puede sobrescribir. Usa >> para añadir al final.',
    },
  },
  {
    id: 'redirect-append',
    symbol: '>>',
    category: 'redirect',
    level: 'growing',
    name: { en: 'Add output to the end of a file', es: 'Añadir la salida al final de un archivo' },
    plain: {
      en: '>> adds new text to the end of a file without wiping what was already there.',
      es: '>> añade texto nuevo al final de un archivo sin borrar lo que ya había.',
    },
    why: {
      en: 'Safer for logs and notes you want to keep building.',
      es: 'Más seguro para registros y notas que quieres ir construyendo.',
    },
    example: {
      en: 'echo more >> note.txt',
      es: 'echo more >> note.txt',
    },
  },
  {
    id: 'redirect-in',
    symbol: '<',
    category: 'redirect',
    level: 'confident',
    name: { en: 'Read input from a file', es: 'Leer entrada desde un archivo' },
    plain: {
      en: '< feeds a file into a command as if you typed that file’s contents.',
      es: '< alimenta un archivo a un comando como si teclearas su contenido.',
    },
    why: {
      en: 'Useful in automation and scripts once you are comfortable with files.',
      es: 'Útil en automatización y scripts cuando ya te sientes cómodo con archivos.',
    },
    example: {
      en: 'sort < names.txt',
      es: 'sort < names.txt',
    },
    alsoCalled: {
      en: 'Industry phrase: input redirection.',
      es: 'Frase de la industria: redirección de entrada.',
    },
  },
  {
    id: 'ampersand-bg',
    symbol: '&',
    category: 'power',
    level: 'confident',
    name: { en: 'Run in the background (Unix-style) / special PowerShell uses', es: 'Ejecutar en segundo plano (estilo Unix) / usos especiales en PowerShell' },
    plain: {
      en: 'On Linux-style shells, & at the end can mean “run this and give my waiting line back.” PowerShell also uses & in other ways (call operator). Same mark, different jobs — check your shell.',
      es: 'En shells estilo Linux, & al final puede significar “ejecuta esto y devuélveme la línea de espera.” PowerShell también usa & de otras formas. Misma marca, trabajos distintos — revisa tu shell.',
    },
    why: {
      en: 'Background jobs and PowerShell calling are advanced. Learn them after basics feel solid.',
      es: 'Trabajos en segundo plano y llamadas de PowerShell son avanzados. Apréndelos cuando lo básico esté sólido.',
    },
    example: {
      en: 'long-task &',
      es: 'long-task &',
    },
    watchOut: {
      en: 'Do not guess with &. Confirm which shell you are in.',
      es: 'No adivines con &. Confirma en qué shell estás.',
    },
  },
  {
    id: 'at-host',
    symbol: 'user@host',
    category: 'prompt',
    level: 'start',
    name: { en: 'Who and where (user @ machine)', es: 'Quién y dónde (usuario @ máquina)' },
    plain: {
      en: 'Many waiting lines show name@computer so you know which account and which machine you are on — important for remote work later.',
      es: 'Muchas líneas de espera muestran nombre@computadora para saber qué cuenta y qué máquina usas — importante para trabajo remoto después.',
    },
    why: {
      en: 'Stops you from running a command on the wrong computer.',
      es: 'Evita ejecutar un comando en la computadora equivocada.',
    },
    example: {
      en: 'justi@justinlenovo:~$   (and on Windows: PS C:\\Users\\justi>)',
      es: 'justi@justinlenovo:~$   (y en Windows: PS C:\\Users\\justi>)',
    },
  },
  {
    id: 'env-dollar',
    symbol: '$NAME',
    category: 'power',
    level: 'growing',
    name: { en: 'A saved value (environment value)', es: 'Un valor guardado (valor de entorno)' },
    plain: {
      en: 'A $ stuck to a name (like $HOME) means “insert the saved value for that name.” It is a sticky note the system keeps for you.',
      es: 'Un $ pegado a un nombre (como $HOME) significa “inserta el valor guardado para ese nombre.” Es una nota adhesiva que el sistema guarda.',
    },
    why: {
      en: 'Homes, paths, and tool settings often live in these saved values.',
      es: 'Homes, rutas y ajustes de herramientas suelen vivir en estos valores guardados.',
    },
    example: {
      en: 'echo $HOME\n/home/justi\n(or on PowerShell: C:\\Users\\justi)',
      es: 'echo $HOME\n/home/justi\n(o en PowerShell: C:\\Users\\justi)',
    },
    windows: {
      en: 'PowerShell often uses $HOME or $env:USERPROFILE. cmd uses %USERNAME% style marks.',
      es: 'PowerShell suele usar $HOME o $env:USERPROFILE. cmd usa marcas estilo %USERNAME%.',
    },
    alsoCalled: {
      en: 'Industry words: environment variable, env var.',
      es: 'Palabras de la industria: variable de entorno, env var.',
    },
  },
  {
    id: 'sudo',
    symbol: 'sudo',
    category: 'danger',
    level: 'growing',
    name: { en: 'Do this with admin power', es: 'Haz esto con poder de administrador' },
    plain: {
      en: 'sudo means “run the following command with higher permission.” It is not a toy. Wrong use can break a system.',
      es: 'sudo significa “ejecuta el siguiente comando con más permiso.” No es un juguete. Un mal uso puede romper un sistema.',
    },
    why: {
      en: 'Some installs and system changes need it — and scams love asking you to paste sudo commands.',
      es: 'Algunas instalaciones y cambios de sistema lo necesitan — y las estafas aman pedirte pegar comandos con sudo.',
    },
    example: {
      en: 'sudo apt update\n(only when you trust the source and understand it)',
      es: 'sudo apt update\n(solo cuando confías en la fuente y lo entiendes)',
    },
    watchOut: {
      en: 'Never paste a sudo command from a stranger. Terminal Forge teaches this in simulation first.',
      es: 'Nunca pegues un comando sudo de un desconocido. Terminal Forge lo enseña primero en simulación.',
    },
  },
  {
    id: 'rm-rf',
    symbol: 'rm -rf',
    category: 'danger',
    level: 'confident',
    name: { en: 'Force-delete a folder tree', es: 'Borrar a la fuerza un árbol de carpetas' },
    plain: {
      en: 'This combo can delete a folder and everything inside it without asking. On a real machine it can be permanent.',
      es: 'Esta combinación puede borrar una carpeta y todo su contenido sin preguntar. En una máquina real puede ser permanente.',
    },
    why: {
      en: 'You will see it online. You must recognize it before you ever type it for real.',
      es: 'Lo verás en internet. Debes reconocerlo antes de escribirlo de verdad.',
    },
    example: {
      en: 'We show the shape so you can spot it — practice deletes only in the safe lab.',
      es: 'Mostramos la forma para que la detectes — practica borrados solo en el laboratorio seguro.',
    },
    watchOut: {
      en: 'Never run this on / or your home folder on a real device. If unsure, stop.',
      es: 'Nunca lo ejecutes en / o tu carpeta personal en un dispositivo real. Si dudas, para.',
    },
  },
  {
    id: 'ctrl-c',
    symbol: 'Ctrl+C',
    category: 'prompt',
    level: 'start',
    name: { en: 'Stop what is running', es: 'Detener lo que está corriendo' },
    plain: {
      en: 'Hold Ctrl and tap C to ask the current running command to stop. It does not undo file changes already made.',
      es: 'Mantén Ctrl y pulsa C para pedir que el comando en curso se detenga. No deshace cambios de archivos ya hechos.',
    },
    why: {
      en: 'Your seatbelt when something hangs or runs too long.',
      es: 'Tu cinturón cuando algo se cuelga o dura demasiado.',
    },
    example: {
      en: 'Press Ctrl+C while a long command is running',
      es: 'Pulsa Ctrl+C mientras corre un comando largo',
    },
  },
  {
    id: 'tab',
    symbol: 'Tab',
    category: 'prompt',
    level: 'start',
    name: { en: 'Auto-finish names', es: 'Autocompletar nombres' },
    plain: {
      en: 'Press Tab to let the terminal finish a folder or command name for you. Press twice to see options.',
      es: 'Pulsa Tab para que la terminal termine un nombre de carpeta o comando. Pulsa dos veces para ver opciones.',
    },
    why: {
      en: 'Fewer typos. Faster navigation. Pros use this constantly.',
      es: 'Menos errores tipográficos. Navegación más rápida. Quien domina lo usa siempre.',
    },
    example: {
      en: 'Type Doc then Tab → Documents',
      es: 'Escribe Doc y luego Tab → Documents',
    },
  },
  {
    id: 'parens',
    symbol: '( )',
    category: 'quotes',
    level: 'confident',
    name: { en: 'Group work / sub-shell ideas', es: 'Agrupar trabajo / ideas de sub-shell' },
    plain: {
      en: 'Parentheses group parts of a command in more advanced recipes. Exact meaning depends on the shell.',
      es: 'Los paréntesis agrupan partes de un comando en recetas más avanzadas. El significado exacto depende del shell.',
    },
    why: {
      en: 'You will see them in scripts. Learn them after quotes and paths feel easy.',
      es: 'Los verás en scripts. Apréndelos cuando comillas y rutas se sientan fáciles.',
    },
    example: {
      en: '(cd projects && ls)',
      es: '(cd projects && ls)',
    },
    alsoCalled: {
      en: 'Industry idea: subshell / grouping.',
      es: 'Idea de la industria: subshell / agrupación.',
    },
  },
  {
    id: 'brackets',
    symbol: '[ ]',
    category: 'wild',
    level: 'confident',
    name: { en: 'Choose from a set of characters', es: 'Elegir entre un conjunto de caracteres' },
    plain: {
      en: 'Square brackets can mean “match one character from this set,” like file[12].txt for file1 or file2.',
      es: 'Los corchetes pueden significar “coincide con un carácter de este conjunto,” como file[12].txt para file1 o file2.',
    },
    why: {
      en: 'Precise matching once wildcards feel natural.',
      es: 'Coincidencias precisas cuando los comodines se sientan naturales.',
    },
    example: {
      en: 'ls file[12].txt',
      es: 'ls file[12].txt',
    },
  },
  {
    id: 'braces',
    symbol: '{ }',
    category: 'power',
    level: 'confident',
    name: { en: 'Expand several endings at once', es: 'Expandir varios finales a la vez' },
    plain: {
      en: 'Curly braces can expand into several related names in one go on bash-like shells.',
      es: 'Las llaves pueden expandirse en varios nombres relacionados de una vez en shells tipo bash.',
    },
    why: {
      en: 'Powerful for batch naming — easy to overshoot if you are new.',
      es: 'Potente para nombres en lote — fácil pasarse si eres nuevo.',
    },
    example: {
      en: 'echo file{1,2,3}.txt',
      es: 'echo file{1,2,3}.txt',
    },
    alsoCalled: {
      en: 'Industry phrase: brace expansion.',
      es: 'Frase de la industria: expansión de llaves.',
    },
  },
  {
    id: 'backtick',
    symbol: '` `',
    category: 'power',
    level: 'confident',
    name: { en: 'Old-style “run this and paste the result” / PowerShell escape', es: 'Estilo antiguo “ejecuta y pega el resultado” / escape en PowerShell' },
    plain: {
      en: 'Backticks have different jobs in different shells. On older Unix recipes they run a command and paste its output. In PowerShell, ` is often an escape mark. Do not mix them up.',
      es: 'Las comillas invertidas tienen trabajos distintos según el shell. En recetas Unix antiguas ejecutan un comando y pegan su salida. En PowerShell, ` suele ser marca de escape. No las mezcles.',
    },
    why: {
      en: 'Copy-paste from the web breaks here often.',
      es: 'Copiar y pegar de la web se rompe aquí a menudo.',
    },
    example: {
      en: 'Prefer modern $(command) on bash when you learn that pattern.',
      es: 'Prefiere el moderno $(command) en bash cuando aprendas ese patrón.',
    },
  },
  {
    id: 'dollar-paren',
    symbol: '$( )',
    category: 'power',
    level: 'confident',
    name: { en: 'Run a command and use its result', es: 'Ejecutar un comando y usar su resultado' },
    plain: {
      en: '$(...) runs the inside command and drops its printed result into the outer command.',
      es: '$(...) ejecuta el comando interior y pone su resultado impreso en el comando exterior.',
    },
    why: {
      en: 'Core of many real build scripts — after you are solid on basics.',
      es: 'Núcleo de muchos scripts de construcción reales — cuando lo básico esté sólido.',
    },
    example: {
      en: 'echo "Today is $(date)"',
      es: 'echo "Hoy es $(date)"',
    },
    alsoCalled: {
      en: 'Industry phrase: command substitution.',
      es: 'Frase de la industria: sustitución de comando.',
    },
  },
  {
    id: 'powershell-word',
    symbol: 'PS',
    category: 'words',
    level: 'start',
    name: { en: 'PowerShell', es: 'PowerShell' },
    plain: {
      en: 'The common command window and tool set on modern Windows. You type instructions; it answers in text. This is the “home base” most Windows tutorials expect.',
      es: 'La ventana de comandos y el conjunto de herramientas habitual en Windows moderno. Escribes instrucciones; responde en texto. Es la base que esperan la mayoría de tutoriales en Windows.',
    },
    why: {
      en: 'If you build on Windows, you will meet PowerShell early — installs, paths, and troubleshooting often land here.',
      es: 'Si construyes en Windows, PowerShell aparece pronto — instalaciones, rutas y fallos suelen terminar aquí.',
    },
    example: {
      en: 'Open Windows Terminal, then choose the PowerShell profile.',
      es: 'Abre Windows Terminal y elige el perfil PowerShell.',
    },
    alsoCalled: {
      en: 'Often shortened to PS in menus.',
      es: 'A menudo se acorta a PS en los menús.',
    },
  },
  {
    id: 'folder-word',
    symbol: 'dir',
    category: 'words',
    level: 'start',
    name: { en: 'Folder (directory)', es: 'Carpeta (directorio)' },
    plain: {
      en: 'A place that holds files and other folders. Pros often say “directory” — same idea as folder.',
      es: 'Un lugar que guarda archivos y otras carpetas. Los pros suelen decir “directorio” — la misma idea que carpeta.',
    },
    why: {
      en: 'Almost every command that works with files needs to know which folder you mean.',
      es: 'Casi todo comando que trabaja con archivos necesita saber qué carpeta quieres.',
    },
    example: {
      en: 'Documents is a folder. Inside it you might have a Projects folder.',
      es: 'Documentos es una carpeta. Dentro puede haber una carpeta Proyectos.',
    },
  },
  {
    id: 'path-word',
    symbol: 'path',
    category: 'words',
    level: 'start',
    name: { en: 'Path (address)', es: 'Ruta (dirección)' },
    plain: {
      en: 'The address of a file or folder — the chain of folder names that leads to it.',
      es: 'La dirección de un archivo o carpeta — la cadena de nombres de carpetas que lleva hasta él.',
    },
    why: {
      en: 'Commands need an address to find the right file. Wrong path = “not found.”',
      es: 'Los comandos necesitan una dirección para hallar el archivo correcto. Ruta mala = “no encontrado.”',
    },
    example: {
      en: 'C:\\Users\\justi\\Documents\\notes.txt  or  /home/justi/notes.txt',
      es: 'C:\\Users\\justi\\Documents\\notes.txt  o  /home/justi/notes.txt',
    },
  },
  {
    id: 'absolute-path-word',
    symbol: 'full',
    category: 'words',
    level: 'growing',
    name: { en: 'Full path (from the top)', es: 'Ruta completa (desde arriba)' },
    plain: {
      en: 'A path that starts from the top of the drive (or disk tree), not from the folder you are in right now.',
      es: 'Una ruta que empieza desde arriba del disco (o árbol), no desde la carpeta donde estás ahora.',
    },
    why: {
      en: 'Full paths work no matter which folder you are standing in.',
      es: 'Las rutas completas funcionan sin importar en qué carpeta estés.',
    },
    example: {
      en: 'C:\\Users\\justi\\file.txt   or   /home/justi/file.txt',
      es: 'C:\\Users\\justi\\file.txt   o   /home/justi/file.txt',
    },
    alsoCalled: {
      en: 'Pros say: absolute path.',
      es: 'Los pros dicen: ruta absoluta.',
    },
  },
  {
    id: 'argument-word',
    symbol: 'arg',
    category: 'words',
    level: 'growing',
    name: { en: 'Argument (extra words after a command)', es: 'Argumento (palabras extra tras el comando)' },
    plain: {
      en: 'Extra words after a command that tell it what to use — often a file name or folder name.',
      es: 'Palabras extra después del comando que le dicen qué usar — a menudo un nombre de archivo o carpeta.',
    },
    why: {
      en: 'Same command, different job: echo hello vs echo bye — “hello” and “bye” are arguments.',
      es: 'Mismo comando, trabajo distinto: echo hola vs echo adiós — “hola” y “adiós” son argumentos.',
    },
    example: {
      en: 'mkdir photos   ← “photos” is the argument',
      es: 'mkdir fotos   ← “fotos” es el argumento',
    },
  },
  {
    id: 'syntax-word',
    symbol: 'form',
    category: 'words',
    level: 'growing',
    name: { en: 'Command shape (syntax)', es: 'Forma del comando (sintaxis)' },
    plain: {
      en: 'The exact shape and order a command expects. Wrong shape = an error message.',
      es: 'La forma y el orden exactos que espera un comando. Forma mala = mensaje de error.',
    },
    why: {
      en: 'Help text and docs show the shape so you can fill in the blanks safely.',
      es: 'La ayuda y la documentación muestran la forma para que completes los huecos con cuidado.',
    },
    example: {
      en: 'Many commands look like: command -option name',
      es: 'Muchos comandos se ven así: comando -opción nombre',
    },
    alsoCalled: {
      en: 'Pros say: syntax.',
      es: 'Los pros dicen: sintaxis.',
    },
  },
  {
    id: 'script-word',
    symbol: '.sh',
    category: 'words',
    level: 'growing',
    name: { en: 'Script (saved command list)', es: 'Script (lista de comandos guardada)' },
    plain: {
      en: 'A saved list of commands the computer can run in order — like a recipe file.',
      es: 'Una lista guardada de comandos que la computadora puede ejecutar en orden — como una receta.',
    },
    why: {
      en: 'Real products and installs often run scripts. Reading them is part of understanding how software is built.',
      es: 'Productos e instalaciones reales suelen ejecutar scripts. Leerlos es parte de entender cómo se construye el software.',
    },
    example: {
      en: 'A file like setup.sh or install.ps1 is usually a script.',
      es: 'Un archivo como setup.sh o install.ps1 suele ser un script.',
    },
  },
  {
    id: 'alias-word',
    symbol: 'aka',
    category: 'words',
    level: 'growing',
    name: { en: 'Alias (shortcut name)', es: 'Alias (nombre corto)' },
    plain: {
      en: 'A short nickname you (or the system) give to a longer command so you type less.',
      es: 'Un apodo corto que tú (o el sistema) das a un comando más largo para escribir menos.',
    },
    why: {
      en: 'Handy later — but first learn the real command so aliases do not hide what is happening.',
      es: 'Útil más adelante — pero primero aprende el comando real para que el alias no oculte lo que pasa.',
    },
    example: {
      en: 'Some people make ll mean “list files with details.”',
      es: 'Algunas personas hacen que ll signifique “listar archivos con detalle.”',
    },
  },
  {
    id: 'cmdlet-word',
    symbol: 'Verb-Noun',
    category: 'words',
    level: 'growing',
    name: { en: 'Cmdlet (PowerShell tool name)', es: 'Cmdlet (nombre de herramienta PowerShell)' },
    plain: {
      en: 'A PowerShell command tool, often named like Verb-Noun (Get-ChildItem). Same idea as a command — PowerShell’s naming style.',
      es: 'Una herramienta de comando de PowerShell, a menudo llamada Verb-Noun (Get-ChildItem). Misma idea que un comando — el estilo de nombres de PowerShell.',
    },
    why: {
      en: 'Windows docs say “cmdlet” a lot. You can treat it as “a PowerShell command.”',
      es: 'La documentación de Windows dice “cmdlet” mucho. Puedes tratarlo como “un comando de PowerShell.”',
    },
    example: {
      en: 'Get-Help, Get-ChildItem, Set-Location',
      es: 'Get-Help, Get-ChildItem, Set-Location',
    },
  },
  {
    id: 'man-word',
    symbol: 'man',
    category: 'words',
    level: 'start',
    name: { en: 'man (built-in help pages)', es: 'man (páginas de ayuda incluidas)' },
    plain: {
      en: 'On Linux-style terminals, man opens the built-in help page for a command. Think: “manual.”',
      es: 'En terminales estilo Linux, man abre la página de ayuda incluida de un comando. Piensa: “manual.”',
    },
    why: {
      en: 'Fast way to read what a command does without leaving the window — when you are on Linux, WSL, or Termux.',
      es: 'Forma rápida de leer qué hace un comando sin salir de la ventana — en Linux, WSL o Termux.',
    },
    example: {
      en: 'man ls',
      es: 'man ls',
    },
    watchOut: {
      en: 'PowerShell uses Get-Help (or help), not man.',
      es: 'PowerShell usa Get-Help (o help), no man.',
    },
  },
  {
    id: 'git-word',
    symbol: 'Git',
    category: 'words',
    level: 'start',
    name: { en: 'Git (change tracker)', es: 'Git (rastreador de cambios)' },
    plain: {
      en: 'A tool that tracks file changes over time so you can save checkpoints and undo mistakes.',
      es: 'Una herramienta que rastrea cambios de archivos en el tiempo para guardar puntos de control y deshacer errores.',
    },
    why: {
      en: 'Almost every real software project uses Git. Vibe-coded apps usually live in a Git project folder.',
      es: 'Casi todo proyecto de software real usa Git. Las apps “vibe-coded” suelen vivir en una carpeta de proyecto Git.',
    },
    example: {
      en: 'You will see Git in GitHub, and in messages like “commit your changes.”',
      es: 'Verás Git en GitHub, y en mensajes como “haz commit de tus cambios.”',
    },
  },
  {
    id: 'repo-word',
    symbol: 'repo',
    category: 'words',
    level: 'growing',
    name: { en: 'Repository (Git project folder)', es: 'Repositorio (carpeta de proyecto Git)' },
    plain: {
      en: 'The project folder Git is tracking — your code plus Git’s history of changes.',
      es: 'La carpeta de proyecto que Git está rastreando — tu código más el historial de cambios de Git.',
    },
    why: {
      en: 'People say “clone the repo” meaning: download this project folder with its history.',
      es: 'La gente dice “clona el repo” = descarga esta carpeta de proyecto con su historial.',
    },
    example: {
      en: 'A folder with a hidden .git inside is usually a repository.',
      es: 'Una carpeta con un .git oculto dentro suele ser un repositorio.',
    },
    alsoCalled: {
      en: 'Short name: repo.',
      es: 'Nombre corto: repo.',
    },
  },
  {
    id: 'branch-word',
    symbol: 'branch',
    category: 'words',
    level: 'confident',
    name: { en: 'Branch (parallel line of work)', es: 'Rama (línea paralela de trabajo)' },
    plain: {
      en: 'In Git, a parallel line of work — a safe side path so you can try changes without breaking the main line.',
      es: 'En Git, una línea paralela de trabajo — un camino lateral seguro para probar cambios sin romper la línea principal.',
    },
    why: {
      en: 'Teams use branches so many people can work at once. You will meet this word early on GitHub.',
      es: 'Los equipos usan ramas para que muchos trabajen a la vez. Verás esta palabra pronto en GitHub.',
    },
    example: {
      en: 'main (or master) is often the main line. feature/login might be a side branch.',
      es: 'main (o master) suele ser la línea principal. feature/login puede ser una rama lateral.',
    },
  },
  {
    id: 'commit-word',
    symbol: 'commit',
    category: 'words',
    level: 'confident',
    name: { en: 'Commit (saved checkpoint)', es: 'Commit (punto de control guardado)' },
    plain: {
      en: 'A saved checkpoint of your code changes in Git — a labeled snapshot you can return to.',
      es: 'Un punto de control guardado de tus cambios en Git — una foto etiquetada a la que puedes volver.',
    },
    why: {
      en: 'Commits are how real projects remember what changed and why.',
      es: 'Los commits son cómo los proyectos reales recuerdan qué cambió y por qué.',
    },
    example: {
      en: '“Make a commit” = save this set of changes with a short note.',
      es: '“Haz un commit” = guarda este conjunto de cambios con una nota corta.',
    },
  },
  {
    id: 'ssh-word',
    symbol: 'SSH',
    category: 'words',
    level: 'confident',
    name: { en: 'SSH (secure remote login)', es: 'SSH (acceso remoto seguro)' },
    plain: {
      en: 'A secure way to open a command window on another computer over the network.',
      es: 'Una forma segura de abrir una ventana de comandos en otra computadora por la red.',
    },
    why: {
      en: 'Servers and cloud boxes are often managed with SSH. Learn local commands first, then remote.',
      es: 'Servidores y máquinas en la nube a menudo se manejan con SSH. Primero comandos locales, luego remoto.',
    },
    example: {
      en: 'ssh user@example.com',
      es: 'ssh user@example.com',
    },
  },
  {
    id: 'profile-word',
    symbol: 'profile',
    category: 'words',
    level: 'growing',
    name: { en: 'Terminal profile (saved window setup)', es: 'Perfil de terminal (configuración guardada)' },
    plain: {
      en: 'A saved setup for a command window — colors, which tool starts (PowerShell, WSL, etc.), and starting folder.',
      es: 'Una configuración guardada de la ventana de comandos — colores, qué herramienta inicia (PowerShell, WSL, etc.) y carpeta inicial.',
    },
    why: {
      en: 'Windows Terminal lets you pick a profile so you open the right tool in one click.',
      es: 'Windows Terminal te deja elegir un perfil para abrir la herramienta correcta en un clic.',
    },
    example: {
      en: 'In Windows Terminal: PowerShell profile vs Ubuntu (WSL) profile.',
      es: 'En Windows Terminal: perfil PowerShell vs perfil Ubuntu (WSL).',
    },
  },
];

export function symbolsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return SYMBOLS;
  return SYMBOLS.filter((s) => s.category === categoryId);
}

export function searchSymbols(query, lang = 'en') {
  const q = String(query || '')
    .trim()
    .toLowerCase();
  if (!q) return SYMBOLS;
  return SYMBOLS.filter((s) => {
    const blob = [
      s.symbol,
      s.name[lang],
      s.plain[lang],
      s.why[lang],
      s.alsoCalled?.[lang] || '',
      s.category,
      s.level,
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(q) || s.symbol.toLowerCase().includes(q);
  });
}

export const TERM_LINKS = [
  {
    id: 'term-linux-on-windows',
    symbolId: 'wsl-linux-on-windows',
    terms: {
      en: ['WSL', 'Windows Subsystem for Linux', 'Linux tools on Windows', 'Linux on Windows'],
      es: ['WSL', 'Subsistema de Windows para Linux', 'Linux en Windows', 'Herramientas Linux en Windows'],
    },
    short: {
      en: 'Linux tools running inside Windows.',
      es: 'Herramientas Linux corriendo dentro de Windows.',
    },
  },
  {
    id: 'term-shell',
    symbolId: 'shell-word',
    terms: {
      en: ['shell'],
      es: ['shell'],
    },
    short: {
      en: 'Program behind the window that reads your commands.',
      es: 'Programa detrás de la ventana que lee tus comandos.',
    },
  },
  {
    id: 'term-prompt',
    symbolId: 'prompt-word',
    terms: {
      en: ['prompt', 'waiting line'],
      es: ['prompt', 'línea que espera'],
    },
    short: {
      en: 'The “your turn to type” line — often shows who/where you are.',
      es: 'La línea de “tu turno de escribir” — suele mostrar quién/dónde estás.',
    },
  },
  {
    id: 'term-powershell',
    symbolId: 'powershell-word',
    terms: {
      en: ['PowerShell'],
      es: ['PowerShell'],
    },
    short: {
      en: 'Windows command window — the usual home base for Windows tutorials.',
      es: 'Ventana de comandos de Windows — la base habitual de los tutoriales.',
    },
  },
  {
    id: 'term-options',
    symbolId: 'dash',
    terms: {
      en: ['option', 'options', 'flag', 'flags', 'switch', 'switches'],
      es: ['opción', 'opciones', 'flag', 'flags'],
    },
    short: {
      en: 'Extra command setting, often with - or --.',
      es: 'Ajuste extra del comando, a menudo con - o --.',
    },
  },
  {
    id: 'term-directory-folder',
    symbolId: 'folder-word',
    terms: {
      en: ['directory', 'directories', 'folder', 'folders'],
      es: ['directorio', 'directorios', 'carpeta', 'carpetas'],
    },
    short: {
      en: 'A place that holds files and other folders.',
      es: 'Un lugar que guarda archivos y otras carpetas.',
    },
  },
  {
    id: 'term-path',
    symbolId: 'path-word',
    terms: {
      en: ['path', 'paths'],
      es: ['ruta', 'rutas'],
    },
    short: {
      en: 'The address of a file or folder.',
      es: 'La dirección de un archivo o carpeta.',
    },
  },
  {
    id: 'term-absolute',
    symbolId: 'absolute-path-word',
    terms: {
      en: ['absolute path', 'full path'],
      es: ['ruta absoluta', 'ruta completa'],
    },
    short: {
      en: 'A path from the top of the drive.',
      es: 'Una ruta desde arriba del disco.',
    },
  },
  {
    id: 'term-argument',
    symbolId: 'argument-word',
    terms: {
      en: ['argument', 'arguments', 'arg', 'args'],
      es: ['argumento', 'argumentos'],
    },
    short: {
      en: 'Extra words after a command that tell it what to use.',
      es: 'Palabras extra después del comando que le dicen qué usar.',
    },
  },
  {
    id: 'term-syntax',
    symbolId: 'syntax-word',
    terms: {
      en: ['syntax'],
      es: ['sintaxis'],
    },
    short: {
      en: 'The exact shape/order a command expects.',
      es: 'La forma/orden exacto que espera un comando.',
    },
  },
  {
    id: 'term-script',
    symbolId: 'script-word',
    terms: {
      en: ['script', 'scripts'],
      es: ['script', 'scripts'],
    },
    short: {
      en: 'A saved list of commands run in order.',
      es: 'Una lista guardada de comandos en orden.',
    },
  },
  {
    id: 'term-alias',
    symbolId: 'alias-word',
    terms: {
      en: ['alias', 'aliases'],
      es: ['alias'],
    },
    short: {
      en: 'A shortcut name for a longer command.',
      es: 'Un nombre corto para un comando más largo.',
    },
  },
  {
    id: 'term-cmdlet',
    symbolId: 'cmdlet-word',
    terms: {
      en: ['cmdlet', 'cmdlets'],
      es: ['cmdlet', 'cmdlets'],
    },
    short: {
      en: 'PowerShell command tool name.',
      es: 'Nombre de herramienta de comando de PowerShell.',
    },
  },
  {
    id: 'term-man',
    symbolId: 'man-word',
    terms: {
      en: ['man'],
      es: ['man'],
    },
    short: {
      en: 'Built-in help page for a command (Linux-style).',
      es: 'Página de ayuda incluida de un comando (estilo Linux).',
    },
  },
  {
    id: 'term-root',
    symbolId: 'hash-prompt',
    terms: {
      en: ['root'],
      es: ['root'],
    },
    short: {
      en: 'Highest-power account on many Linux systems.',
      es: 'Cuenta de mayor poder en muchos sistemas Linux.',
    },
  },
  {
    id: 'term-admin',
    symbolId: 'sudo',
    terms: {
      en: ['admin', 'administrator'],
      es: ['admin', 'administrador'],
    },
    short: {
      en: 'Higher-permission mode; use extra care.',
      es: 'Modo con más permisos; úsalo con más cuidado.',
    },
  },
  {
    id: 'term-wildcard',
    symbolId: 'star',
    terms: {
      en: ['wildcard', 'wildcards'],
      es: ['comodín', 'comodines'],
    },
    short: {
      en: 'Match pattern for many names (like *).',
      es: 'Patrón que coincide con muchos nombres (como *).',
    },
  },
  {
    id: 'term-profile',
    symbolId: 'profile-word',
    terms: {
      en: ['profile', 'profiles'],
      es: ['perfil', 'perfiles'],
    },
    short: {
      en: 'Saved setup for a command window.',
      es: 'Configuración guardada de una ventana de comandos.',
    },
  },
  {
    id: 'term-ssh',
    symbolId: 'ssh-word',
    terms: {
      en: ['SSH'],
      es: ['SSH'],
    },
    short: {
      en: 'Secure way to connect to another computer by command line.',
      es: 'Forma segura de conectarte por comandos a otra computadora.',
    },
  },
  {
    id: 'term-git',
    symbolId: 'git-word',
    terms: {
      en: ['Git'],
      es: ['Git'],
    },
    short: {
      en: 'Tool that tracks file changes over time.',
      es: 'Herramienta que guarda cambios de archivos en el tiempo.',
    },
  },
  {
    id: 'term-repo',
    symbolId: 'repo-word',
    terms: {
      en: ['repository', 'repositories', 'repo', 'repos'],
      es: ['repositorio', 'repositorios', 'repo', 'repos'],
    },
    short: {
      en: 'Project folder tracked by Git.',
      es: 'Carpeta de proyecto seguida por Git.',
    },
  },
  {
    id: 'term-branch',
    symbolId: 'branch-word',
    terms: {
      en: ['branch', 'branches'],
      es: ['rama', 'ramas', 'branch', 'branches'],
    },
    short: {
      en: 'A parallel line of work in Git.',
      es: 'Una línea paralela de trabajo en Git.',
    },
  },
  {
    id: 'term-commit',
    symbolId: 'commit-word',
    terms: {
      en: ['commit', 'commits'],
      es: ['commit', 'commits'],
    },
    short: {
      en: 'A saved checkpoint of your code changes.',
      es: 'Un punto guardado de tus cambios de código.',
    },
  },
  {
    id: 'term-home',
    symbolId: 'tilde',
    terms: {
      en: ['home folder', 'home directory'],
      es: ['carpeta home', 'directorio home'],
    },
    short: {
      en: 'Your personal starting folder.',
      es: 'Tu carpeta personal de inicio.',
    },
  },
];
