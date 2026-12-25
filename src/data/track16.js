/** Track 16 — Python Through the Terminal (product bible; complements Python Pal) */
export const TRACK16 = [
  {
    id: 't16-version',
    track: 16,
    icon: '01',
    minutes: 8,
    xp: 45,
    title: { en: 'Run Python and check version', es: 'Ejecutar Python y ver versión' },
    subtitle: { en: 'python --version', es: 'python --version' },
    what: {
      en: 'Confirm which Python the terminal will run. On some systems it is python3.',
      es: 'Confirma qué Python correrá la terminal. En algunos sistemas es python3.',
    },
    why: {
      en: 'Wrong version breaks packages and tutorials. This track complements Python Pal — terminal-side, not a full IDE course.',
      es: 'La versión equivocada rompe paquetes y tutoriales. Este track complementa Python Pal — lado terminal, no un curso IDE completo.',
    },
    where: {
      en: 'Anywhere Python is installed: Windows, WSL, Termux.',
      es: 'Donde Python esté instalado: Windows, WSL, Termux.',
    },
    platforms: {
      windows: { en: 'python --version', es: 'python --version' },
      linux: { en: 'python3 --version', es: 'python3 --version' },
      termux: { en: 'python --version after pkg install python', es: 'python --version tras pkg install python' },
    },
    breakdown: [
      { part: 'python', meaning: { en: 'launcher for the interpreter', es: 'lanzador del intérprete' } },
      { part: '--version', meaning: { en: 'print version and exit', es: 'imprimir versión y salir' } },
    ],
    example: 'python --version',
    reference: [
      {
        name: 'python',
        example: 'python --version',
        purpose: {
          en: 'Confirm which Python the terminal will run. On some systems it is python3.',
          es: 'Confirma qué Python correrá la terminal. En algunos sistemas es python3.',
        },
        syntax: {
          en: 'python [options] [arguments]',
          es: 'python [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'Python 3.12.0',
    mistakes: [{ en: 'Installing packages for a different Python than the one you run.', es: 'Instalar paquetes para un Python distinto al que ejecutas.' }],
    practice: {
      prompt: { en: 'Print the Python version', es: 'Imprime la versión de Python' },
      accept: ['python --version', 'python -V', 'python3 --version', 'python3 -V'],
      output: 'Python 3.12.0',
      hint: { en: 'python --version', es: 'python --version' },
    },
    check: {
      question: { en: 'This track’s relationship to Python Pal…', es: 'Relación de este track con Python Pal…' },
      choices: [
        { en: 'Replaces it entirely', es: 'Lo reemplaza por completo' },
        { en: 'Complements it from the terminal side', es: 'Lo complementa desde el lado terminal' },
        { en: 'Is unrelated to coding', es: 'No tiene relación con código' },
      ],
      answer: 1,
    },
  },
  {
    id: 't16-repl',
    track: 16,
    icon: '02',
    minutes: 8,
    xp: 45,
    title: { en: 'REPL quick checks', es: 'Comprobaciones rápidas en el REPL' },
    subtitle: { en: 'python -c', es: 'python -c' },
    what: {
      en: 'python -c runs a short snippet without opening a file — great for sanity checks.',
      es: 'python -c corre un snippet corto sin abrir archivo — ideal para comprobaciones.',
    },
    why: {
      en: 'Prove imports and expressions before writing a whole script.',
      es: 'Prueba imports y expresiones antes de escribir un script entero.',
    },
    where: {
      en: 'Any Python install.',
      es: 'Cualquier instalación Python.',
    },
    platforms: {
      windows: { en: 'python -c "print(2+2)"', es: 'python -c "print(2+2)"' },
      linux: { en: 'python3 -c "print(2+2)"', es: 'python3 -c "print(2+2)"' },
      termux: { en: 'python -c "print(2+2)"', es: 'python -c "print(2+2)"' },
    },
    breakdown: [
      { part: '-c', meaning: { en: 'run this code string', es: 'ejecutar esta cadena de código' } },
      { part: 'print(2+2)', meaning: { en: 'tiny expression', es: 'expresión minúscula' } },
    ],
    example: 'python -c "print(2+2)"',
    reference: [
      {
        name: 'python',
        example: 'python -c "print(2+2)"',
        purpose: {
          en: 'python -c runs a short snippet without opening a file — great for sanity checks.',
          es: 'python -c corre un snippet corto sin abrir archivo — ideal para comprobaciones.',
        },
        syntax: {
          en: 'python [options] [arguments]',
          es: 'python [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '4',
    mistakes: [{ en: 'Quoting hell across PowerShell vs bash — match your shell.', es: 'Infierno de comillas entre PowerShell y bash — adapta tu shell.' }],
    practice: {
      prompt: { en: 'Print 4 using python -c', es: 'Imprime 4 con python -c' },
      accept: [
        'python -c "print(2+2)"',
        "python -c 'print(2+2)'",
        'python3 -c "print(2+2)"',
        "python3 -c 'print(2+2)'",
      ],
      output: '4',
      hint: { en: 'python -c "print(2+2)"', es: 'python -c "print(2+2)"' },
    },
    check: {
      question: { en: 'python -c is best for…', es: 'python -c es mejor para…' },
      choices: [
        { en: 'Editing wallpapers', es: 'Editar fondos' },
        { en: 'Short one-off checks', es: 'Comprobaciones cortas de un tiro' },
        { en: 'Flashing BIOS', es: 'Flashear BIOS' },
      ],
      answer: 1,
    },
  },
  {
    id: 't16-run-py',
    track: 16,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'Run a .py file', es: 'Ejecutar un archivo .py' },
    subtitle: { en: 'python script.py', es: 'python script.py' },
    what: {
      en: 'Put code in a .py file and run it with the interpreter. Args come after the filename.',
      es: 'Pon código en un .py y córrelo con el intérprete. Los args van después del nombre.',
    },
    why: {
      en: 'Real utilities live in files, not only -c snippets.',
      es: 'Las utilidades reales viven en archivos, no solo en snippets -c.',
    },
    where: {
      en: 'Project folders on any OS.',
      es: 'Carpetas de proyecto en cualquier SO.',
    },
    platforms: {
      windows: { en: 'python hello.py', es: 'python hello.py' },
      linux: { en: 'python3 hello.py', es: 'python3 hello.py' },
      termux: { en: 'python hello.py', es: 'python hello.py' },
    },
    breakdown: [
      { part: 'python', meaning: { en: 'interpreter', es: 'intérprete' } },
      { part: 'hello.py', meaning: { en: 'script file', es: 'archivo script' } },
    ],
    example: 'python hello.py',
    reference: [
      {
        name: 'python',
        example: 'python hello.py',
        purpose: {
          en: 'Put code in a .py file and run it with the interpreter. Args come after the filename.',
          es: 'Pon código en un .py y córrelo con el intérprete. Los args van después del nombre.',
        },
        syntax: {
          en: 'python [options] [arguments]',
          es: 'python [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: 'hello from Terminal Forge',
    mistakes: [{ en: 'Running from the wrong working directory so imports fail.', es: 'Correr desde el directorio equivocado y fallan imports.' }],
    practice: {
      prompt: { en: 'Run hello.py', es: 'Ejecuta hello.py' },
      accept: ['python hello.py', 'python3 hello.py'],
      output: 'hello from Terminal Forge',
      hint: { en: 'python hello.py', es: 'python hello.py' },
    },
    check: {
      question: { en: 'Arguments to a script usually go…', es: 'Los argumentos a un script suelen ir…' },
      choices: [
        { en: 'Inside the GPU', es: 'Dentro de la GPU' },
        { en: 'After the script filename', es: 'Después del nombre del script' },
        { en: 'Only in wallpapers', es: 'Solo en fondos' },
      ],
      answer: 1,
    },
  },
  {
    id: 't16-pip-venv',
    track: 16,
    icon: '04',
    minutes: 12,
    xp: 60,
    title: { en: 'pip and virtual environments', es: 'pip y entornos virtuales' },
    subtitle: { en: 'python -m venv / pip install', es: 'python -m venv / pip install' },
    what: {
      en: 'venv isolates project packages. pip installs into the active environment.',
      es: 'venv aísla paquetes del proyecto. pip instala en el entorno activo.',
    },
    why: {
      en: 'Global installs create “works on my machine” hell. Flagship discipline uses venvs.',
      es: 'Instalaciones globales crean el infierno “en mi máquina funciona.” La disciplina insignia usa venvs.',
    },
    where: {
      en: 'Project roots on desktop/WSL/Termux.',
      es: 'Raíces de proyecto en escritorio/WSL/Termux.',
    },
    platforms: {
      windows: { en: 'python -m venv .venv ; .\\.venv\\Scripts\\Activate.ps1', es: 'python -m venv .venv ; .\\.venv\\Scripts\\Activate.ps1' },
      linux: { en: 'python3 -m venv .venv ; source .venv/bin/activate', es: 'python3 -m venv .venv ; source .venv/bin/activate' },
      termux: { en: 'python -m venv .venv ; source .venv/bin/activate', es: 'python -m venv .venv ; source .venv/bin/activate' },
    },
    breakdown: [
      { part: 'python -m venv .venv', meaning: { en: 'create an isolated env folder', es: 'crear carpeta de entorno aislado' } },
      { part: 'pip install', meaning: { en: 'install packages into the active env', es: 'instalar paquetes en el env activo' } },
    ],
    example: 'python -m venv .venv',
    reference: [
      {
        name: 'python',
        example: 'python -m venv .venv',
        purpose: {
          en: 'venv isolates project packages. pip installs into the active environment.',
          es: 'venv aísla paquetes del proyecto. pip instala en el entorno activo.',
        },
        syntax: {
          en: 'python [options] [arguments]',
          es: 'python [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) created .venv',
    mistakes: [{ en: 'pip installing with sudo into system Python casually.', es: 'pip install con sudo al Python del sistema a la ligera.' }],
    practice: {
      prompt: { en: 'Create a venv named .venv', es: 'Crea un venv llamado .venv' },
      accept: ['python -m venv .venv', 'python3 -m venv .venv'],
      output: '(simulated) created .venv',
      hint: { en: 'python -m venv .venv', es: 'python -m venv .venv' },
    },
    check: {
      question: { en: 'venv exists to…', es: 'venv existe para…' },
      choices: [
        { en: 'Change mouse color', es: 'Cambiar el color del ratón' },
        { en: 'Isolate project dependencies', es: 'Aislar dependencias del proyecto' },
        { en: 'Delete SSH keys automatically', es: 'Borrar claves SSH automáticamente' },
      ],
      answer: 1,
    },
  },
  {
    id: 't16-files',
    track: 16,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Files from Python in the terminal', es: 'Archivos desde Python en la terminal' },
    subtitle: { en: 'pathlib / open mindset', es: 'mentalidad pathlib / open' },
    what: {
      en: 'Terminal Python utilities often rename, scan, or rewrite files — always on a copy first in real life.',
      es: 'Las utilidades Python de terminal suelen renombrar, escanear o reescribir — siempre en una copia primero en la vida real.',
    },
    why: {
      en: 'Capstone file organizers combine shell navigation with Python logic.',
      es: 'Los organizadores capstone combinan navegación shell con lógica Python.',
    },
    where: {
      en: 'Scripts run from a known working directory.',
      es: 'Scripts corridos desde un directorio de trabajo conocido.',
    },
    platforms: {
      windows: { en: "python -c \"from pathlib import Path; print(Path('.').resolve())\"", es: "python -c \"from pathlib import Path; print(Path('.').resolve())\"" },
      linux: { en: "python3 -c \"from pathlib import Path; print(Path('.').resolve())\"", es: "python3 -c \"from pathlib import Path; print(Path('.').resolve())\"" },
      termux: { en: 'Same pathlib idea.', es: 'Misma idea pathlib.' },
    },
    breakdown: [
      { part: 'pathlib.Path', meaning: { en: 'modern path object', es: 'objeto de ruta moderno' } },
      { part: 'resolve()', meaning: { en: 'absolute path', es: 'ruta absoluta' } },
    ],
    example: "python -c \"from pathlib import Path; print(Path('.').resolve())\"",
    expectedOutput: 'C:\\Users\\justi\\Desktop\\terminal-forge',
    mistakes: [{ en: 'Bulk-renaming originals with no undo plan.', es: 'Renombrar originales en lote sin plan de deshacer.' }],
    practice: {
      prompt: { en: 'Print resolved Path of . with pathlib', es: 'Imprime Path resuelto de . con pathlib' },
      accept: [
        "python -c \"from pathlib import Path; print(Path('.').resolve())\"",
        "python3 -c \"from pathlib import Path; print(Path('.').resolve())\"",
      ],
      output: 'C:\\Users\\justi\\Desktop\\terminal-forge',
      hint: { en: "python -c \"from pathlib import Path; print(Path('.').resolve())\"", es: "python -c \"from pathlib import Path; print(Path('.').resolve())\"" },
    },
    check: {
      question: { en: 'Before bulk file changes…', es: 'Antes de cambios masivos de archivos…' },
      choices: [
        { en: 'Disable all logs forever', es: 'Desactiva todos los logs para siempre' },
        { en: 'Work on copies / have a backup plan', es: 'Trabaja en copias / ten plan de respaldo' },
        { en: 'Share private keys', es: 'Comparte claves privadas' },
      ],
      answer: 1,
    },
  },
];
