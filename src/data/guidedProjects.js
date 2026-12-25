/** Guided multi-step projects chaining track skills. */
export const GUIDED_PROJECTS = [
  {
    id: 'ops-notebook',
    tracks: [1, 2, 3],
    title: { en: 'Operator notebook', es: 'Cuaderno de operador' },
    desc: {
      en: 'Create a notes folder, prove where you are, and leave a ready marker file.',
      es: 'Crea una carpeta de notas, demuestra dónde estás y deja un archivo marcador listo.',
    },
    steps: [
      {
        id: 'mkdir',
        accept: ['mkdir notes', 'mkdir ./notes', 'New-Item -ItemType Directory notes'],
        output: '',
        prompt: {
          en: 'From your home folder, create a directory named notes.',
          es: 'Desde tu carpeta home, crea un directorio llamado notes.',
        },
        hint: { en: 'mkdir notes', es: 'mkdir notes' },
      },
      {
        id: 'pwd',
        accept: ['pwd', 'Get-Location', 'cd'],
        output: '/home/justi',
        prompt: {
          en: 'Print your current working directory.',
          es: 'Imprime tu directorio de trabajo actual.',
        },
        hint: { en: 'pwd', es: 'pwd' },
      },
      {
        id: 'touch',
        accept: ['touch notes/ready.txt', 'echo ready > notes/ready.txt', 'New-Item notes/ready.txt'],
        output: '',
        prompt: {
          en: 'Create notes/ready.txt (empty file is fine).',
          es: 'Crea notes/ready.txt (archivo vacío está bien).',
        },
        hint: { en: 'touch notes/ready.txt', es: 'touch notes/ready.txt' },
      },
    ],
  },
  {
    id: 'log-digest',
    tracks: [4, 13],
    title: { en: 'Log digest', es: 'Resumen de logs' },
    desc: {
      en: 'Search text, shape output with pipes, and count lines — a mini on-call habit.',
      es: 'Busca texto, moldea salida con tuberías y cuenta líneas — un hábito mini on-call.',
    },
    steps: [
      {
        id: 'grep',
        accept: ['grep error sample.log', 'grep "error" sample.log', 'Select-String error sample.log'],
        output: 'error: timeout\nerror: retry',
        prompt: {
          en: 'List lines containing error in sample.log',
          es: 'Lista líneas que contengan error en sample.log',
        },
        hint: { en: 'grep error sample.log', es: 'grep error sample.log' },
      },
      {
        id: 'wc',
        accept: ['wc -l sample.log', 'Get-Content sample.log | Measure-Object -Line'],
        output: '42 sample.log',
        prompt: {
          en: 'Count lines in sample.log',
          es: 'Cuenta líneas en sample.log',
        },
        hint: { en: 'wc -l sample.log', es: 'wc -l sample.log' },
      },
    ],
  },
  {
    id: 'remote-prep',
    tracks: [11, 12],
    title: { en: 'Remote prep', es: 'Preparación remota' },
    desc: {
      en: 'Check reachability and practice the commands you use before SSH.',
      es: 'Comprueba alcance y practica los comandos que usas antes de SSH.',
    },
    steps: [
      {
        id: 'ping',
        accept: ['ping -c 1 example.com', 'ping example.com', 'Test-NetConnection example.com'],
        output: '1 packets transmitted, 1 received',
        prompt: {
          en: 'Ping example.com once (simulated).',
          es: 'Haz ping a example.com una vez (simulado).',
        },
        hint: { en: 'ping -c 1 example.com', es: 'ping -c 1 example.com' },
      },
    ],
  },
];