/** Track 23 — Terminal Editors (Tier 2 content audit) */
export const TRACK23 = [
  {
    "id": "t23-nano",
    "track": 23,
    "icon": "01",
    "minutes": 9,
    "xp": 45,
    "title": {
      "en": "Edit in the terminal with nano",
      "es": "Editar en terminal con nano"
    },
    "subtitle": {
      "en": "nano file",
      "es": "nano archivo"
    },
    "what": {
      "en": "nano is a beginner-friendly terminal editor: open a file, edit, save with Ctrl+O, exit Ctrl+X.",
      "es": "nano es un editor de terminal amigable: abre, edita, guarda con Ctrl+O, sal con Ctrl+X."
    },
    "why": {
      "en": "Servers often have no GUI — you still need to tweak configs safely.",
      "es": "En servidores a menudo no hay GUI — igual debes tocar configs con seguridad."
    },
    "where": {
      "en": "nano on Linux/macOS/WSL/Termux; Notepad is separate on Windows GUI.",
      "es": "nano en Linux/macOS/WSL/Termux; Notepad es aparte en GUI de Windows."
    },
    "platforms": {
      "windows": {
        "en": "wsl nano notes.txt",
        "es": "wsl nano notes.txt"
      },
      "linux": {
        "en": "nano notes.txt",
        "es": "nano notes.txt"
      },
      "termux": {
        "en": "nano notes.txt",
        "es": "nano notes.txt"
      }
    },
    "breakdown": [
      {
        "part": "nano",
        "meaning": {
          "en": "open file in editor",
          "es": "abrir archivo en editor"
        }
      },
      {
        "part": "^O",
        "meaning": {
          "en": "write out (save)",
          "es": "guardar"
        }
      }
    ],
    "example": "nano notes.txt",
    "expectedOutput": "(editor opens — simulated lab accepts nano command)",
    "mistakes": [
      {
        "en": "Forgetting to save before Ctrl+X",
        "es": "Olvidar guardar antes de Ctrl+X"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Open notes.txt in nano (lab).",
        "es": "Abre notes.txt en nano (lab)."
      },
      "accept": [
        "nano notes.txt",
        "nano ./notes.txt"
      ],
      "output": "(editor) GNU nano — notes.txt",
      "hint": {
        "en": "nano notes.txt",
        "es": "nano notes.txt"
      }
    },
    "check": {
      "question": {
        "en": "In nano, save is…",
        "es": "En nano, guardar es…"
      },
      "choices": [
        {
          "en": "Ctrl+Alt+Delete only",
          "es": "Solo Ctrl+Alt+Delete"
        },
        {
          "en": "Ctrl+O then confirm filename",
          "es": "Ctrl+O y confirmar nombre"
        },
        {
          "en": "Reboot the router",
          "es": "Reiniciar el router"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t23-vim",
    "track": 23,
    "icon": "02",
    "minutes": 12,
    "xp": 60,
    "title": {
      "en": "vim survival basics",
      "es": "Bases de supervivencia en vim"
    },
    "subtitle": {
      "en": "i, Esc, :wq",
      "es": "i, Esc, :wq"
    },
    "what": {
      "en": "vim has modes: Normal for movement, Insert (i) for typing, :wq saves and quits.",
      "es": "vim tiene modos: Normal para moverse, Insert (i) para escribir, :wq guarda y sale."
    },
    "why": {
      "en": "vim is everywhere on servers — you need exit skills even if you prefer other editors.",
      "es": "vim está en todas partes en servidores — necesitas saber salir aunque prefieras otro editor."
    },
    "where": {
      "en": "vim/vi on Unix; vim in WSL and Termux.",
      "es": "vim/vi en Unix; vim en WSL y Termux."
    },
    "platforms": {
      "windows": {
        "en": "wsl vim notes.txt",
        "es": "wsl vim notes.txt"
      },
      "linux": {
        "en": "vim notes.txt",
        "es": "vim notes.txt"
      },
      "termux": {
        "en": "vim notes.txt",
        "es": "vim notes.txt"
      }
    },
    "breakdown": [
      {
        "part": "i",
        "meaning": {
          "en": "insert mode",
          "es": "modo inserción"
        }
      },
      {
        "part": ":wq",
        "meaning": {
          "en": "write and quit",
          "es": "escribir y salir"
        }
      }
    ],
    "example": "vim notes.txt",
    "expectedOutput": "(editor) vim — notes.txt",
    "mistakes": [
      {
        "en": "Stuck in insert mode without knowing Esc returns to Normal",
        "es": "Atascado en insert sin saber que Esc vuelve a Normal"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Open notes.txt with vim (lab).",
        "es": "Abre notes.txt con vim (lab)."
      },
      "accept": [
        "vim notes.txt",
        "vi notes.txt"
      ],
      "output": "(editor) vim — notes.txt",
      "hint": {
        "en": "vim notes.txt",
        "es": "vim notes.txt"
      }
    },
    "check": {
      "question": {
        "en": "To leave vim after saving you type…",
        "es": "Para salir de vim tras guardar escribes…"
      },
      "choices": [
        {
          "en": ":format-disk",
          "es": ":format-disk"
        },
        {
          "en": ":wq",
          "es": ":wq"
        },
        {
          "en": ":order-pizza",
          "es": ":order-pizza"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t23-set-content",
    "track": 23,
    "icon": "03",
    "minutes": 10,
    "xp": 55,
    "title": {
      "en": "Quick edits with Set-Content",
      "es": "Edits rápidos con Set-Content"
    },
    "subtitle": {
      "en": "PowerShell file writes",
      "es": "Escritura de archivos en PowerShell"
    },
    "what": {
      "en": "Set-Content writes text to a file; Add-Content appends. Good for small config tweaks in scripts.",
      "es": "Set-Content escribe texto en un archivo; Add-Content añade. Bueno para toques pequeños en scripts."
    },
    "why": {
      "en": "Windows automation often creates files without opening an editor at all.",
      "es": "La automatización en Windows crea archivos sin abrir editor."
    },
    "where": {
      "en": "PowerShell on Windows.",
      "es": "PowerShell en Windows."
    },
    "platforms": {
      "windows": {
        "en": "Set-Content notes.txt 'hello'",
        "es": "Set-Content notes.txt 'hello'"
      },
      "linux": {
        "en": "echo hello > notes.txt",
        "es": "echo hello > notes.txt"
      },
      "termux": {
        "en": "echo hello > notes.txt",
        "es": "echo hello > notes.txt"
      }
    },
    "breakdown": [
      {
        "part": "Set-Content",
        "meaning": {
          "en": "write string to path",
          "es": "escribir cadena en ruta"
        }
      },
      {
        "part": "'hello'",
        "meaning": {
          "en": "literal content",
          "es": "contenido literal"
        }
      }
    ],
    "example": "Set-Content notes.txt 'hello'",
    "expectedOutput": "(file notes.txt updated)",
    "mistakes": [
      {
        "en": "Set-Content without -Encoding on non-ASCII text",
        "es": "Set-Content sin -Encoding en texto no ASCII"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Write hello into notes.txt with Set-Content (lab).",
        "es": "Escribe hello en notes.txt con Set-Content (lab)."
      },
      "accept": [
        "Set-Content notes.txt 'hello'",
        "Set-Content notes.txt \"hello\"",
        "Set-Content -Path notes.txt -Value 'hello'"
      ],
      "output": "(file notes.txt contains hello)",
      "hint": {
        "en": "Set-Content notes.txt 'hello'",
        "es": "Set-Content notes.txt 'hello'"
      }
    },
    "check": {
      "question": {
        "en": "Set-Content on an existing file…",
        "es": "Set-Content en un archivo existente…"
      },
      "choices": [
        {
          "en": "Adds without changing old lines by default",
          "es": "Añade sin cambiar líneas viejas por defecto"
        },
        {
          "en": "Replaces the file content by default",
          "es": "Reemplaza el contenido del archivo por defecto"
        },
        {
          "en": "Only works on folders",
          "es": "Solo funciona en carpetas"
        }
      ],
      "answer": 1
    }
  }
];
