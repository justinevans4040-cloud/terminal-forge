/** Track 22 — Archives and Compression (Tier 1 content audit) */
export const TRACK22 = [
  {
    id: "t22-tar",
    track: 22,
    icon: "01",
    minutes: 12,
    xp: 58,
    title: {
      en: "Tape archives with tar",
      es: "Empaquetar archivos con tar"
    },
    subtitle: {
      en: "create · extract · list",
      es: "crear · extraer · listar"
    },
    what: {
      en: "tar bundles many files into one .tar archive (often gzipped to .tar.gz). Common flags: -c create, -x extract, -f file, -v verbose, -t list contents.",
      es: "tar agrupa muchos archivos en un .tar (a menudo comprimido .tar.gz). Flags comunes: -c crear, -x extraer, -f archivo, -v detallado, -t listar contenido."
    },
    why: {
      en: "Shipping folders to servers and backups still lean on tar on Unix systems.",
      es: "Enviar carpetas a servidores y respaldos aún dependen de tar en sistemas Unix."
    },
    where: {
      en: "Linux, macOS, WSL, Termux. Windows 10+ includes tar.exe; otherwise 7-Zip.",
      es: "Linux, macOS, WSL, Termux. Windows 10+ incluye tar.exe; si no, 7-Zip."
    },
    platforms: {
      windows: {
        en: "tar -cvf backup.tar projects",
        es: "tar -cvf backup.tar projects"
      },
      linux: {
        en: "tar -xvf backup.tar",
        es: "tar -xvf backup.tar"
      },
      termux: {
        en: "pkg install tar if missing.",
        es: "pkg install tar si falta."
      }
    },
    breakdown: [
      {
        part: "-c",
        meaning: {
          en: "create archive",
          es: "crear archivo"
        }
      },
      {
        part: "-x",
        meaning: {
          en: "extract archive",
          es: "extraer archivo"
        }
      },
      {
        part: "-f",
        meaning: {
          en: "archive filename follows",
          es: "el nombre del archivo va después"
        }
      }
    ],
    example: "tar -cvf backup.tar projects",
    reference: [
      {
        name: "tar",
        example: "tar -cvf backup.tar projects",
        purpose: {
          en: "tar bundles many files into one .tar archive (often gzipped to .tar.gz). Common flags: -c create, -x extract, -f file, -v verbose, -t list contents.",
          es: "tar agrupa muchos archivos en un .tar (a menudo comprimido .tar.gz). Flags comunes: -c crear, -x extraer, -f archivo, -v detallado, -t listar contenido."
        },
        syntax: {
          en: "tar [options] [arguments]",
          es: "tar [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "projects/\nprojects/notes.txt\n",
    mistakes: [
      {
        en: "Extracting tar as root into / — can overwrite system files.",
        es: "Extraer tar como root en / — puede sobrescribir archivos del sistema."
      }
    ],
    practice: {
      prompt: {
        en: "Create archive backup.tar from the projects folder: tar -cvf backup.tar projects",
        es: "Crea backup.tar desde la carpeta projects: tar -cvf backup.tar projects"
      },
      accept: [
        "tar -cvf backup.tar projects",
        "tar -c -v -f backup.tar projects",
        "tar cvf backup.tar projects"
      ],
      output: "backup.tar created",
      hint: {
        en: "tar -cvf backup.tar projects",
        es: "tar -cvf backup.tar projects"
      }
    },
    check: {
      question: {
        en: "tar -tf archive.tar mostly…",
        es: "tar -tf archive.tar sobre todo…"
      },
      choices: [
        {
          en: "Encrypts with a new password",
          es: "Cifra con una contraseña nueva"
        },
        {
          en: "Lists contents without extracting",
          es: "Lista el contenido sin extraer"
        },
        {
          en: "Renames every file to .tar",
          es: "Renombra cada archivo a .tar"
        }
      ],
      answer: 1,
      explain: {
        en: "-t is table of contents — inspect before you extract unknown archives.",
        es: "-t es tabla de contenidos — inspecciona antes de extraer archivos desconocidos."
      }
    }
  },
  {
    id: "t22-gzip",
    track: 22,
    icon: "02",
    minutes: 10,
    xp: 52,
    title: {
      en: "gzip single files",
      es: "Comprimir archivos con gzip"
    },
    subtitle: {
      en: ".gz · gunzip · tar czf",
      es: ".gz · gunzip · tar czf"
    },
    what: {
      en: "gzip compresses one file (often replacing it with .gz). gunzip restores. tar -czf bundles and compresses a folder in one step.",
      es: "gzip comprime un archivo (a menudo lo reemplaza por .gz). gunzip restaura. tar -czf empaqueta y comprime una carpeta en un paso."
    },
    why: {
      en: "Logs and exports shrink for transfer — gzip is the default dialect on Linux logs.",
      es: "Logs y exportaciones se reducen para transferir — gzip es el dialecto por defecto en logs Linux."
    },
    where: {
      en: "Linux/Termux/WSL gzip. Windows: tar -czf or WSL gzip.",
      es: "gzip en Linux/Termux/WSL. Windows: tar -czf o gzip en WSL."
    },
    platforms: {
      windows: {
        en: "tar -czf logs.tgz logs/",
        es: "tar -czf logs.tgz logs/"
      },
      linux: {
        en: "gzip big.log",
        es: "gzip big.log"
      },
      termux: {
        en: "Same gzip/gunzip.",
        es: "Mismo gzip/gunzip."
      }
    },
    breakdown: [
      {
        part: "gzip",
        meaning: {
          en: "compress file to .gz",
          es: "comprimir archivo a .gz"
        }
      },
      {
        part: "tar -czf",
        meaning: {
          en: "create gzipped tar archive",
          es: "crear tar comprimido con gzip"
        }
      }
    ],
    example: "tar -czf backup.tgz projects",
    reference: [
      {
        name: "tar",
        example: "tar -czf backup.tgz projects",
        purpose: {
          en: "gzip compresses one file (often replacing it with .gz). gunzip restores. tar -czf bundles and compresses a folder in one step.",
          es: "gzip comprime un archivo (a menudo lo reemplaza por .gz). gunzip restaura. tar -czf empaqueta y comprime una carpeta en un paso."
        },
        syntax: {
          en: "tar [options] [arguments]",
          es: "tar [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "backup.tgz (smaller than raw tar)",
    mistakes: [
      {
        en: "gzip does not archive folders by itself — combine with tar for trees.",
        es: "gzip no empaqueta carpetas solo — combínalo con tar para árboles."
      }
    ],
    practice: {
      prompt: {
        en: "Create compressed tarball backup.tgz from projects with tar -czf.",
        es: "Crea el tarball comprimido backup.tgz desde projects con tar -czf."
      },
      accept: [
        "tar -czf backup.tgz projects",
        "tar -zcvf backup.tgz projects",
        "tar czf backup.tgz projects"
      ],
      output: "backup.tgz created",
      hint: {
        en: "tar -czf backup.tgz projects",
        es: "tar -czf backup.tgz projects"
      }
    },
    check: {
      question: {
        en: "Compared to plain tar, tar -czf also…",
        es: "Comparado con tar simple, tar -czf también…"
      },
      choices: [
        {
          en: "Deletes the source folder automatically",
          es: "Borra la carpeta origen automáticamente"
        },
        {
          en: "Compresses the archive with gzip",
          es: "Comprime el archivo con gzip"
        },
        {
          en: "Requires a GUI only",
          es: "Requiere solo interfaz gráfica"
        }
      ],
      answer: 1,
      explain: {
        en: "-z tells tar to pipe through gzip — one file, smaller on disk.",
        es: "-z indica a tar pasar por gzip — un archivo, más pequeño en disco."
      }
    }
  },
  {
    id: "t22-zip",
    track: 22,
    icon: "03",
    minutes: 10,
    xp: 50,
    title: {
      en: "ZIP archives",
      es: "Archivos ZIP"
    },
    subtitle: {
      en: "zip · unzip",
      es: "zip · unzip"
    },
    what: {
      en: "zip packages files with compression familiar on Windows and macOS. unzip extracts. Handy when emailing folders or sharing with non-Unix teammates.",
      es: "zip empaqueta archivos con compresión conocida en Windows y macOS. unzip extrae. Útil para enviar carpetas por correo o compartir con compañeros sin Unix."
    },
    why: {
      en: "Cross-platform handoffs often ask for .zip — know both zip and tar workflows.",
      es: "Las entregas multiplataforma piden .zip — conoce flujos zip y tar."
    },
    where: {
      en: "zip/unzip on Linux (often apt install). Windows: Explorer “Send to compressed folder” or tar -a for zip.",
      es: "zip/unzip en Linux (a menudo apt install). Windows: Explorer “Enviar a carpeta comprimida” o tar -a para zip."
    },
    platforms: {
      windows: {
        en: "Compress-Archive -Path projects -DestinationPath projects.zip",
        es: "Compress-Archive -Path projects -DestinationPath projects.zip"
      },
      linux: {
        en: "zip -r projects.zip projects/",
        es: "zip -r projects.zip projects/"
      },
      termux: {
        en: "pkg install zip unzip.",
        es: "pkg install zip unzip."
      }
    },
    breakdown: [
      {
        part: "zip -r",
        meaning: {
          en: "recurse into directories",
          es: "recorrer directorios"
        }
      },
      {
        part: "unzip",
        meaning: {
          en: "extract .zip archive",
          es: "extraer archivo .zip"
        }
      }
    ],
    example: "zip -r projects.zip projects",
    reference: [
      {
        name: "zip",
        example: "zip -r projects.zip projects",
        purpose: {
          en: "zip packages files with compression familiar on Windows and macOS. unzip extracts. Handy when emailing folders or sharing with non-Unix teammates.",
          es: "zip empaqueta archivos con compresión conocida en Windows y macOS. unzip extrae. Útil para enviar carpetas por correo o compartir con compañeros sin Unix."
        },
        syntax: {
          en: "zip [options] [arguments]",
          es: "zip [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "adding: projects/ (stored 0%)\n",
    mistakes: [
      {
        en: "Forgetting -r and getting an empty-looking archive of an empty folder shell.",
        es: "Olvidar -r y obtener un archivo que parece vacío."
      }
    ],
    practice: {
      prompt: {
        en: "Type zip -r projects.zip projects to archive the folder recursively.",
        es: "Escribe zip -r projects.zip projects para archivar la carpeta de forma recursiva."
      },
      accept: [
        "zip -r projects.zip projects",
        "zip -r projects.zip projects/"
      ],
      output: "adding: projects/",
      hint: {
        en: "zip -r projects.zip projects",
        es: "zip -r projects.zip projects"
      }
    },
    check: {
      question: {
        en: "zip -r is needed when…",
        es: "zip -r hace falta cuando…"
      },
      choices: [
        {
          en: "You only compress one empty line of text",
          es: "Solo comprimes una línea vacía"
        },
        {
          en: "You want files inside subfolders included",
          es: "Quieres incluir archivos en subcarpetas"
        },
        {
          en: "You never want compression",
          es: "Nunca quieres compresión"
        }
      ],
      answer: 1,
      explain: {
        en: "-r walks the directory tree so the archive mirrors the folder layout.",
        es: "-r recorre el árbol de directorios para que el archivo refleje la estructura."
      }
    }
  },
  {
    id: "t22-compress-archive",
    track: 22,
    icon: "04",
    minutes: 10,
    xp: 50,
    title: {
      en: "Compress-Archive in PowerShell",
      es: "Compress-Archive en PowerShell"
    },
    subtitle: {
      en: "native Windows zip",
      es: "zip nativo en Windows"
    },
    what: {
      en: "Compress-Archive -Path folder -DestinationPath out.zip creates a zip without extra tools. Expand-Archive extracts. Paths use Windows syntax but the archive is standard zip.",
      es: "Compress-Archive -Path carpeta -DestinationPath out.zip crea zip sin herramientas extra. Expand-Archive extrae. Las rutas usan sintaxis Windows pero el archivo es zip estándar."
    },
    why: {
      en: "PowerShell-first learners should zip confidently before installing GNU zip.",
      es: "Quienes viven en PowerShell deben comprimir con confianza antes de instalar GNU zip."
    },
    where: {
      en: "Windows PowerShell 5+ and PowerShell 7 on Windows.",
      es: "Windows PowerShell 5+ y PowerShell 7 en Windows."
    },
    platforms: {
      windows: {
        en: "Compress-Archive -Path .\\projects -DestinationPath .\\projects.zip",
        es: "Compress-Archive -Path .\\projects -DestinationPath .\\projects.zip"
      },
      linux: {
        en: "Use zip or tar on Linux — Compress-Archive is PowerShell-native.",
        es: "Usa zip o tar en Linux — Compress-Archive es nativo de PowerShell."
      },
      termux: {
        en: "Use zip/unzip packages on phone.",
        es: "Usa paquetes zip/unzip en el teléfono."
      }
    },
    breakdown: [
      {
        part: "-Path",
        meaning: {
          en: "what to include",
          es: "qué incluir"
        }
      },
      {
        part: "-DestinationPath",
        meaning: {
          en: "output .zip file",
          es: "archivo .zip de salida"
        }
      }
    ],
    example: "Compress-Archive -Path projects -DestinationPath projects.zip",
    reference: [
      {
        name: "Compress-Archive",
        example: "Compress-Archive -Path projects -DestinationPath projects.zip",
        purpose: {
          en: "Compress-Archive -Path folder -DestinationPath out.zip creates a zip without extra tools. Expand-Archive extracts. Paths use Windows syntax but the archive is standard zip.",
          es: "Compress-Archive -Path carpeta -DestinationPath out.zip crea zip sin herramientas extra. Expand-Archive extrae. Las rutas usan sintaxis Windows pero el archivo es zip estándar."
        },
        syntax: {
          en: "Compress-Archive [options] [arguments]",
          es: "Compress-Archive [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(projects.zip created in current location)",
    mistakes: [
      {
        en: "DestinationPath pointing inside the folder you are archiving — recursive mess.",
        es: "DestinationPath dentro de la carpeta que archivas — lío recursivo."
      }
    ],
    practice: {
      prompt: {
        en: "Zip projects to projects.zip using Compress-Archive (lab form).",
        es: "Comprime projects a projects.zip con Compress-Archive (forma del lab)."
      },
      accept: [
        "Compress-Archive -Path projects -DestinationPath projects.zip",
        "Compress-Archive -Path .\\projects -DestinationPath .\\projects.zip"
      ],
      output: "projects.zip created",
      hint: {
        en: "Compress-Archive -Path projects -DestinationPath projects.zip",
        es: "Compress-Archive -Path projects -DestinationPath projects.zip"
      }
    },
    check: {
      question: {
        en: "Expand-Archive does the opposite of…",
        es: "Expand-Archive hace lo contrario de…"
      },
      choices: [
        {
          en: "Get-Host",
          es: "Get-Host"
        },
        {
          en: "Compress-Archive",
          es: "Compress-Archive"
        },
        {
          en: "Clear-Host only on Linux",
          es: "Clear-Host solo en Linux"
        }
      ],
      answer: 1,
      explain: {
        en: "Compress packs; Expand unpacks — same zip format Explorer understands.",
        es: "Compress empaqueta; Expand desempaqueta — zip que Explorer entiende."
      }
    }
  }
];
