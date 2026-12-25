/** Track 15 — PowerShell Automation (product bible) */
export const TRACK15 = [
  {
    id: 't15-ps1',
    track: 15,
    icon: '01',
    minutes: 10,
    xp: 50,
    title: { en: 'PowerShell script files', es: 'Archivos de script PowerShell' },
    subtitle: { en: '.ps1 + execution policy awareness', es: '.ps1 + conciencia de execution policy' },
    what: {
      en: '.ps1 files hold PowerShell automation. Execution policy may block unsigned scripts until you understand the trust model.',
      es: 'Los .ps1 guardan automatización PowerShell. La execution policy puede bloquear scripts sin firmar hasta que entiendas la confianza.',
    },
    why: {
      en: 'Windows fleets automate with scripts — safely.',
      es: 'Las flotas Windows automatizan con scripts — con seguridad.',
    },
    where: {
      en: 'Windows PowerShell / pwsh. Check Get-ExecutionPolicy.',
      es: 'Windows PowerShell / pwsh. Revisa Get-ExecutionPolicy.',
    },
    platforms: {
      windows: { en: 'Get-ExecutionPolicy', es: 'Get-ExecutionPolicy' },
      linux: { en: 'pwsh if installed; else Track 14 bash.', es: 'pwsh si está instalado; si no Track 14 bash.' },
      termux: { en: 'Not typical; learn the idea for Windows ops.', es: 'No típico; aprende la idea para ops Windows.' },
    },
    breakdown: [
      { part: 'Get-ExecutionPolicy', meaning: { en: 'show script trust policy', es: 'mostrar política de confianza de scripts' } },
      { part: '.ps1', meaning: { en: 'PowerShell script extension', es: 'extensión de script PowerShell' } },
    ],
    example: 'Get-ExecutionPolicy',
    reference: [
      {
        name: 'Get-ExecutionPolicy',
        example: 'Get-ExecutionPolicy',
        purpose: {
          en: '.ps1 files hold PowerShell automation. Execution policy may block unsigned scripts until you understand the trust model.',
          es: 'Los .ps1 guardan automatización PowerShell. La execution policy puede bloquear scripts sin firmar hasta que entiendas la confianza.',
        },
        syntax: {
          en: 'Get-ExecutionPolicy [options] [arguments]',
          es: 'Get-ExecutionPolicy [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'RemoteSigned',
    mistakes: [{ en: 'Set-ExecutionPolicy Unrestricted globally without understanding risk.', es: 'Set-ExecutionPolicy Unrestricted global sin entender el riesgo.' }],
    practice: {
      prompt: { en: 'Check execution policy', es: 'Revisa execution policy' },
      accept: ['Get-ExecutionPolicy', 'Get-ExecutionPolicy -List'],
      output: 'RemoteSigned',
      hint: { en: 'Get-ExecutionPolicy', es: 'Get-ExecutionPolicy' },
    },
    check: {
      question: { en: 'Execution policy mainly affects…', es: 'La execution policy afecta sobre todo…' },
      choices: [
        { en: 'Wallpaper brightness only', es: 'Solo brillo del fondo' },
        { en: 'Whether scripts are allowed to run', es: 'Si se permite ejecutar scripts' },
        { en: 'GPU fan curves', es: 'Curvas del ventilador GPU' },
      ],
      answer: 1,
    },
  },
  {
    id: 't15-params',
    track: 15,
    icon: '02',
    minutes: 10,
    xp: 55,
    title: { en: 'Parameters', es: 'Parámetros' },
    subtitle: { en: 'param( [string]$Path )', es: 'param( [string]$Path )' },
    what: {
      en: 'param blocks make scripts reusable — pass paths and switches instead of editing the file.',
      es: 'Los bloques param hacen scripts reutilizables — pasas rutas y switches en vez de editar el archivo.',
    },
    why: {
      en: 'Support toolkits need one script, many targets.',
      es: 'Los kits de soporte necesitan un script, muchos objetivos.',
    },
    where: {
      en: 'Inside .ps1 files.',
      es: 'Dentro de archivos .ps1.',
    },
    platforms: {
      windows: { en: 'param([string]$Path) ; Get-ChildItem $Path', es: 'param([string]$Path) ; Get-ChildItem $Path' },
      linux: { en: 'pwsh scripts use the same idea.', es: 'scripts pwsh usan la misma idea.' },
      termux: { en: 'Concept transfer to bash "$1".', es: 'Concepto transferible a bash "$1".' },
    },
    breakdown: [
      { part: 'param', meaning: { en: 'declare inputs', es: 'declarar entradas' } },
      { part: '$Path', meaning: { en: 'a named parameter', es: 'un parámetro con nombre' } },
    ],
    example: 'param([string]$Path); Write-Output $Path',
    expectedOutput: 'C:\\Users\\justi\\Documents',
    mistakes: [{ en: 'Hard-coding machine-specific paths in every script copy.', es: 'Hardcodear rutas de máquina en cada copia del script.' }],
    practice: {
      prompt: { en: 'Write a one-liner param that outputs $Path (lab form).', es: 'Escribe un one-liner param que imprima $Path (lab).' },
      accept: [
        'param([string]$Path); Write-Output $Path',
        'param([string]$Path) ; Write-Output $Path',
      ],
      output: 'C:\\Users\\justi\\Documents',
      hint: { en: 'param([string]$Path); Write-Output $Path', es: 'param([string]$Path); Write-Output $Path' },
    },
    check: {
      question: { en: 'Parameters help scripts…', es: 'Los parámetros ayudan a que los scripts…' },
      choices: [
        { en: 'Change BIOS color', es: 'Cambien el color del BIOS' },
        { en: 'Accept inputs without rewriting code', es: 'Acepten entradas sin reescribir código' },
        { en: 'Delete Git history automatically always', es: 'Boren historial Git siempre automáticamente' },
      ],
      answer: 1,
    },
  },
  {
    id: 't15-error',
    track: 15,
    icon: '03',
    minutes: 10,
    xp: 55,
    title: { en: 'Error handling', es: 'Manejo de errores' },
    subtitle: { en: 'try / catch / -ErrorAction', es: 'try / catch / -ErrorAction' },
    what: {
      en: 'try/catch traps failures. -ErrorAction Stop turns many non-terminating errors into catchable ones.',
      es: 'try/catch atrapa fallos. -ErrorAction Stop vuelve muchos errores no terminantes en atrapables.',
    },
    why: {
      en: 'Automation must fail loudly and safely, not silently corrupt state.',
      es: 'La automatización debe fallar alto y seguro, no corromper en silencio.',
    },
    where: {
      en: 'PowerShell scripts and advanced one-liners.',
      es: 'Scripts PowerShell y one-liners avanzados.',
    },
    platforms: {
      windows: { en: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }', es: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }' },
      linux: { en: 'pwsh same; bash uses set -e carefully.', es: 'pwsh igual; bash usa set -e con cuidado.' },
      termux: { en: 'Prefer bash set -e patterns here.', es: 'Prefiere patrones set -e de bash aquí.' },
    },
    breakdown: [
      { part: 'try', meaning: { en: 'attempt risky work', es: 'intentar trabajo riesgoso' } },
      { part: 'catch', meaning: { en: 'handle failure', es: 'manejar el fallo' } },
    ],
    example: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }',
    reference: [
      {
        name: 'try',
        example: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }',
        purpose: {
          en: 'try/catch traps failures. -ErrorAction Stop turns many non-terminating errors into catchable ones.',
          es: 'try/catch atrapa fallos. -ErrorAction Stop vuelve muchos errores no terminantes en atrapables.',
        },
        syntax: {
          en: 'try [options] [arguments]',
          es: 'try [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'missing',
    mistakes: [{ en: 'Empty catch blocks that swallow errors forever.', es: 'catch vacíos que tragan errores para siempre.' }],
    practice: {
      prompt: { en: 'try/catch a missing item and output missing', es: 'try/catch un ítem ausente y escribe missing' },
      accept: [
        'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }',
        "try { Get-Item nofile -ErrorAction Stop } catch { 'missing' }",
      ],
      output: 'missing',
      hint: { en: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }', es: 'try { Get-Item nofile -ErrorAction Stop } catch { "missing" }' },
    },
    check: {
      question: { en: 'try/catch is for…', es: 'try/catch sirve para…' },
      choices: [
        { en: 'Choosing wallpapers', es: 'Elegir fondos' },
        { en: 'Handling failures without crashing blindly', es: 'Manejar fallos sin crashear a ciegas' },
        { en: 'Renaming the kernel only', es: 'Solo renombrar el kernel' },
      ],
      answer: 1,
    },
  },
  {
    id: 't15-csv-report',
    track: 15,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'Build a CSV report', es: 'Armar un informe CSV' },
    subtitle: { en: 'Select-Object | Export-Csv', es: 'Select-Object | Export-Csv' },
    what: {
      en: 'Inventory scripts often export selected properties to CSV for humans and tickets.',
      es: 'Los scripts de inventario suelen exportar propiedades seleccionadas a CSV para humanos y tickets.',
    },
    why: {
      en: 'Ops handoffs need files, not terminal screenshots.',
      es: 'Las entregas de ops necesitan archivos, no capturas de terminal.',
    },
    where: {
      en: 'PowerShell on Windows fleets.',
      es: 'PowerShell en flotas Windows.',
    },
    platforms: {
      windows: { en: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation', es: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation' },
      linux: { en: 'pwsh or csvkit alternatives.', es: 'pwsh o alternativas csvkit.' },
      termux: { en: 'Use Python CSV later in Track 16.', es: 'Usa CSV de Python luego en Track 16.' },
    },
    breakdown: [
      { part: 'Export-Csv', meaning: { en: 'write CSV file', es: 'escribir archivo CSV' } },
      { part: '-NoTypeInformation', meaning: { en: 'skip #TYPE header noise', es: 'omitir ruido de cabecera #TYPE' } },
    ],
    example: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation',
    reference: [
      {
        name: 'Get-Process',
        example: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation',
        purpose: {
          en: 'Inventory scripts often export selected properties to CSV for humans and tickets.',
          es: 'Los scripts de inventario suelen exportar propiedades seleccionadas a CSV para humanos y tickets.',
        },
        syntax: {
          en: 'Get-Process [options] [arguments]',
          es: 'Get-Process [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) procs.csv written',
    mistakes: [{ en: 'Exporting Format-Table strings instead of objects.', es: 'Exportar strings de Format-Table en vez de objetos.' }],
    practice: {
      prompt: { en: 'Export Name,Id of processes to procs.csv', es: 'Exporta Name,Id de procesos a procs.csv' },
      accept: [
        'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation',
        'Get-Process | Select-Object Name,Id | Export-Csv -Path procs.csv -NoTypeInformation',
      ],
      output: '(simulated) procs.csv written',
      hint: { en: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation', es: 'Get-Process | Select-Object Name,Id | Export-Csv procs.csv -NoTypeInformation' },
    },
    check: {
      question: { en: 'Export-Csv should receive…', es: 'Export-Csv debería recibir…' },
      choices: [
        { en: 'Random wallpapers', es: 'Fondos al azar' },
        { en: 'Objects with properties', es: 'Objetos con propiedades' },
        { en: 'BIOS dumps only', es: 'Solo dumps de BIOS' },
      ],
      answer: 1,
    },
  },
  {
    id: 't15-scheduled',
    track: 15,
    icon: '05',
    minutes: 10,
    xp: 50,
    title: { en: 'Scheduled automation mindset', es: 'Mentalidad de automatización programada' },
    subtitle: { en: 'Task Scheduler / Register-ScheduledTask idea', es: 'idea Task Scheduler / Register-ScheduledTask' },
    what: {
      en: 'Scheduled tasks run scripts on a clock — backups, inventories, cleanup — without you watching.',
      es: 'Las tareas programadas corren scripts con reloj — respaldos, inventarios, limpieza — sin que mires.',
    },
    why: {
      en: 'Flagship ops products expect unattended reliability.',
      es: 'Los productos ops insignia esperan fiabilidad desatendida.',
    },
    where: {
      en: 'Windows Task Scheduler; Linux cron; know both exist.',
      es: 'Task Scheduler de Windows; cron de Linux; conoce ambos.',
    },
    platforms: {
      windows: { en: 'Get-ScheduledTask | Select-Object TaskName,State', es: 'Get-ScheduledTask | Select-Object TaskName,State' },
      linux: { en: 'crontab -l', es: 'crontab -l' },
      termux: { en: 'termux-job-scheduler / cron depending on setup', es: 'termux-job-scheduler / cron según tu configuración' },
    },
    breakdown: [
      { part: 'Get-ScheduledTask', meaning: { en: 'list Windows scheduled tasks', es: 'listar tareas programadas de Windows' } },
      { part: 'cron', meaning: { en: 'Linux time-based scheduler', es: 'programador por tiempo en Linux' } },
    ],
    example: 'Get-ScheduledTask',
    reference: [
      {
        name: 'Get-ScheduledTask',
        example: 'Get-ScheduledTask',
        purpose: {
          en: 'Scheduled tasks run scripts on a clock — backups, inventories, cleanup — without you watching.',
          es: 'Las tareas programadas corren scripts con reloj — respaldos, inventarios, limpieza — sin que mires.',
        },
        syntax: {
          en: 'Get-ScheduledTask [options] [arguments]',
          es: 'Get-ScheduledTask [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) TaskName State',
    mistakes: [{ en: 'Scheduling destructive scripts without logs or dry-run flags.', es: 'Programar scripts destructivos sin logs ni banderas dry-run.' }],
    practice: {
      prompt: { en: 'List scheduled tasks (lab).', es: 'Lista tareas programadas (lab).' },
      accept: ['Get-ScheduledTask', 'crontab -l', 'Get-ScheduledTask | Select-Object TaskName,State'],
      output: '(simulated) TaskName State',
      hint: { en: 'Get-ScheduledTask', es: 'Get-ScheduledTask' },
    },
    check: {
      question: { en: 'Schedulers exist to…', es: 'Los programadores existen para…' },
      choices: [
        { en: 'Change only mouse DPI', es: 'Cambiar solo DPI del ratón' },
        { en: 'Run work on a timetable without babysitting', es: 'Correr trabajo en horario sin cuidarlo' },
        { en: 'Delete SSH forever', es: 'Borrar SSH para siempre' },
      ],
      answer: 1,
    },
  },
];
