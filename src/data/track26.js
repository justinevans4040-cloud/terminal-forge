/** Track 26 — WSL Integration (Tier 2 content audit) */
export const TRACK26 = [
  {
    "id": "t26-wsl-list",
    "track": 26,
    "icon": "01",
    "minutes": 9,
    "xp": 50,
    "title": {
      "en": "List WSL distros",
      "es": "Listar distros WSL"
    },
    "subtitle": {
      "en": "wsl -l -v",
      "es": "wsl -l -v"
    },
    "what": {
      "en": "WSL runs Linux alongside Windows. wsl -l -v shows installed distributions and their version (WSL2 vs WSL1).",
      "es": "WSL corre Linux junto a Windows. wsl -l -v muestra distros instaladas y su versión (WSL2 vs WSL1)."
    },
    "why": {
      "en": "You pick the right tab before running Linux-only commands.",
      "es": "Eliges la pestaña correcta antes de comandos solo Linux."
    },
    "where": {
      "en": "Windows 10/11 with WSL enabled.",
      "es": "Windows 10/11 con WSL habilitado."
    },
    "platforms": {
      "windows": {
        "en": "wsl -l -v",
        "es": "wsl -l -v"
      },
      "linux": {
        "en": "Not applicable — you are already on Linux.",
        "es": "No aplica — ya estás en Linux."
      },
      "termux": {
        "en": "Use proot/chroot ideas analogously; not classic WSL.",
        "es": "Ideas proot/chroot análogas; no WSL clásico."
      }
    },
    "breakdown": [
      {
        "part": "wsl",
        "meaning": {
          "en": "Windows Subsystem for Linux CLI",
          "es": "CLI de WSL"
        }
      },
      {
        "part": "-l -v",
        "meaning": {
          "en": "list verbose",
          "es": "listar con detalle"
        }
      }
    ],
    "example": "wsl -l -v",
    "expectedOutput": "  NAME      STATE   VERSION\n* Ubuntu    Running 2",
    "mistakes": [
      {
        "en": "Assuming WSL shares every Windows PATH entry blindly",
        "es": "Asumir que WSL comparte cada entrada PATH de Windows a ciegas"
      }
    ],
    "practice": {
      "prompt": {
        "en": "List WSL distros with wsl -l -v (lab).",
        "es": "Lista distros WSL con wsl -l -v (lab)."
      },
      "accept": [
        "wsl -l -v",
        "wsl -l --verbose",
        "wsl --list --verbose"
      ],
      "output": "  NAME      STATE   VERSION\n* Ubuntu    Running 2",
      "hint": {
        "en": "wsl -l -v",
        "es": "wsl -l -v"
      }
    },
    "check": {
      "question": {
        "en": "WSL2 generally…",
        "es": "WSL2 generalmente…"
      },
      "choices": [
        {
          "en": "Replaces your GPU drivers with bash",
          "es": "Reemplaza drivers GPU con bash"
        },
        {
          "en": "Runs a real Linux kernel in a lightweight VM",
          "es": "Corre un kernel Linux real en una VM ligera"
        },
        {
          "en": "Only runs Notepad",
          "es": "Solo corre Notepad"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t26-wsl-run",
    "track": 26,
    "icon": "02",
    "minutes": 10,
    "xp": 55,
    "title": {
      "en": "Run one command in WSL",
      "es": "Ejecutar un comando en WSL"
    },
    "subtitle": {
      "en": "wsl -e bash -lc",
      "es": "wsl -e bash -lc"
    },
    "what": {
      "en": "wsl -d Distro command runs a single Linux command from PowerShell/cmd without opening a full interactive session.",
      "es": "wsl -d Distro comando ejecuta un solo comando Linux desde PowerShell/cmd sin sesión interactiva completa."
    },
    "why": {
      "en": "Scripts can call Linux tools from Windows automation.",
      "es": "Los scripts pueden llamar herramientas Linux desde automatización Windows."
    },
    "where": {
      "en": "Windows Terminal WSL profiles or wsl.exe from PowerShell.",
      "es": "Perfiles WSL en Windows Terminal o wsl.exe desde PowerShell."
    },
    "platforms": {
      "windows": {
        "en": "wsl -e uname -a",
        "es": "wsl -e uname -a"
      },
      "linux": {
        "en": "uname -a",
        "es": "uname -a"
      },
      "termux": {
        "en": "uname -a",
        "es": "uname -a"
      }
    },
    "breakdown": [
      {
        "part": "wsl -e",
        "meaning": {
          "en": "execute binary in default distro",
          "es": "ejecutar binario en distro por defecto"
        }
      },
      {
        "part": "uname -a",
        "meaning": {
          "en": "print kernel info",
          "es": "imprimir info del kernel"
        }
      }
    ],
    "example": "wsl -e uname -a",
    "expectedOutput": "Linux laptop 6.6.0 #1 SMP x86_64 GNU/Linux",
    "mistakes": [
      {
        "en": "Quoting paths wrong so Windows eats backslashes",
        "es": "Comillas mal en rutas y Windows se come backslashes"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Print kernel info via WSL (wsl -e uname -a).",
        "es": "Imprime info del kernel vía WSL (wsl -e uname -a)."
      },
      "accept": [
        "wsl -e uname -a",
        "wsl uname -a"
      ],
      "output": "Linux laptop 6.6.0 #1 SMP x86_64 GNU/Linux",
      "hint": {
        "en": "wsl -e uname -a",
        "es": "wsl -e uname -a"
      }
    },
    "check": {
      "question": {
        "en": "wsl -e is handy when you…",
        "es": "wsl -e es útil cuando…"
      },
      "choices": [
        {
          "en": "Want to uninstall Windows",
          "es": "Quieres desinstalar Windows"
        },
        {
          "en": "Need one Linux command from a Windows script",
          "es": "Necesitas un comando Linux desde un script Windows"
        },
        {
          "en": "Need to edit BIOS from bash",
          "es": "Necesitas editar BIOS desde bash"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t26-wsl-paths",
    "track": 26,
    "icon": "03",
    "minutes": 11,
    "xp": 55,
    "title": {
      "en": "Windows and WSL paths",
      "es": "Rutas Windows y WSL"
    },
    "subtitle": {
      "en": "/mnt/c interop",
      "es": "interop /mnt/c"
    },
    "what": {
      "en": "In WSL, Windows C: appears as /mnt/c. Use Linux paths inside WSL and Windows paths when calling from PowerShell.",
      "es": "En WSL, C: de Windows aparece como /mnt/c. Usa rutas Linux dentro de WSL y rutas Windows al llamar desde PowerShell."
    },
    "why": {
      "en": "Mixed paths cause “file not found” bugs in cross-platform scripts.",
      "es": "Rutas mezcladas causan “file not found” en scripts multiplataforma."
    },
    "where": {
      "en": "/mnt/<drive> in WSL2; wslpath converts when needed.",
      "es": "/mnt/<unidad> en WSL2; wslpath convierte cuando hace falta."
    },
    "platforms": {
      "windows": {
        "en": "cd \\\\wsl$\\Ubuntu\\home\\justi",
        "es": "cd \\\\wsl$\\Ubuntu\\home\\justi"
      },
      "linux": {
        "en": "ls /mnt/c/Users",
        "es": "ls /mnt/c/Users"
      },
      "termux": {
        "en": "No /mnt/c — use termux home paths",
        "es": "Sin /mnt/c — usa rutas home de termux"
      }
    },
    "breakdown": [
      {
        "part": "/mnt/c",
        "meaning": {
          "en": "Windows C: drive inside WSL",
          "es": "unidad C: de Windows dentro de WSL"
        }
      },
      {
        "part": "\\\\wsl$\\",
        "meaning": {
          "en": "Windows view into WSL files",
          "es": "vista Windows a archivos WSL"
        }
      }
    ],
    "example": "ls /mnt/c/Users",
    "expectedOutput": "Public\njusti",
    "mistakes": [
      {
        "en": "Running rm -rf on /mnt/c without realizing it is your real Windows disk",
        "es": "rm -rf en /mnt/c sin darte cuenta que es tu disco Windows real"
      }
    ],
    "practice": {
      "prompt": {
        "en": "List Windows users folder from WSL (ls /mnt/c/Users).",
        "es": "Lista Users de Windows desde WSL (ls /mnt/c/Users)."
      },
      "accept": [
        "ls /mnt/c/Users",
        "ls /mnt/c/users"
      ],
      "output": "Public\njusti",
      "hint": {
        "en": "ls /mnt/c/Users",
        "es": "ls /mnt/c/Users"
      }
    },
    "check": {
      "question": {
        "en": "Inside WSL, drive C: is usually at…",
        "es": "Dentro de WSL, la unidad C: suele estar en…"
      },
      "choices": [
        {
          "en": "C:\\ inside bash literally",
          "es": "C:\\ literal dentro de bash"
        },
        {
          "en": "/mnt/c",
          "es": "/mnt/c"
        },
        {
          "en": "/dev/null/c",
          "es": "/dev/null/c"
        }
      ],
      "answer": 1
    }
  }
];
