/** Track 19 — Redirection and Pipes (Tier 1 content audit) */
export const TRACK19 = [
  {
    id: "t19-stdout-redirect",
    track: 19,
    icon: "01",
    minutes: 11,
    xp: 55,
    title: {
      en: "Send output to a file",
      es: "Enviar salida a un archivo"
    },
    subtitle: {
      en: "> overwrite · >> append",
      es: "> sobrescribe · >> añade"
    },
    what: {
      en: "By default, a command prints to the screen (stdout). > sends that stream into a file instead — replacing what was there. >> adds to the end without wiping earlier content.",
      es: "Por defecto, un comando imprime en pantalla (stdout). > manda ese flujo a un archivo — reemplazando lo que había. >> añade al final sin borrar lo anterior."
    },
    why: {
      en: "Logs, backups, and build reports start as “capture this output somewhere safe.”",
      es: "Los logs, respaldos e informes de build empiezan como “captura esta salida en un sitio seguro”."
    },
    where: {
      en: "Bash, zsh, and PowerShell use similar redirection (PowerShell also has Out-File).",
      es: "Bash, zsh y PowerShell usan redirección parecida (PowerShell también tiene Out-File)."
    },
    platforms: {
      windows: {
        en: "echo report > C:\\temp\\report.txt   or   \"hello\" | Out-File notes.txt",
        es: "echo report > C:\\temp\\report.txt   o   \"hello\" | Out-File notes.txt"
      },
      linux: {
        en: "echo draft > notes.txt   then   echo more >> notes.txt",
        es: "echo draft > notes.txt   y luego   echo more >> notes.txt"
      },
      termux: {
        en: "Same > and >> as Linux.",
        es: "Mismo > y >> que en Linux."
      }
    },
    breakdown: [
      {
        part: "echo hello",
        meaning: {
          en: "command whose output you capture",
          es: "comando cuya salida capturas"
        }
      },
      {
        part: ">",
        meaning: {
          en: "write stdout to file (truncate)",
          es: "escribir stdout en archivo (truncar)"
        }
      },
      {
        part: ">>",
        meaning: {
          en: "write stdout to file (append)",
          es: "escribir stdout en archivo (añadir)"
        }
      }
    ],
    example: "echo hello > notes.txt",
    reference: [
      {
        name: "echo",
        example: "echo hello > notes.txt",
        purpose: {
          en: "By default, a command prints to the screen (stdout). > sends that stream into a file instead — replacing what was there. >> adds to the end without wiping earlier content.",
          es: "Por defecto, un comando imprime en pantalla (stdout). > manda ese flujo a un archivo — reemplazando lo que había. >> añade al final sin borrar lo anterior."
        },
        syntax: {
          en: "echo [options] [arguments]",
          es: "echo [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(no screen output — file notes.txt now contains hello)",
    mistakes: [
      {
        en: "Using > on a file you meant to keep — one redirect can wipe it.",
        es: "Usar > en un archivo que querías conservar — una redirección puede borrarlo."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Write the word hello into notes.txt using > (overwrite).",
        es: "Escribe la palabra hello en notes.txt con > (sobrescribir)."
      },
      accept: [
        "echo hello > notes.txt",
        "echo \"hello\" > notes.txt"
      ],
      output: "(file notes.txt contains hello)",
      hint: {
        en: "echo hello > notes.txt",
        es: "echo hello > notes.txt"
      }
    },
    check: {
      question: {
        en: "What does >> do compared to >?",
        es: "¿Qué hace >> comparado con >?"
      },
      choices: [
        {
          en: "Deletes the file twice as fast",
          es: "Borra el archivo el doble de rápido"
        },
        {
          en: "Appends to the file instead of replacing it",
          es: "Añade al archivo en vez de reemplazarlo"
        },
        {
          en: "Only works on folders",
          es: "Solo funciona en carpetas"
        }
      ],
      answer: 1,
      explain: {
        en: "> truncates the target file; >> keeps existing bytes and adds new output at the end.",
        es: "> trunca el archivo objetivo; >> conserva lo que había y añade la nueva salida al final."
      }
    }
  },
  {
    id: "t19-stdin-redirect",
    track: 19,
    icon: "02",
    minutes: 10,
    xp: 50,
    title: {
      en: "Read input from a file",
      es: "Leer entrada desde un archivo"
    },
    subtitle: {
      en: "< feed a file into a command",
      es: "< alimentar un archivo a un comando"
    },
    what: {
      en: "< tells the shell to take a command’s standard input from a file instead of the keyboard. Many commands accept either a filename argument or redirected stdin.",
      es: "< indica al shell que tome la entrada estándar de un archivo en vez del teclado. Muchos comandos aceptan un nombre de archivo como argumento o stdin redirigido."
    },
    why: {
      en: "Batch jobs and scripts reuse saved data — you rarely retype a whole file by hand.",
      es: "Los trabajos por lotes y scripts reutilizan datos guardados — rara vez reescribes un archivo entero a mano."
    },
    where: {
      en: "Universal on Unix shells. PowerShell often uses Get-Content file | command instead.",
      es: "Universal en shells Unix. PowerShell suele usar Get-Content archivo | comando."
    },
    platforms: {
      windows: {
        en: "Get-Content data.txt | Sort-Object",
        es: "Get-Content data.txt | Sort-Object"
      },
      linux: {
        en: "sort < data.txt",
        es: "sort < data.txt"
      },
      termux: {
        en: "Same < as Linux.",
        es: "Mismo < que en Linux."
      }
    },
    breakdown: [
      {
        part: "sort",
        meaning: {
          en: "command that can read lines from stdin",
          es: "comando que puede leer líneas de stdin"
        }
      },
      {
        part: "<",
        meaning: {
          en: "attach a file as stdin",
          es: "adjuntar un archivo como stdin"
        }
      },
      {
        part: "data.txt",
        meaning: {
          en: "source file",
          es: "archivo fuente"
        }
      }
    ],
    example: "sort < notes.txt",
    reference: [
      {
        name: "sort",
        example: "sort < notes.txt",
        purpose: {
          en: "< tells the shell to take a command’s standard input from a file instead of the keyboard. Many commands accept either a filename argument or redirected stdin.",
          es: "< indica al shell que tome la entrada estándar de un archivo en vez del teclado. Muchos comandos aceptan un nombre de archivo como argumento o stdin redirigido."
        },
        syntax: {
          en: "sort [options] [arguments]",
          es: "sort [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "alpha\nbeta\n",
    mistakes: [
      {
        en: "Confusing < with > — opposite directions on the data flow.",
        es: "Confundir < con > — direcciones opuestas en el flujo de datos."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Sort the lines of notes.txt by feeding it with < into sort.",
        es: "Ordena las líneas de notes.txt alimentando sort con <."
      },
      accept: [
        "sort < notes.txt"
      ],
      output: "alpha\nbeta\n",
      hint: {
        en: "sort < notes.txt",
        es: "sort < notes.txt"
      }
    },
    check: {
      question: {
        en: "The < redirect connects…",
        es: "La redirección < conecta…"
      },
      choices: [
        {
          en: "Two monitors together",
          es: "Dos monitores entre sí"
        },
        {
          en: "A file into a command’s input",
          es: "Un archivo a la entrada de un comando"
        },
        {
          en: "Only USB devices",
          es: "Solo dispositivos USB"
        }
      ],
      answer: 1,
      explain: {
        en: "Stdin normally comes from the keyboard; < replaces that source with file contents.",
        es: "Stdin suele venir del teclado; < sustituye esa fuente por el contenido del archivo."
      }
    }
  },
  {
    id: "t19-stderr-redirect",
    track: 19,
    icon: "03",
    minutes: 12,
    xp: 58,
    title: {
      en: "Separate errors from normal output",
      es: "Separar errores de la salida normal"
    },
    subtitle: {
      en: "2> stderr · 2>&1 merge",
      es: "2> stderr · 2>&1 unir"
    },
    what: {
      en: "Programs use stream 1 for normal output and stream 2 for errors. 2> file saves only errors. 2>&1 means “send errors where stdout already goes” — often used before a final > file.",
      es: "Los programas usan el flujo 1 para salida normal y el 2 para errores. 2> archivo guarda solo errores. 2>&1 significa “mandar errores donde ya va stdout” — a menudo antes de un > archivo final."
    },
    why: {
      en: "Clean logs need errors in one place and results in another — mixing them hides failures.",
      es: "Los logs limpios necesitan errores en un sitio y resultados en otro — mezclarlos oculta fallos."
    },
    where: {
      en: "Bash/zsh on Linux, WSL, Termux. PowerShell: *>&1 and separate streams in advanced scripts.",
      es: "Bash/zsh en Linux, WSL, Termux. PowerShell: *>&1 y flujos separados en scripts avanzados."
    },
    platforms: {
      windows: {
        en: "cmd: command 2> errors.txt   PowerShell: redirect error records with 2>",
        es: "cmd: command 2> errors.txt   PowerShell: redirige registros de error con 2>"
      },
      linux: {
        en: "cd missing 2> err.txt",
        es: "cd inexistente 2> err.txt"
      },
      termux: {
        en: "Same stderr numbers as Linux.",
        es: "Mismos números de stderr que Linux."
      }
    },
    breakdown: [
      {
        part: "2>",
        meaning: {
          en: "redirect stderr only",
          es: "redirigir solo stderr"
        }
      },
      {
        part: "2>&1",
        meaning: {
          en: "stderr follows stdout’s destination",
          es: "stderr sigue el destino de stdout"
        }
      },
      {
        part: "1",
        meaning: {
          en: "stdout file descriptor",
          es: "descriptor de archivo stdout"
        }
      }
    ],
    example: "cd nowhere 2> err.txt",
    reference: [
      {
        name: "cd",
        example: "cd nowhere 2> err.txt",
        purpose: {
          en: "Programs use stream 1 for normal output and stream 2 for errors. 2> file saves only errors. 2>&1 means “send errors where stdout already goes” — often used before a final > file.",
          es: "Los programas usan el flujo 1 para salida normal y el 2 para errores. 2> archivo guarda solo errores. 2>&1 significa “mandar errores donde ya va stdout” — a menudo antes de un > archivo final."
        },
        syntax: {
          en: "cd [options] [arguments]",
          es: "cd [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(error message lands in err.txt, screen stays quieter)",
    mistakes: [
      {
        en: "Putting 2>&1 in the wrong order relative to > — order matters in bash.",
        es: "Poner 2>&1 en el orden equivocado respecto a > — el orden importa en bash."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Try cd nowhere and send errors to err.txt with 2>.",
        es: "Prueba cd nowhere y envía errores a err.txt con 2>."
      },
      accept: [
        "cd nowhere 2> err.txt",
        "cd nowhere 2>> err.txt"
      ],
      output: "(stderr captured in err.txt)",
      hint: {
        en: "cd nowhere 2> err.txt",
        es: "cd nowhere 2> err.txt"
      }
    },
    check: {
      question: {
        en: "File descriptor 2 usually means…",
        es: "El descriptor de archivo 2 suele significar…"
      },
      choices: [
        {
          en: "A second hard drive only",
          es: "Solo un segundo disco duro"
        },
        {
          en: "Standard error (diagnostics)",
          es: "Error estándar (diagnóstico)"
        },
        {
          en: "Internet download speed",
          es: "Velocidad de descarga de internet"
        }
      ],
      answer: 1,
      explain: {
        en: "0=stdin, 1=stdout, 2=stderr is the POSIX convention most shells follow.",
        es: "0=stdin, 1=stdout, 2=stderr es la convención POSIX que siguen la mayoría de shells."
      }
    }
  },
  {
    id: "t19-dev-null",
    track: 19,
    icon: "04",
    minutes: 9,
    xp: 48,
    title: {
      en: "Throw away noise safely",
      es: "Tirar ruido con seguridad"
    },
    subtitle: {
      en: "/dev/null discards output",
      es: "/dev/null descarta salida"
    },
    what: {
      en: "/dev/null is a special “bit bucket” on Unix-like systems: anything written there disappears. Scripts use it to silence chatter you do not need while keeping real errors elsewhere.",
      es: "/dev/null es un “cubo de bits” especial en sistemas tipo Unix: lo que se escribe ahí desaparece. Los scripts lo usan para silenciar ruido que no necesitas mientras guardan errores reales en otro sitio."
    },
    why: {
      en: "Operators silence verbose tools but still watch exit codes and separate error logs.",
      es: "Los operadores silencian herramientas verbosas pero siguen mirando códigos de salida y logs de error aparte."
    },
    where: {
      en: "Linux, macOS, WSL, Termux. Windows has NUL device; PowerShell can use $null.",
      es: "Linux, macOS, WSL, Termux. Windows tiene el dispositivo NUL; PowerShell puede usar $null."
    },
    platforms: {
      windows: {
        en: "command > NUL   or redirect to $null in PowerShell",
        es: "command > NUL   o redirigir a $null en PowerShell"
      },
      linux: {
        en: "find . -name \"*.tmp\" 2>/dev/null",
        es: "find . -name \"*.tmp\" 2>/dev/null"
      },
      termux: {
        en: "Same /dev/null pattern.",
        es: "Mismo patrón /dev/null."
      }
    },
    breakdown: [
      {
        part: "/dev/null",
        meaning: {
          en: "discard sink",
          es: "sumidero que descarta"
        }
      },
      {
        part: "2>/dev/null",
        meaning: {
          en: "hide stderr noise",
          es: "ocultar ruido de stderr"
        }
      }
    ],
    example: "echo quiet > /dev/null",
    reference: [
      {
        name: "echo",
        example: "echo quiet > /dev/null",
        purpose: {
          en: "/dev/null is a special “bit bucket” on Unix-like systems: anything written there disappears. Scripts use it to silence chatter you do not need while keeping real errors elsewhere.",
          es: "/dev/null es un “cubo de bits” especial en sistemas tipo Unix: lo que se escribe ahí desaparece. Los scripts lo usan para silenciar ruido que no necesitas mientras guardan errores reales en otro sitio."
        },
        syntax: {
          en: "echo [options] [arguments]",
          es: "echo [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(nothing printed — output discarded)",
    mistakes: [
      {
        en: "Redirecting errors to /dev/null and assuming success — always check exit codes.",
        es: "Redirigir errores a /dev/null y asumir éxito — revisa siempre los códigos de salida."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Send echo test output to /dev/null so the screen stays empty.",
        es: "Envía la salida de echo test a /dev/null para que la pantalla quede vacía."
      },
      accept: [
        "echo test > /dev/null",
        "echo \"test\" > /dev/null"
      ],
      output: "(no stdout shown)",
      hint: {
        en: "echo test > /dev/null",
        es: "echo test > /dev/null"
      }
    },
    check: {
      question: {
        en: "Why send stdout to /dev/null?",
        es: "¿Por qué mandar stdout a /dev/null?"
      },
      choices: [
        {
          en: "To make files larger forever",
          es: "Para hacer archivos más grandes para siempre"
        },
        {
          en: "To discard output you do not need on screen",
          es: "Descartar salida que no necesitas en pantalla"
        },
        {
          en: "Because null means encrypt",
          es: "Porque null significa cifrar"
        }
      ],
      answer: 1,
      explain: {
        en: "/dev/null accepts writes and throws them away — handy for noisy success messages.",
        es: "/dev/null acepta escrituras y las tira — útil para mensajes de éxito ruidosos."
      }
    }
  },
  {
    id: "t19-pipe-chains",
    track: 19,
    icon: "05",
    minutes: 11,
    xp: 55,
    title: {
      en: "Chain filters with pipes",
      es: "Encadenar filtros con pipes"
    },
    subtitle: {
      en: "cmd | cmd | cmd",
      es: "cmd | cmd | cmd"
    },
    what: {
      en: "Each | passes the left command’s stdout into the right command’s stdin. Long chains are how you sort, filter, count, and slice without temporary files.",
      es: "Cada | pasa el stdout del comando izquierdo al stdin del derecho. Las cadenas largas son cómo ordenas, filtras, cuentas y cortas sin archivos temporales."
    },
    why: {
      en: "Log triage is classic: tail → grep → wc -l. Pipes are the glue.",
      es: "El triaje de logs es clásico: tail → grep → wc -l. Los pipes son el pegamento."
    },
    where: {
      en: "Bash, zsh, fish, PowerShell pipelines (objects vs text — know your shell).",
      es: "Bash, zsh, fish, pipelines de PowerShell (objetos vs texto — conoce tu shell)."
    },
    platforms: {
      windows: {
        en: "Get-ChildItem | Sort-Object Name",
        es: "Get-ChildItem | Sort-Object Name"
      },
      linux: {
        en: "ls | sort | head -n 5",
        es: "ls | sort | head -n 5"
      },
      termux: {
        en: "Same pipe chains as Linux.",
        es: "Mismas cadenas de pipes que Linux."
      }
    },
    breakdown: [
      {
        part: "|",
        meaning: {
          en: "connect stdout → stdin",
          es: "conectar stdout → stdin"
        }
      },
      {
        part: "stage order",
        meaning: {
          en: "left runs first, right consumes",
          es: "izquierda corre primero, derecha consume"
        }
      }
    ],
    example: "echo \"b\na\nc\" | sort | head -n 2",
    expectedOutput: "a\nb\n",
    mistakes: [
      {
        en: "Typos: letter l or capital I instead of pipe |.",
        es: "Errores: letra l o i mayúscula en vez del pipe |."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Pipe two lines (b then a) through sort so they appear alphabetically.",
        es: "Pasa dos líneas (b luego a) por sort con un pipe para verlas en orden alfabético."
      },
      accept: [
        "echo \"b\na\" | sort",
        "echo 'b\na' | sort",
        "printf \"b\na\n\" | sort"
      ],
      output: "a\nb\n",
      hint: {
        en: "echo \"b\\na\" | sort",
        es: "echo \"b\\na\" | sort"
      }
    },
    check: {
      question: {
        en: "In a pipe chain, data flows…",
        es: "En una cadena de pipes, los datos fluyen…"
      },
      choices: [
        {
          en: "Only from the last command to the first",
          es: "Solo del último comando al primero"
        },
        {
          en: "Left to right through each command",
          es: "De izquierda a derecha por cada comando"
        },
        {
          en: "Randomly between unrelated folders",
          es: "Al azar entre carpetas sin relación"
        }
      ],
      answer: 1,
      explain: {
        en: "Each stage reads what the previous stage printed — order matters for the final result.",
        es: "Cada etapa lee lo que imprimió la anterior — el orden importa para el resultado final."
      }
    }
  },
  {
    id: "t19-tee",
    track: 19,
    icon: "06",
    minutes: 10,
    xp: 52,
    title: {
      en: "See output and save a copy",
      es: "Ver salida y guardar copia"
    },
    subtitle: {
      en: "tee splits stdout",
      es: "tee divide stdout"
    },
    what: {
      en: "tee reads stdin and writes two places: your screen and a file. Build logs you can watch live while keeping a record for later.",
      es: "tee lee stdin y escribe en dos sitios: tu pantalla y un archivo. Arma logs que ves en vivo mientras guardas registro para después."
    },
    why: {
      en: "Long installs and deploy scripts need both visibility and an audit trail.",
      es: "Instalaciones largas y scripts de deploy necesitan visibilidad y rastro de auditoría."
    },
    where: {
      en: "Linux/Termux/WSL: tee, tee -a. PowerShell: Tee-Object.",
      es: "Linux/Termux/WSL: tee, tee -a. PowerShell: Tee-Object."
    },
    platforms: {
      windows: {
        en: "Get-Date | Tee-Object -FilePath log.txt",
        es: "Get-Date | Tee-Object -FilePath log.txt"
      },
      linux: {
        en: "echo step | tee build.log",
        es: "echo step | tee build.log"
      },
      termux: {
        en: "Same tee as Linux.",
        es: "Mismo tee que en Linux."
      }
    },
    breakdown: [
      {
        part: "tee",
        meaning: {
          en: "copy stream to file + stdout",
          es: "copiar flujo a archivo + stdout"
        }
      },
      {
        part: "-a",
        meaning: {
          en: "append instead of overwrite",
          es: "añadir en vez de sobrescribir"
        }
      }
    ],
    example: "echo build | tee build.log",
    reference: [
      {
        name: "tee",
        example: "echo build | tee build.log",
        purpose: {
          en: "tee reads stdin and writes two places: your screen and a file. Build logs you can watch live while keeping a record for later.",
          es: "tee lee stdin y escribe en dos sitios: tu pantalla y un archivo. Armas logs que ves en vivo mientras guardas registro para después."
        },
        syntax: {
          en: "tee [-a] [file]",
          es: "tee [-a] [archivo]"
        },
        flags: {
          en: "-a appends to the file instead of overwriting.",
          es: "-a añade al archivo en vez de sobrescribir."
        }
      }
    ],
    expectedOutput: "build\n(screen and build.log both get the line)",
    mistakes: [
      {
        en: "Forgetting -a and wiping a log you meant to extend.",
        es: "Olvidar -a y borrar un log que querías ampliar."
      }
    ],
    practice: {
      prompt: {
        en: "Type the lab form: echo build | tee build.log",
        es: "Escribe la forma del lab: echo build | tee build.log"
      },
      accept: [
        "echo build | tee build.log",
        "echo build | tee -a build.log"
      ],
      output: "build",
      hint: {
        en: "echo build | tee build.log",
        es: "echo build | tee build.log"
      }
    },
    check: {
      question: {
        en: "tee is useful when you want…",
        es: "tee sirve cuando quieres…"
      },
      choices: [
        {
          en: "Only to delete both streams",
          es: "Solo borrar ambos flujos"
        },
        {
          en: "Output on screen and in a file at once",
          es: "Salida en pantalla y en archivo a la vez"
        },
        {
          en: "To rename every user on the system",
          es: "Renombrar a cada usuario del sistema"
        }
      ],
      answer: 1,
      explain: {
        en: "tee is a T-junction for text — operators use it during long-running jobs.",
        es: "tee es una T para texto — los operadores lo usan en trabajos largos."
      }
    }
  },
  {
    id: "t19-logic-xargs",
    track: 19,
    icon: "07",
    minutes: 12,
    xp: 60,
    title: {
      en: "Conditional chains and xargs",
      es: "Cadenas condicionales y xargs"
    },
    subtitle: {
      en: "&&  ||  ;  and xargs basics",
      es: "&&  ||  ;  y bases de xargs"
    },
    what: {
      en: "&& runs the next command only if the previous succeeded (exit 0). || runs the next only if the previous failed. ; always runs the next command. xargs builds argument lists from stdin — common after find.",
      es: "&& ejecuta el siguiente solo si el anterior tuvo éxito (salida 0). || solo si el anterior falló. ; siempre ejecuta el siguiente. xargs arma listas de argumentos desde stdin — común después de find."
    },
    why: {
      en: "Deploy scripts combine guards (&&) with fallbacks (||). Batch file ops use find … | xargs rm.",
      es: "Los scripts de deploy combinan guardas (&&) con respaldos (||). Operaciones por lote usan find … | xargs rm."
    },
    where: {
      en: "Bash chains on Linux/Termux/WSL. PowerShell uses ; and separate if/try patterns more often.",
      es: "Cadenas bash en Linux/Termux/WSL. PowerShell usa ; y patrones if/try con más frecuencia."
    },
    platforms: {
      windows: {
        en: "cmd: mkdir foo && cd foo   PowerShell: if ($?) { ... }",
        es: "cmd: mkdir foo && cd foo   PowerShell: if ($?) { ... }"
      },
      linux: {
        en: "test -f notes.txt && cat notes.txt",
        es: "test -f notes.txt && cat notes.txt"
      },
      termux: {
        en: "Same && || ; as Linux.",
        es: "Mismo && || ; que en Linux."
      }
    },
    breakdown: [
      {
        part: "&&",
        meaning: {
          en: "continue only on success",
          es: "continuar solo si hay éxito"
        }
      },
      {
        part: "||",
        meaning: {
          en: "run if previous failed",
          es: "correr si el anterior falló"
        }
      },
      {
        part: "xargs",
        meaning: {
          en: "turn lines into command args",
          es: "convertir líneas en argumentos"
        }
      }
    ],
    example: "false || echo recovered",
    reference: [
      {
        name: "false",
        example: "false || echo recovered",
        purpose: {
          en: "&& runs the next command only if the previous succeeded (exit 0). || runs the next only if the previous failed. ; always runs the next command. xargs builds argument lists from stdin — common after find.",
          es: "&& ejecuta el siguiente solo si el anterior tuvo éxito (salida 0). || solo si el anterior falló. ; siempre ejecuta el siguiente. xargs arma listas de argumentos desde stdin — común después de find."
        },
        syntax: {
          en: "false [options] [arguments]",
          es: "false [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "recovered\n",
    mistakes: [
      {
        en: "Using && between commands you do not understand — failures stop the chain silently.",
        es: "Usar && entre comandos que no entiendes — los fallos detienen la cadena en silencio."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Run false || echo recovered so the fallback prints recovered.",
        es: "Ejecuta false || echo recovered para que el respaldo imprima recovered."
      },
      accept: [
        "false || echo recovered",
        "false||echo recovered"
      ],
      output: "recovered\n",
      hint: {
        en: "false || echo recovered",
        es: "false || echo recovered"
      }
    },
    check: {
      question: {
        en: "When does cmd1 && cmd2 run cmd2?",
        es: "¿Cuándo cmd1 && cmd2 ejecuta cmd2?"
      },
      choices: [
        {
          en: "Only when cmd1 exits with failure",
          es: "Solo cuando cmd1 falla"
        },
        {
          en: "Only when cmd1 exits successfully",
          es: "Solo cuando cmd1 termina con éxito"
        },
        {
          en: "Never — && is only decorative",
          es: "Nunca — && es solo decorativo"
        }
      ],
      answer: 1,
      explain: {
        en: "&& is short-circuit AND: failure skips the rest so scripts fail fast.",
        es: "&& es AND de cortocircuito: un fallo salta el resto para que el script falle rápido."
      }
    }
  }
];
