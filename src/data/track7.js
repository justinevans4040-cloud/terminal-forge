/** Track 7 — Windows Terminal and PowerShell (product bible) */
export const TRACK7 = [
  {
    id: 't7-wt-profiles',
    track: 7,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'Windows Terminal profiles', es: 'Perfiles de Windows Terminal' },
    subtitle: { en: 'PowerShell, cmd, WSL in one window', es: 'PowerShell, cmd, WSL en una ventana' },
    what: {
      en: 'Windows Terminal hosts profiles — each tab can be PowerShell, Command Prompt, or WSL. Pick the profile the lesson expects.',
      es: 'Windows Terminal aloja perfiles — cada pestaña puede ser PowerShell, Command Prompt o WSL. Elige el perfil que la lección espera.',
    },
    why: {
      en: 'Wrong profile = wrong syntax. Pros glance at the tab title before typing.',
      es: 'Perfil equivocado = sintaxis equivocada. Los pros miran el título de la pestaña antes de escribir.',
    },
    where: {
      en: 'Windows Terminal app. Settings → Profiles.',
      es: 'App Windows Terminal. Configuración → Perfiles.',
    },
    platforms: {
      windows: {
        en: 'Open Windows Terminal → dropdown (+) → choose Windows PowerShell or Ubuntu (WSL).',
        es: 'Abre Windows Terminal → menú (+) → elige Windows PowerShell o Ubuntu (WSL).',
      },
      linux: { en: 'Use your desktop terminal instead.', es: 'Usa la terminal de escritorio.' },
      termux: { en: 'Termux is its own profile world on Android.', es: 'Termux es su propio mundo de perfiles en Android.' },
    },
    breakdown: [
      { part: 'profile', meaning: { en: 'which shell starts in this tab', es: 'qué shell arranca en esta pestaña' } },
      { part: 'tab', meaning: { en: 'one session inside Windows Terminal', es: 'una sesión dentro de Windows Terminal' } },
    ],
    example: 'Get-Host',
    reference: [
      {
        name: 'Get-Host',
        example: 'Get-Host',
        purpose: {
          en: 'Windows Terminal hosts profiles — each tab can be PowerShell, Command Prompt, or WSL. Pick the profile the lesson expects.',
          es: 'Windows Terminal aloja perfiles — cada pestaña puede ser PowerShell, Command Prompt o WSL. Elige el perfil que la lección espera.',
        },
        syntax: {
          en: 'Get-Host [options] [arguments]',
          es: 'Get-Host [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Name             : ConsoleHost\nVersion          : ...',
    mistakes: [
      {
        en: 'Pasting bash-only commands into Windows PowerShell without checking the profile.',
        es: 'Pegar comandos solo-bash en Windows PowerShell sin mirar el perfil.',
      },
    ],
    practice: {
      prompt: { en: 'Confirm you are in a PowerShell-style host with Get-Host.', es: 'Confirma un host estilo PowerShell con Get-Host.' },
      accept: ['Get-Host', 'get-host'],
      output: 'Name             : ConsoleHost\nVersion          : ...',
      hint: { en: 'Get-Host', es: 'Get-Host' },
    },
    check: {
      question: { en: 'A Windows Terminal profile mainly chooses…', es: 'Un perfil de Windows Terminal elige sobre todo…' },
      choices: [
        { en: 'Your Wi‑Fi password', es: 'Tu contraseña Wi‑Fi' },
        { en: 'Which shell runs in that tab', es: 'Qué shell corre en esa pestaña' },
        { en: 'Only the mouse color', es: 'Solo el color del ratón' },
      ],
      answer: 1,
    },
  },
  {
    id: 't7-verb-noun',
    track: 7,
    icon: '02',
    minutes: 12,
    xp: 55,
    title: { en: 'Verb-Noun discovery', es: 'Descubrimiento Verb-Noun' },
    subtitle: { en: 'Get-Help / Get-Command', es: 'Get-Help / Get-Command' },
    what: {
      en: 'PowerShell cmdlets look like Verb-Noun: Get-ChildItem, Set-Location. Get-Command and Get-Help discover them.',
      es: 'Los cmdlets de PowerShell se ven Verb-Noun: Get-ChildItem, Set-Location. Get-Command y Get-Help los descubren.',
    },
    why: {
      en: 'You do not memorize every cmdlet — you search the pattern.',
      es: 'No memorizas cada cmdlet — buscas el patrón.',
    },
    where: {
      en: 'Windows PowerShell / PowerShell 7. Linux/Termux use man/help instead.',
      es: 'Windows PowerShell / PowerShell 7. Linux/Termux usan man/help.',
    },
    platforms: {
      windows: {
        en: 'Get-Command *Item*   ;   Get-Help Get-ChildItem -Examples',
        es: 'Get-Command *Item*   ;   Get-Help Get-ChildItem -Examples',
      },
      linux: { en: 'man ls / --help — different discovery model.', es: 'man ls / --help — otro modelo de descubrimiento.' },
      termux: { en: 'Same as Linux help habits.', es: 'Igual que hábitos de ayuda en Linux.' },
    },
    breakdown: [
      { part: 'Get-Command', meaning: { en: 'list commands matching a pattern', es: 'listar comandos que coinciden' } },
      { part: '*Item*', meaning: { en: 'wildcard around the noun Item', es: 'comodín alrededor del sustantivo Item' } },
    ],
    example: 'Get-Command *Item*',
    reference: [
      {
        name: 'Get-Command',
        example: 'Get-Command *Item*',
        purpose: {
          en: 'PowerShell cmdlets look like Verb-Noun: Get-ChildItem, Set-Location. Get-Command and Get-Help discover them.',
          es: 'Los cmdlets de PowerShell se ven Verb-Noun: Get-ChildItem, Set-Location. Get-Command y Get-Help los descubren.',
        },
        syntax: {
          en: 'Get-Command [options] [arguments]',
          es: 'Get-Command [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'CommandType Name           Version Source\nCmdlet      Get-ChildItem  ...',
    mistakes: [
      {
        en: 'Guessing cmdlet names forever instead of Get-Command / Get-Help.',
        es: 'Adivinar nombres de cmdlets para siempre en vez de Get-Command / Get-Help.',
      },
    ],
    practice: {
      prompt: { en: 'Discover Item cmdlets with Get-Command *Item*', es: 'Descubre cmdlets Item con Get-Command *Item*' },
      accept: ['Get-Command *Item*', 'get-command *item*'],
      output: 'CommandType Name           Version Source\nCmdlet      Get-ChildItem  ...',
      hint: { en: 'Get-Command *Item*', es: 'Get-Command *Item*' },
    },
    check: {
      question: { en: 'Get-ChildItem is an example of…', es: 'Get-ChildItem es un ejemplo de…' },
      choices: [
        { en: 'A Wi‑Fi standard', es: 'Un estándar Wi‑Fi' },
        { en: 'Verb-Noun naming', es: 'Nombrado Verb-Noun' },
        { en: 'A paint color', es: 'Un color de pintura' },
      ],
      answer: 1,
    },
  },
  {
    id: 't7-objects',
    track: 7,
    icon: '03',
    minutes: 12,
    xp: 60,
    title: { en: 'Objects vs text', es: 'Objetos vs texto' },
    subtitle: { en: 'PowerShell pipes objects', es: 'PowerShell pipea objetos' },
    what: {
      en: 'Classic shells pipe text. PowerShell often pipes objects with properties — so Select-Object Name works on structured data.',
      es: 'Los shells clásicos pipean texto. PowerShell suele pipear objetos con propiedades — por eso Select-Object Name funciona con datos estructurados.',
    },
    why: {
      en: 'Filtering and exporting CSV/JSON is easier when you keep object shape.',
      es: 'Filtrar y exportar CSV/JSON es más fácil si mantienes la forma de objeto.',
    },
    where: {
      en: 'PowerShell. Bash stays text-oriented unless you add tools.',
      es: 'PowerShell. Bash sigue orientado a texto salvo que añadas herramientas.',
    },
    platforms: {
      windows: {
        en: 'Get-ChildItem | Select-Object Name, Length',
        es: 'Get-ChildItem | Select-Object Name, Length',
      },
      linux: { en: 'ls -l | awk … — text pipelines.', es: 'ls -l | awk … — pipelines de texto.' },
      termux: { en: 'Text pipelines like Linux.', es: 'Pipelines de texto como Linux.' },
    },
    breakdown: [
      { part: 'Get-ChildItem', meaning: { en: 'produce file objects', es: 'producir objetos de archivo' } },
      { part: 'Select-Object Name', meaning: { en: 'keep only the Name property', es: 'dejar solo la propiedad Name' } },
    ],
    example: 'Get-ChildItem | Select-Object Name',
    reference: [
      {
        name: 'Get-ChildItem',
        example: 'Get-ChildItem | Select-Object Name',
        purpose: {
          en: 'Classic shells pipe text. PowerShell often pipes objects with properties — so Select-Object Name works on structured data.',
          es: 'Los shells clásicos pipean texto. PowerShell suele pipear objetos con propiedades — por eso Select-Object Name funciona con datos estructurados.',
        },
        syntax: {
          en: 'Get-ChildItem [options] [arguments]',
          es: 'Get-ChildItem [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Name\n----\nDocuments\nProjects',
    mistakes: [
      {
        en: 'Treating PowerShell output as dumb text and fighting Format-* too early.',
        es: 'Tratar la salida de PowerShell como texto tonto y pelear con Format-* demasiado pronto.',
      },
    ],
    practice: {
      prompt: { en: 'List item names with Get-ChildItem | Select-Object Name', es: 'Lista nombres con Get-ChildItem | Select-Object Name' },
      accept: [
        'Get-ChildItem | Select-Object Name',
        'gci | Select-Object Name',
        'ls | Select-Object Name',
      ],
      output: 'Name\n----\nDocuments\nProjects',
      hint: { en: 'Get-ChildItem | Select-Object Name', es: 'Get-ChildItem | Select-Object Name' },
    },
    check: {
      question: { en: 'PowerShell pipelines often pass…', es: 'Los pipelines de PowerShell suelen pasar…' },
      choices: [
        { en: 'Only printer ink levels', es: 'Solo niveles de tinta' },
        { en: 'Objects with properties', es: 'Objetos con propiedades' },
        { en: 'Random Wi‑Fi SSIDs', es: 'SSIDs Wi‑Fi al azar' },
      ],
      answer: 1,
    },
  },
  {
    id: 't7-filter-sort',
    track: 7,
    icon: '04',
    minutes: 12,
    xp: 55,
    title: { en: 'Filter and sort objects', es: 'Filtrar y ordenar objetos' },
    subtitle: { en: 'Where-Object / Sort-Object', es: 'Where-Object / Sort-Object' },
    what: {
      en: 'Where-Object filters. Sort-Object orders. Chain them after Get-ChildItem for real inventories.',
      es: 'Where-Object filtra. Sort-Object ordena. Encadénalos tras Get-ChildItem para inventarios reales.',
    },
    why: {
      en: 'Support and automation start with “show me only the large logs, newest first.”',
      es: 'Soporte y automatización empiezan con “muéstrame solo los logs grandes, más nuevos primero.”',
    },
    where: {
      en: 'PowerShell. Linux uses find/grep/sort text tools.',
      es: 'PowerShell. Linux usa herramientas de texto find/grep/sort.',
    },
    platforms: {
      windows: {
        en: 'Get-ChildItem *.log | Where-Object Length -gt 1MB | Sort-Object LastWriteTime -Descending',
        es: 'Get-ChildItem *.log | Where-Object Length -gt 1MB | Sort-Object LastWriteTime -Descending',
      },
      linux: { en: 'find . -name "*.log" -size +1M | xargs ls -lt', es: 'find . -name "*.log" -size +1M | xargs ls -lt' },
      termux: { en: 'Same idea with find/ls.', es: 'Misma idea con find/ls.' },
    },
    breakdown: [
      { part: 'Where-Object', meaning: { en: 'keep matching objects', es: 'quedarse con objetos que coinciden' } },
      { part: 'Sort-Object', meaning: { en: 'order by a property', es: 'ordenar por una propiedad' } },
    ],
    example: 'Get-ChildItem | Sort-Object Name',
    reference: [
      {
        name: 'Get-ChildItem',
        example: 'Get-ChildItem | Sort-Object Name',
        purpose: {
          en: 'Where-Object filters. Sort-Object orders. Chain them after Get-ChildItem for real inventories.',
          es: 'Where-Object filtra. Sort-Object ordena. Encadénalos tras Get-ChildItem para inventarios reales.',
        },
        syntax: {
          en: 'Get-ChildItem [options] [arguments]',
          es: 'Get-ChildItem [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Directory listing sorted by Name',
    mistakes: [
      {
        en: 'Sorting formatted table text instead of sorting objects before Format-Table.',
        es: 'Ordenar texto de tabla formateada en vez de ordenar objetos antes de Format-Table.',
      },
    ],
    practice: {
      prompt: { en: 'Sort children by Name.', es: 'Ordena hijos por Name.' },
      accept: [
        'Get-ChildItem | Sort-Object Name',
        'gci | Sort-Object Name',
        'ls | Sort-Object Name',
      ],
      output: 'Directory listing sorted by Name',
      hint: { en: 'Get-ChildItem | Sort-Object Name', es: 'Get-ChildItem | Sort-Object Name' },
    },
    check: {
      question: { en: 'Where-Object is for…', es: 'Where-Object sirve para…' },
      choices: [
        { en: 'Painting the desktop', es: 'Pintar el escritorio' },
        { en: 'Filtering objects in the pipeline', es: 'Filtrar objetos en el pipeline' },
        { en: 'Renaming files on disk permanently', es: 'Renombrar archivos en disco para siempre' },
      ],
      answer: 1,
    },
  },
  {
    id: 't7-csv-json',
    track: 7,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Export CSV and JSON', es: 'Exportar CSV y JSON' },
    subtitle: { en: 'Export-Csv / ConvertTo-Json', es: 'Export-Csv / ConvertTo-Json' },
    what: {
      en: 'Turn pipeline objects into files other tools can read: Export-Csv for spreadsheets, ConvertTo-Json for APIs and configs.',
      es: 'Convierte objetos del pipeline en archivos que otras herramientas leen: Export-Csv para hojas, ConvertTo-Json para APIs y configs.',
    },
    why: {
      en: 'Reports and handoffs need portable data, not screenshots of the console.',
      es: 'Informes y entregas necesitan datos portables, no capturas de la consola.',
    },
    where: {
      en: 'PowerShell. Other shells often use dedicated converters.',
      es: 'PowerShell. Otros shells suelen usar convertidores dedicados.',
    },
    platforms: {
      windows: {
        en: 'Get-Process | Select-Object Name,CPU | Export-Csv procs.csv -NoTypeInformation',
        es: 'Get-Process | Select-Object Name,CPU | Export-Csv procs.csv -NoTypeInformation',
      },
      linux: { en: 'Often jq / csvkit after text tools.', es: 'A menudo jq / csvkit tras herramientas de texto.' },
      termux: { en: 'Install jq etc. as needed.', es: 'Instala jq etc. según haga falta.' },
    },
    breakdown: [
      { part: 'Export-Csv', meaning: { en: 'write objects to a CSV file', es: 'escribir objetos a un CSV' } },
      { part: 'ConvertTo-Json', meaning: { en: 'serialize objects as JSON text', es: 'serializar objetos como texto JSON' } },
    ],
    example: 'Get-ChildItem | Select-Object Name | ConvertTo-Json',
    reference: [
      {
        name: 'Get-ChildItem',
        example: 'Get-ChildItem | Select-Object Name | ConvertTo-Json',
        purpose: {
          en: 'Turn pipeline objects into files other tools can read: Export-Csv for spreadsheets, ConvertTo-Json for APIs and configs.',
          es: 'Convierte objetos del pipeline en archivos que otras herramientas leen: Export-Csv para hojas, ConvertTo-Json para APIs y configs.',
        },
        syntax: {
          en: 'Get-ChildItem [options] [arguments]',
          es: 'Get-ChildItem [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '[\n  { "Name": "Documents" },\n  { "Name": "Projects" }\n]',
    mistakes: [
      {
        en: 'Exporting Format-Table output — export objects, not pretty text.',
        es: 'Exportar salida de Format-Table — exporta objetos, no texto bonito.',
      },
    ],
    practice: {
      prompt: { en: 'Convert Name selection to JSON.', es: 'Convierte la selección Name a JSON.' },
      accept: [
        'Get-ChildItem | Select-Object Name | ConvertTo-Json',
        'gci | Select-Object Name | ConvertTo-Json',
      ],
      output: '[\n  { "Name": "Documents" },\n  { "Name": "Projects" }\n]',
      hint: { en: 'Get-ChildItem | Select-Object Name | ConvertTo-Json', es: 'Get-ChildItem | Select-Object Name | ConvertTo-Json' },
    },
    check: {
      question: { en: 'Export-Csv is best fed…', es: 'Export-Csv se alimenta mejor con…' },
      choices: [
        { en: 'Random wallpaper files only', es: 'Solo fondos de pantalla al azar' },
        { en: 'Objects from the pipeline', es: 'Objetos del pipeline' },
        { en: 'Encrypted BIOS keys', es: 'Claves BIOS cifradas' },
      ],
      answer: 1,
    },
  },
  {
  "id": "t7-profile-script",
  "track": 7,
  "icon": "06",
  "minutes": 11,
  "xp": 55,
  "title": {
    "en": "Profiles and starter scripts",
    "es": "Perfiles y scripts de inicio"
  },
  "subtitle": {
    "en": "$PROFILE / . $PROFILE",
    "es": "$PROFILE / . $PROFILE"
  },
  "what": {
    "en": "PowerShell profiles run when a session starts. Dot-source (. ./script.ps1) loads functions into the current session.",
    "es": "Los perfiles PowerShell corren al iniciar sesión. Dot-source (. ./script.ps1) carga funciones en la sesión actual."
  },
  "why": {
    "en": "Operators automate prompts, aliases, and safety checks once — not every Monday manually.",
    "es": "Los operadores automatizan prompts, alias y checks de seguridad una vez — no cada lunes a mano."
  },
  "where": {
    "en": "Test-Path $PROFILE; notepad $PROFILE on Windows.",
    "es": "Test-Path $PROFILE; notepad $PROFILE en Windows."
  },
  "platforms": {
    "windows": {
      "en": "Test-Path $PROFILE",
      "es": "Test-Path $PROFILE"
    },
    "linux": {
      "en": "echo $PROFILE not on bash — use ~/.bashrc analog",
      "es": "echo $PROFILE no en bash — usa ~/.bashrc análogo"
    },
    "termux": {
      "en": "~/.bashrc startup hooks",
      "es": "hooks de inicio en ~/.bashrc"
    }
  },
  "breakdown": [
    {
      "part": "$PROFILE",
      "meaning": {
        "en": "path to your PowerShell profile file",
        "es": "ruta a tu archivo de perfil PowerShell"
      }
    },
    {
      "part": ". script.ps1",
      "meaning": {
        "en": "dot-source into current scope",
        "es": "dot-source en el ámbito actual"
      }
    }
  ],
  "example": "Test-Path $PROFILE",
  "expectedOutput": "True",
  "mistakes": [
    {
      "en": "Running untrusted profile scripts from the internet",
      "es": "Ejecutar perfiles no confiables de internet"
    }
  ],
  "practice": {
    "prompt": {
      "en": "Check whether a profile file exists (Test-Path $PROFILE).",
      "es": "Comprueba si existe perfil (Test-Path $PROFILE)."
    },
    "accept": [
      "Test-Path $PROFILE",
      "test-path $profile"
    ],
    "output": "True",
    "hint": {
      "en": "Test-Path $PROFILE",
      "es": "Test-Path $PROFILE"
    }
  },
  "check": {
    "question": {
      "en": "A PowerShell profile is for…",
      "es": "Un perfil PowerShell sirve para…"
    },
    "choices": [
      {
        "en": "Formatting hard disks only",
        "es": "Solo formatear discos"
      },
      {
        "en": "Startup customization each session",
        "es": "Personalizar cada inicio de sesión"
      },
      {
        "en": "Changing monitor brightness",
        "es": "Cambiar brillo del monitor"
      }
    ],
    "answer": 1
  }
}
];
