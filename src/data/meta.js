/** @typedef {{ en: string, es: string }} Bi */

/**
 * @typedef {object} AcceptCmd
 * @property {string} cmd
 * @property {Bi} [note]
 */

/**
 * @typedef {object} Lesson
 * @property {string} id
 * @property {number} track
 * @property {string} icon
 * @property {number} minutes
 * @property {number} xp
 * @property {Bi} title
 * @property {Bi} subtitle
 * @property {Bi} what
 * @property {Bi} why
 * @property {Bi} where
 * @property {{ windows: Bi, linux: Bi, termux: Bi }} platforms
 * @property {{ part: string, meaning: Bi }[]} breakdown
 * @property {string} example
 * @property {string} expectedOutput
 * @property {Bi[]} mistakes
 * @property {{ prompt: Bi, accept: (string|AcceptCmd)[], output: string, hint: Bi }} practice
 * @property {{ question: Bi, choices: Bi[], answer: number }} check
 */

/** @type {import('./curriculumTypes.js')} */

export const TRACKS = [
  {
    id: 1,
    icon: '01',
    title: { en: 'Terminal Foundations', es: 'Fundamentos de terminal' },
    desc: {
      en: 'What this window is, how to read it, get help, and stay safe.',
      es: 'Qué es esta ventana, cómo leerla, pedir ayuda y estar seguro.',
    },
  },
  {
    id: 2,
    icon: '02',
    title: { en: 'Moving around', es: 'Moverse' },
    desc: {
      en: 'Find folders, jump around, and know where you are.',
      es: 'Encuentra carpetas, salta entre ellas y sabe dónde estás.',
    },
  },
  {
    id: 3,
    icon: '03',
    title: { en: 'Files & folders', es: 'Archivos y carpetas' },
    desc: {
      en: 'Create, copy, move, and clean up without fear.',
      es: 'Crea, copia, mueve y ordena sin miedo.',
    },
  },
];

export const STR = {
  en: {
    tag: 'For vibe coders and anyone entering tech — learn how real products get built, from day one to confident.',
    progress: 'Overall progress',
    complete: 'Lessons completed',
    safe: 'Safe practice only. Nothing here changes your real computer or phone.',
    training: 'English · Spanish · beginner → confident',
    headline: 'See the machine. Drive it safely.',
    sub: 'Plain words first. Real skill next. Industry jargon only when you are ready.',
    paths: 'Learning tracks',
    lab: 'Practice box',
    reset: 'Reset',
    run: 'Run',
    done: 'Mark complete',
    lessons: 'lessons',
    correct: 'Correct.',
    altOk: 'That works too — different name, same job.',
    try: 'Not quite yet.',
    completed: 'Lesson completed.',
    welcome: 'Welcome to Terminal Forge',
    welcomeSub:
      'Built for people who ship ideas with AI help and want to understand the real command line underneath — and for anyone starting a tech path. English or Spanish. Practice stays on this device.',
    namePrompt: "What's your name? (optional)",
    namePlaceholder: 'Your name',
    choose: 'Choose your learning language',
    start: 'Start learning',
    noAccount: 'No account · Progress stays on this device',
    target: 'Practice goal',
    forgeBy: 'Created by ForgeFront Systems',
    what: 'What it does',
    why: 'Why it matters',
    where: 'Where it works',
    platforms: 'On Windows, Linux, and phone (Termux)',
    windows: 'Windows',
    linux: 'Linux / WSL',
    termux: 'Termux (Android)',
    breakdown: 'Break it into pieces',
    example: 'Safe example',
    expected: 'What you should see',
    mistakes: 'Easy mistakes',
    practice: 'Try it',
    check: 'Quick check',
    hint: 'Hint',
    next: 'Next lesson',
    teach: 'Lesson',
    challenge: 'Challenge',
    reveal: 'Show goal',
    hide: 'Hide goal',
    modeLessons: 'Lessons',
    modeSymbols: 'Symbol index',
    defsLabel: 'Definition help',
    defsFull: 'Full help — teach me',
    defsLight: 'Short hints',
    defsOff: 'No definition popups',
    termOpenIndex: 'Open full card in Symbol Index',
    termWhyLabel: 'Why you care',
    openSymbols: 'Lost on a mark? Open Symbol index',
    openSymbolsHint: '$, ~, |, >, *, quotes — plain words first. Industry names later.',
    symbolsTitle: 'Symbol index',
    symbolsSub:
      'Every weird mark ($ ~ | > *) explained in plain words. Start here anytime you feel lost.',
    symbolsSearch: 'Search a mark or word…',
    symbolsWhy: 'Why you care',
    symbolsExample: 'Example',
    symbolsWatch: 'Watch out',
    symbolsAlso: 'What pros call it (later)',
    symbolsLevel: 'Level',
    symbolsEmpty: 'No matches. Try $, ~, pipe, or quotes.',
    symbolsCount: 'marks explained',
    quickTitle: 'First 5 minutes',
    quickSub: 'One clean path to confidence.',
    quickStart: 'Start quick path',
    quickContinue: 'Continue quick path',
    quickDone: 'Quick path complete',
    quickStep: 'Step',
    quickSafety: 'Safety rule: before delete, list first, confirm name, then delete.',
    levelsTitle: 'Earned levels',
    levelLocked: 'Locked',
    levelEarned: 'Earned',
  },
  es: {
    tag: 'Para vibe coders y quien entra a la tech — entiende cómo se construyen productos reales, de cero a con confianza.',
    progress: 'Progreso general',
    complete: 'Lecciones completadas',
    safe: 'Solo práctica segura. Nada aquí cambia tu computadora o teléfono real.',
    training: 'Inglés · Español · principiante → con confianza',
    headline: 'Mira la máquina. Conducela con cuidado.',
    sub: 'Palabras claras primero. Habilidad real después. Jerga de la industria solo cuando estés listo.',
    paths: 'Rutas de aprendizaje',
    lab: 'Caja de práctica',
    reset: 'Restablecer',
    run: 'Ejecutar',
    done: 'Marcar completada',
    lessons: 'lecciones',
    correct: 'Correcto.',
    altOk: 'También vale — otro nombre, mismo trabajo.',
    try: 'Todavía no.',
    completed: 'Lección completada.',
    welcome: 'Bienvenido a Terminal Forge',
    welcomeSub:
      'Hecho para quienes crean con ayuda de IA y quieren entender la línea de comandos real — y para quien empieza en tech. Inglés o español. La práctica queda en este dispositivo.',
    namePrompt: '¿Cómo te llamas? (opcional)',
    namePlaceholder: 'Tu nombre',
    choose: 'Elige tu idioma de aprendizaje',
    start: 'Empezar a aprender',
    noAccount: 'Sin cuenta · El progreso queda en este dispositivo',
    target: 'Objetivo de práctica',
    forgeBy: 'Creado por ForgeFront Systems',
    what: 'Qué hace',
    why: 'Por qué importa',
    where: 'Dónde funciona',
    platforms: 'En Windows, Linux y teléfono (Termux)',
    windows: 'Windows',
    linux: 'Linux / WSL',
    termux: 'Termux (Android)',
    breakdown: 'Rómpelo en piezas',
    example: 'Ejemplo seguro',
    expected: 'Qué deberías ver',
    mistakes: 'Errores fáciles',
    practice: 'Pruébalo',
    check: 'Comprobación rápida',
    hint: 'Pista',
    next: 'Siguiente lección',
    teach: 'Lección',
    challenge: 'Desafío',
    reveal: 'Mostrar objetivo',
    hide: 'Ocultar objetivo',
    modeLessons: 'Lecciones',
    modeSymbols: 'Índice de símbolos',
    defsLabel: 'Ayuda de definiciones',
    defsFull: 'Ayuda completa — enséñame',
    defsLight: 'Pistas cortas',
    defsOff: 'Sin ventanas de definición',
    termOpenIndex: 'Abrir ficha completa en el Índice',
    termWhyLabel: 'Por qué te importa',
    openSymbols: '¿Marca rara? Abre el Índice de símbolos',
    openSymbolsHint: '$, ~, |, >, *, comillas — palabras claras primero. Nombres de la industria después.',
    symbolsTitle: 'Índice de símbolos',
    symbolsSub:
      'Cada marca rara ($ ~ | > *) explicada con palabras claras. Ven aquí cuando te sientas perdido.',
    symbolsSearch: 'Busca una marca o palabra…',
    symbolsWhy: 'Por qué te importa',
    symbolsExample: 'Ejemplo',
    symbolsWatch: 'Cuidado',
    symbolsAlso: 'Cómo lo llaman los pros (después)',
    symbolsLevel: 'Nivel',
    symbolsEmpty: 'Sin coincidencias. Prueba $, ~, pipe o comillas.',
    symbolsCount: 'marcas explicadas',
    quickTitle: 'Primeros 5 minutos',
    quickSub: 'Una ruta limpia para ganar confianza.',
    quickStart: 'Iniciar ruta rápida',
    quickContinue: 'Continuar ruta rápida',
    quickDone: 'Ruta rápida completada',
    quickStep: 'Paso',
    quickSafety: 'Regla de seguridad: antes de borrar, lista, confirma nombre y luego borra.',
    levelsTitle: 'Niveles ganados',
    levelLocked: 'Bloqueado',
    levelEarned: 'Ganado',
  },
};
