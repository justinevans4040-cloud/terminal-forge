/** Track 21 — Environment and Shell Config (Tier 1 content audit) */
export const TRACK21 = [
  {
    id: "t21-env",
    track: 21,
    icon: "01",
    minutes: 10,
    xp: 50,
    title: {
      en: "Environment variables",
      es: "Variables de entorno"
    },
    subtitle: {
      en: "env · export · echo $VAR",
      es: "env · export · echo $VAR"
    },
    what: {
      en: "Environment variables are named values every child process inherits — USER, HOME, PATH, and custom flags. env lists them; export NAME=value sets one for this shell and its children.",
      es: "Las variables de entorno son valores con nombre que hereda cada proceso hijo — USER, HOME, PATH y flags personalizados. env las lista; export NOMBRE=valor fija una para este shell y sus hijos."
    },
    why: {
      en: "Tools find configs, API keys (carefully), and language settings through the environment.",
      es: "Las herramientas encuentran configs, claves API (con cuidado) y ajustes de idioma vía el entorno."
    },
    where: {
      en: "Bash/zsh: export. PowerShell: $env:NAME = \"value\".",
      es: "Bash/zsh: export. PowerShell: $env:NAME = \"value\"."
    },
    platforms: {
      windows: {
        en: "Get-ChildItem Env:   or   $env:USERPROFILE",
        es: "Get-ChildItem Env:   o   $env:USERPROFILE"
      },
      linux: {
        en: "env | head",
        es: "env | head"
      },
      termux: {
        en: "Same env/export pattern.",
        es: "Mismo patrón env/export."
      }
    },
    breakdown: [
      {
        part: "env",
        meaning: {
          en: "print environment",
          es: "imprimir entorno"
        }
      },
      {
        part: "export FOO=bar",
        meaning: {
          en: "define and export a variable",
          es: "definir y exportar una variable"
        }
      },
      {
        part: "echo $FOO",
        meaning: {
          en: "expand variable when reading",
          es: "expandir variable al leer"
        }
      }
    ],
    example: "export DEPLOY=stage",
    reference: [
      {
        name: "export",
        example: "export DEPLOY=stage",
        purpose: {
          en: "Environment variables are named values every child process inherits — USER, HOME, PATH, and custom flags. env lists them; export NAME=value sets one for this shell and its children.",
          es: "Las variables de entorno son valores con nombre que hereda cada proceso hijo — USER, HOME, PATH y flags personalizados. env las lista; export NOMBRE=valor fija una para este shell y sus hijos."
        },
        syntax: {
          en: "export [options] [arguments]",
          es: "export [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(variable set — echo $DEPLOY prints stage)",
    mistakes: [
      {
        en: "Putting secrets in export lines that end up in shell history — use safer patterns for production.",
        es: "Poner secretos en líneas export que quedan en el historial — usa patrones más seguros en producción."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Set exported variable DEPLOY=stage then echo $DEPLOY (two commands or one line with ;).",
        es: "Define DEPLOY=stage exportado y luego echo $DEPLOY (dos comandos o una línea con ;)."
      },
      accept: [
        "export DEPLOY=stage; echo $DEPLOY",
        "export DEPLOY=stage && echo $DEPLOY"
      ],
      output: "stage",
      hint: {
        en: "export DEPLOY=stage; echo $DEPLOY",
        es: "export DEPLOY=stage; echo $DEPLOY"
      }
    },
    check: {
      question: {
        en: "export is needed when you want…",
        es: "export hace falta cuando quieres…"
      },
      choices: [
        {
          en: "The variable only inside your head",
          es: "La variable solo en tu cabeza"
        },
        {
          en: "Child processes to see the variable",
          es: "Que los procesos hijos vean la variable"
        },
        {
          en: "To uninstall the shell",
          es: "Desinstalar el shell"
        }
      ],
      answer: 1,
      explain: {
        en: "Without export, many shells keep a variable local to the current shell only.",
        es: "Sin export, muchos shells guardan la variable solo en el shell actual."
      }
    }
  },
  {
    id: "t21-path",
    track: 21,
    icon: "02",
    minutes: 11,
    xp: 55,
    title: {
      en: "PATH tells where commands live",
      es: "PATH indica dónde viven los comandos"
    },
    subtitle: {
      en: "colon-separated folders",
      es: "carpetas separadas por dos puntos"
    },
    what: {
      en: "PATH is a list of directories the shell searches when you type a command name. echo $PATH shows it; prepending a folder lets you run custom tools without full paths.",
      es: "PATH es una lista de directorios que el shell busca cuando escribes un nombre de comando. echo $PATH lo muestra; anteponer una carpeta permite ejecutar herramientas propias sin rutas completas."
    },
    why: {
      en: "“Command not found” often means not in PATH — not that the program is missing.",
      es: "“Command not found” a menudo significa que no está en PATH — no que falte el programa."
    },
    where: {
      en: "Unix PATH uses :. Windows PATH uses ; — same idea, different separator.",
      es: "PATH Unix usa :. PATH en Windows usa ; — misma idea, distinto separador."
    },
    platforms: {
      windows: {
        en: "$env:PATH -split \";\"",
        es: "$env:PATH -split \";\""
      },
      linux: {
        en: "echo $PATH",
        es: "echo $PATH"
      },
      termux: {
        en: "echo $PATH",
        es: "echo $PATH"
      }
    },
    breakdown: [
      {
        part: "PATH",
        meaning: {
          en: "search list for executables",
          es: "lista de búsqueda de ejecutables"
        }
      },
      {
        part: "/usr/bin",
        meaning: {
          en: "typical system tools folder",
          es: "carpeta típica de herramientas del sistema"
        }
      }
    ],
    example: "echo $PATH",
    reference: [
      {
        name: "echo",
        example: "echo $PATH",
        purpose: {
          en: "PATH is a list of directories the shell searches when you type a command name. echo $PATH shows it; prepending a folder lets you run custom tools without full paths.",
          es: "PATH es una lista de directorios que el shell busca cuando escribes un nombre de comando. echo $PATH lo muestra; anteponer una carpeta permite ejecutar herramientas propias sin rutas completas."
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
    expectedOutput: "/usr/local/bin:/usr/bin:/bin",
    mistakes: [
      {
        en: "Blindly pasting a huge PATH from the internet — can hijack which binary runs.",
        es: "Pegar a ciegas un PATH enorme de internet — puede secuestrar qué binario corre."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Print the PATH variable with echo $PATH.",
        es: "Imprime la variable PATH con echo $PATH."
      },
      accept: [
        "echo $PATH",
        "echo \"$PATH\""
      ],
      output: "/usr/local/bin:/usr/bin:/bin",
      hint: {
        en: "echo $PATH",
        es: "echo $PATH"
      }
    },
    check: {
      question: {
        en: "When you type ls, the shell…",
        es: "Cuando escribes ls, el shell…"
      },
      choices: [
        {
          en: "Always downloads ls from the cloud",
          es: "Siempre descarga ls de la nube"
        },
        {
          en: "Searches directories listed in PATH for an executable named ls",
          es: "Busca en PATH un ejecutable llamado ls"
        },
        {
          en: "Only looks in /tmp",
          es: "Solo mira en /tmp"
        }
      ],
      answer: 1,
      explain: {
        en: "PATH is the ordered search path for bare command names.",
        es: "PATH es la ruta de búsqueda ordenada para nombres de comando sin ruta."
      }
    }
  },
  {
    id: "t21-which",
    track: 21,
    icon: "03",
    minutes: 9,
    xp: 48,
    title: {
      en: "which command will run?",
      es: "¿Qué comando se ejecutará?"
    },
    subtitle: {
      en: "which · command -v",
      es: "which · command -v"
    },
    what: {
      en: "which and command -v show which executable file would run for a name — useful when you have multiple versions (python3, node, cargo).",
      es: "which y command -v muestran qué archivo ejecutable correría para un nombre — útil cuando hay varias versiones (python3, node, cargo)."
    },
    why: {
      en: "Wrong binary on PATH causes “it works on my machine” — verify before scripting.",
      es: "El binario equivocado en PATH causa “en mi máquina funciona” — verifica antes de scriptear."
    },
    where: {
      en: "Linux/Termux: which, type, command -v. PowerShell: Get-Command.",
      es: "Linux/Termux: which, type, command -v. PowerShell: Get-Command."
    },
    platforms: {
      windows: {
        en: "Get-Command python",
        es: "Get-Command python"
      },
      linux: {
        en: "which grep",
        es: "which grep"
      },
      termux: {
        en: "command -v pkg",
        es: "command -v pkg"
      }
    },
    breakdown: [
      {
        part: "which",
        meaning: {
          en: "print path to executable",
          es: "imprimir ruta al ejecutable"
        }
      },
      {
        part: "command -v",
        meaning: {
          en: "POSIX-friendly resolver",
          es: "resolvedor compatible POSIX"
        }
      }
    ],
    example: "which grep",
    reference: [
      {
        name: "which",
        example: "which grep",
        purpose: {
          en: "which and command -v show which executable file would run for a name — useful when you have multiple versions (python3, node, cargo).",
          es: "which y command -v muestran qué archivo ejecutable correría para un nombre — útil cuando hay varias versiones (python3, node, cargo)."
        },
        syntax: {
          en: "which [options] [arguments]",
          es: "which [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "/usr/bin/grep",
    mistakes: [
      {
        en: "which can lie in aliased shells — command -v is often safer in scripts.",
        es: "which puede engañar con alias — command -v suele ser más seguro en scripts."
      }
    ],
    practice: {
      prompt: {
        en: "Type which grep (lab accepts this resolver form).",
        es: "Escribe which grep (el lab acepta esta forma de resolvedor)."
      },
      accept: [
        "which grep",
        "command -v grep",
        "type grep"
      ],
      output: "/usr/bin/grep",
      hint: {
        en: "which grep",
        es: "which grep"
      }
    },
    check: {
      question: {
        en: "Get-Command on Windows is closest to…",
        es: "Get-Command en Windows se parece más a…"
      },
      choices: [
        {
          en: "rm -rf on Unix",
          es: "rm -rf en Unix"
        },
        {
          en: "which / command -v on Unix",
          es: "which / command -v en Unix"
        },
        {
          en: "Only formatting USB drives",
          es: "Solo formatear memorias USB"
        }
      ],
      answer: 1,
      explain: {
        en: "All answer “what executable or alias resolves to this name?”",
        es: "Todos responden “¿a qué ejecutable o alias resuelve este nombre?”"
      }
    }
  },
  {
    id: "t21-profile",
    track: 21,
    icon: "04",
    minutes: 11,
    xp: 55,
    title: {
      en: "Login profiles",
      es: "Perfiles de inicio de sesión"
    },
    subtitle: {
      en: ".bashrc · .profile · .bash_profile",
      es: ".bashrc · .profile · .bash_profile"
    },
    what: {
      en: "Shell startup files run when you open a session: ~/.bashrc for interactive bash, ~/.profile or ~/.bash_profile for login shells. Put PATH tweaks and aliases here — not scattered in random scripts.",
      es: "Los archivos de inicio del shell corren al abrir sesión: ~/.bashrc para bash interactivo, ~/.profile o ~/.bash_profile para login. Pon ajustes de PATH y alias ahí — no dispersos en scripts al azar."
    },
    why: {
      en: "Consistent prompts and PATH across tabs start with one edited profile file.",
      es: "Prompts y PATH coherentes entre pestañas empiezan con un archivo de perfil editado."
    },
    where: {
      en: "Linux/WSL/Termux home directory dotfiles. Windows: PowerShell profile (next lesson).",
      es: "Dotfiles en el home de Linux/WSL/Termux. Windows: perfil de PowerShell (siguiente lección)."
    },
    platforms: {
      windows: {
        en: "Edit $PROFILE in PowerShell after you learn its path.",
        es: "Edita $PROFILE en PowerShell después de conocer su ruta."
      },
      linux: {
        en: "nano ~/.bashrc",
        es: "nano ~/.bashrc"
      },
      termux: {
        en: "Same ~/.bashrc idea on phone.",
        es: "Misma idea ~/.bashrc en el teléfono."
      }
    },
    breakdown: [
      {
        part: "~/.bashrc",
        meaning: {
          en: "runs for interactive non-login bash",
          es: "corre para bash interactivo no login"
        }
      },
      {
        part: "~/.profile",
        meaning: {
          en: "login environment setup",
          es: "configuración de entorno login"
        }
      }
    ],
    example: "nano ~/.bashrc",
    reference: [
      {
        name: "nano",
        example: "nano ~/.bashrc",
        purpose: {
          en: "Shell startup files run when you open a session: ~/.bashrc for interactive bash, ~/.profile or ~/.bash_profile for login shells. Put PATH tweaks and aliases here — not scattered in random scripts.",
          es: "Los archivos de inicio del shell corren al abrir sesión: ~/.bashrc para bash interactivo, ~/.profile o ~/.bash_profile para login. Pon ajustes de PATH y alias ahí — no dispersos en scripts al azar."
        },
        syntax: {
          en: "nano [options] [arguments]",
          es: "nano [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(editor opens your personal bash settings)",
    mistakes: [
      {
        en: "Editing profiles as root when you meant your user — changes the wrong account.",
        es: "Editar perfiles como root cuando querías tu usuario — cambia la cuenta equivocada."
      }
    ],
    practice: {
      prompt: {
        en: "Type nano ~/.bashrc to open your bash settings (lab accepts the path form).",
        es: "Escribe nano ~/.bashrc para abrir tu configuración bash (el lab acepta la forma con ruta)."
      },
      accept: [
        "nano ~/.bashrc",
        "nano /home/justi/.bashrc",
        "vim ~/.bashrc"
      ],
      output: "(simulated) editing ~/.bashrc",
      hint: {
        en: "nano ~/.bashrc",
        es: "nano ~/.bashrc"
      }
    },
    check: {
      question: {
        en: "Dotfiles like ~/.bashrc live…",
        es: "Dotfiles como ~/.bashrc viven…"
      },
      choices: [
        {
          en: "Only on read-only CDs",
          es: "Solo en CDs de solo lectura"
        },
        {
          en: "In your home directory, often hidden",
          es: "En tu directorio home, a menudo ocultos"
        },
        {
          en: "Inside every binary you compile",
          es: "Dentro de cada binario que compilas"
        }
      ],
      answer: 1,
      explain: {
        en: "Leading . hides names from casual ls unless you use -a.",
        es: "El punto inicial oculta nombres en ls casual salvo que uses -a."
      }
    }
  },
  {
    id: "t21-aliases",
    track: 21,
    icon: "05",
    minutes: 10,
    xp: 52,
    title: {
      en: "Aliases shorten habits",
      es: "Los alias acortan hábitos"
    },
    subtitle: {
      en: "alias name=\"command\"",
      es: "alias nombre=\"comando\""
    },
    what: {
      en: "alias ll=\"ls -la\" defines a shorthand the shell expands before running. Good for muscle memory; bad when they hide real flags you need in scripts.",
      es: "alias ll=\"ls -la\" define un atajo que el shell expande antes de ejecutar. Bueno para memoria muscular; malo cuando esconden las opciones reales que necesitas en scripts."
    },
    why: {
      en: "Operators save keystrokes; scripts should use real commands, not aliases.",
      es: "Los operadores ahorran teclas; los scripts deben usar comandos reales, no alias."
    },
    where: {
      en: "bash/zsh alias built-in; definitions belong in ~/.bashrc. PowerShell: Set-Alias / functions.",
      es: "alias integrado en bash/zsh; las definiciones van en ~/.bashrc. PowerShell: Set-Alias / funciones."
    },
    platforms: {
      windows: {
        en: "Set-Alias ll Get-ChildItem",
        es: "Set-Alias ll Get-ChildItem"
      },
      linux: {
        en: "alias gs=\"git status\"",
        es: "alias gs=\"git status\""
      },
      termux: {
        en: "Same alias syntax.",
        es: "Misma sintaxis de alias."
      }
    },
    breakdown: [
      {
        part: "alias",
        meaning: {
          en: "define a shell shortcut",
          es: "definir atajo del shell"
        }
      },
      {
        part: "unalias",
        meaning: {
          en: "remove a shortcut",
          es: "quitar un atajo"
        }
      }
    ],
    example: "alias gs=\"git status\"",
    expectedOutput: "(typing gs later runs git status)",
    mistakes: [
      {
        en: "Shipping aliases in team scripts — teammates may not have them.",
        es: "Meter alias en scripts de equipo — los compañeros puede que no los tengan."
      }
    ],
    practice: {
      prompt: {
        en: "Define alias gs=\"git status\" (lab accepts this exact alias line).",
        es: "Define alias gs=\"git status\" (el lab acepta esta línea exacta)."
      },
      accept: [
        "alias gs=\"git status\"",
        "alias gs='git status'",
        "alias gs=git\\ status"
      ],
      output: "(alias gs defined)",
      hint: {
        en: "alias gs=\"git status\"",
        es: "alias gs=\"git status\""
      }
    },
    check: {
      question: {
        en: "Scripts should usually avoid aliases because…",
        es: "Los scripts suelen evitar alias porque…"
      },
      choices: [
        {
          en: "Aliases double your RAM forever",
          es: "Los alias duplican la RAM para siempre"
        },
        {
          en: "Non-interactive shells may not define them",
          es: "Los shells no interactivos puede que no los definan"
        },
        {
          en: "Aliases only work on printers",
          es: "Los alias solo funcionan en impresoras"
        }
      ],
      answer: 1,
      explain: {
        en: "Aliases are a convenience for interactive sessions — scripts prefer full command names.",
        es: "Los alias son comodidad en sesiones interactivas — los scripts prefieren nombres completos."
      }
    }
  },
  {
    id: "t21-ps1",
    track: 21,
    icon: "06",
    minutes: 10,
    xp: 50,
    title: {
      en: "Customize PS1 prompt",
      es: "Personalizar el prompt PS1"
    },
    subtitle: {
      en: "show user · path · style",
      es: "mostrar usuario · ruta · estilo"
    },
    what: {
      en: "PS1 is the primary prompt string in bash. export PS1=\"\\u@\\h:\\w$ \" controls how the waiting line looks — user, host, working directory.",
      es: "PS1 es la cadena principal del prompt en bash. export PS1=\"\\u@\\h:\\w$ \" controla cómo se ve la línea de espera — usuario, host, directorio de trabajo."
    },
    why: {
      en: "Glanceable prompts prevent running prod commands in the wrong folder.",
      es: "Prompts legibles evitan ejecutar comandos de prod en la carpeta equivocada."
    },
    where: {
      en: "bash PS1 in ~/.bashrc. zsh uses PS1 similarly; PowerShell has prompt function.",
      es: "PS1 de bash en ~/.bashrc. zsh usa PS1 parecido; PowerShell tiene función prompt."
    },
    platforms: {
      windows: {
        en: "function prompt { \"PS $($PWD.Name)> \" }",
        es: "function prompt { \"PS $($PWD.Name)> \" }"
      },
      linux: {
        en: "export PS1=\"\\u@\\h:\\w$ \"",
        es: "export PS1=\"\\u@\\h:\\w$ \""
      },
      termux: {
        en: "Short prompts help on small screens.",
        es: "Prompts cortos ayudan en pantallas pequeñas."
      }
    },
    breakdown: [
      {
        part: "\\u",
        meaning: {
          en: "username",
          es: "nombre de usuario"
        }
      },
      {
        part: "\\w",
        meaning: {
          en: "current directory",
          es: "directorio actual"
        }
      },
      {
        part: "PS1",
        meaning: {
          en: "primary prompt variable",
          es: "variable de prompt principal"
        }
      }
    ],
    example: "export PS1=\"\\u@\\h:\\w$ \"",
    expectedOutput: "justi@host:/home/justi/projects$",
    mistakes: [
      {
        en: "Broken escape sequences — test PS1 in a spare tab before long sessions.",
        es: "Secuencias de escape rotas — prueba PS1 en una pestaña de prueba antes de sesiones largas."
      }
    ],
    practice: {
      prompt: {
        en: "Type export PS1=\"\\u@\\h:\\w$ \" to set a classic bash prompt.",
        es: "Escribe export PS1=\"\\u@\\h:\\w$ \" para un prompt bash clásico."
      },
      accept: [
        "export PS1=\"\\u@\\h:\\w$ \"",
        "export PS1='\\u@\\h:\\w$ '"
      ],
      output: "(prompt style updated)",
      hint: {
        en: "export PS1=\"\\u@\\h:\\w$ \"",
        es: "export PS1=\"\\u@\\h:\\w$ \""
      }
    },
    check: {
      question: {
        en: "In bash PS1, \\w usually expands to…",
        es: "En PS1 de bash, \\w suele expandirse a…"
      },
      choices: [
        {
          en: "The weather forecast",
          es: "El pronóstico del tiempo"
        },
        {
          en: "The current working directory",
          es: "El directorio de trabajo actual"
        },
        {
          en: "Week number only on Mars",
          es: "Solo el número de semana en Marte"
        }
      ],
      answer: 1,
      explain: {
        en: "\\u user, \\h host short name, \\w cwd — common prompt building blocks.",
        es: "\\u usuario, \\h nombre corto del host, \\w cwd — bloques típicos del prompt."
      }
    }
  },
  {
    id: "t21-pwsh-profile",
    track: 21,
    icon: "07",
    minutes: 11,
    xp: 55,
    title: {
      en: "PowerShell $PROFILE",
      es: "Perfil $PROFILE de PowerShell"
    },
    subtitle: {
      en: "start every session your way",
      es: "empieza cada sesión a tu manera"
    },
    what: {
      en: "$PROFILE points to your PowerShell startup script (path varies by edition). Store functions, prompts, and safe defaults there — same role as ~/.bashrc on Linux.",
      es: "$PROFILE apunta a tu script de inicio de PowerShell (la ruta varía por edición). Guarda funciones, prompts y valores seguros ahí — mismo rol que ~/.bashrc en Linux."
    },
    why: {
      en: "Windows-heavy learners need parity: profile discipline is not “a Linux thing only.”",
      es: "Quienes viven en Windows necesitan paridad: el perfil no es “solo cosa de Linux”."
    },
    where: {
      en: "Windows PowerShell and PowerShell 7+. Open with notepad $PROFILE or code $PROFILE.",
      es: "Windows PowerShell y PowerShell 7+. Abre con notepad $PROFILE o code $PROFILE."
    },
    platforms: {
      windows: {
        en: "Test-Path $PROFILE   then   notepad $PROFILE",
        es: "Test-Path $PROFILE   y luego   notepad $PROFILE"
      },
      linux: {
        en: "pwsh on Linux also uses $PROFILE for pwsh sessions.",
        es: "pwsh en Linux también usa $PROFILE en sesiones pwsh."
      },
      termux: {
        en: "If you install pwsh, profile rules apply the same.",
        es: "Si instalas pwsh, las reglas de perfil son las mismas."
      }
    },
    breakdown: [
      {
        part: "$PROFILE",
        meaning: {
          en: "path to your profile script",
          es: "ruta a tu script de perfil"
        }
      },
      {
        part: "Test-Path",
        meaning: {
          en: "check if file exists before editing",
          es: "comprobar si existe antes de editar"
        }
      }
    ],
    example: "echo $PROFILE",
    reference: [
      {
        name: "export",
        example: "export PS1=\"\\u@\\h:\\w$ \"",
        purpose: {
          en: "PS1 is the primary prompt string in bash. export PS1=\"\\u@\\h:\\w$ \" controls how the waiting line looks — user, host, working directory.",
          es: "PS1 es la cadena principal del prompt en bash. export PS1=\"\\u@\\h:\\w$ \" controla cómo se ve la línea de espera — usuario, host, directorio de trabajo."
        },
        syntax: {
          en: "export [options] [arguments]",
          es: "export [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    reference: [
      {
        name: "alias",
        example: "alias gs=\"git status\"",
        purpose: {
          en: "alias ll=\"ls -la\" defines a shorthand the shell expands before running. Good for muscle memory; bad when they hide real flags you need in scripts.",
          es: "alias ll=\"ls -la\" define un atajo que el shell expande antes de ejecutar. Bueno para memoria muscular; malo cuando esconden las opciones reales que necesitas en scripts."
        },
        syntax: {
          en: "alias [options] [arguments]",
          es: "alias [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "C:\\Users\\justi\\Documents\\PowerShell\\Microsoft.PowerShell_profile.ps1",
    mistakes: [
      {
        en: "Running downloaded profile snippets without reading — same risk as pasting bash.",
        es: "Ejecutar fragmentos de perfil descargados sin leer — mismo riesgo que pegar bash."
      }
    ],
    practice: {
      prompt: {
        en: "Print the profile path with echo $PROFILE (PowerShell form accepted in lab).",
        es: "Imprime la ruta del perfil con echo $PROFILE (el lab acepta la forma PowerShell)."
      },
      accept: [
        "echo $PROFILE",
        "Write-Output $PROFILE",
        "$PROFILE",
        "Test-Path $PROFILE"
      ],
      output: "C:\\Users\\justi\\Documents\\PowerShell\\Microsoft.PowerShell_profile.ps1",
      hint: {
        en: "echo $PROFILE",
        es: "echo $PROFILE"
      }
    },
    check: {
      question: {
        en: "$PROFILE in PowerShell is mainly…",
        es: "$PROFILE en PowerShell es principalmente…"
      },
      choices: [
        {
          en: "A list of every file on the PC",
          es: "Una lista de cada archivo del PC"
        },
        {
          en: "The path to your personal startup script",
          es: "La ruta a tu script personal de inicio"
        },
        {
          en: "A replacement for Task Manager",
          es: "Un reemplazo del Administrador de tareas"
        }
      ],
      answer: 1,
      explain: {
        en: "Edit that script to set prompts, aliases, and imports each time pwsh starts.",
        es: "Edita ese script para fijar prompts, alias e imports cada vez que arranca pwsh."
      }
    }
  }
];
