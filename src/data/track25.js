/** Track 25 — Users and Groups (Tier 2 content audit) */
export const TRACK25 = [
  {
    "id": "t25-identity",
    "track": 25,
    "icon": "01",
    "minutes": 8,
    "xp": 45,
    "title": {
      "en": "Who am I on this system?",
      "es": "¿Quién soy en este sistema?"
    },
    "subtitle": {
      "en": "whoami / id",
      "es": "whoami / id"
    },
    "what": {
      "en": "whoami prints your login name; id adds user id, group id, and group list.",
      "es": "whoami imprime tu login; id añade uid, gid y lista de grupos."
    },
    "why": {
      "en": "Permission errors make sense only after you know which account runs the command.",
      "es": "Los errores de permiso tienen sentido solo cuando sabes qué cuenta ejecuta el comando."
    },
    "where": {
      "en": "Unix whoami/id; Windows whoami.",
      "es": "whoami/id en Unix; whoami en Windows."
    },
    "platforms": {
      "windows": {
        "en": "whoami",
        "es": "whoami"
      },
      "linux": {
        "en": "id",
        "es": "id"
      },
      "termux": {
        "en": "whoami",
        "es": "whoami"
      }
    },
    "breakdown": [
      {
        "part": "whoami",
        "meaning": {
          "en": "current username",
          "es": "usuario actual"
        }
      },
      {
        "part": "uid",
        "meaning": {
          "en": "numeric user id",
          "es": "id numérico de usuario"
        }
      }
    ],
    "example": "whoami",
    "expectedOutput": "justi",
    "mistakes": [
      {
        "en": "Assuming root because the prompt looks fancy",
        "es": "Asumir root porque el prompt se ve fancy"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Print your username with whoami.",
        "es": "Imprime tu usuario con whoami."
      },
      "accept": [
        "whoami",
        "id -un"
      ],
      "output": "justi",
      "hint": {
        "en": "whoami",
        "es": "whoami"
      }
    },
    "check": {
      "question": {
        "en": "whoami answers…",
        "es": "whoami responde…"
      },
      "choices": [
        {
          "en": "Your wallpaper resolution",
          "es": "La resolución de tu fondo"
        },
        {
          "en": "Which user account runs this shell",
          "es": "Qué cuenta de usuario corre este shell"
        },
        {
          "en": "Your Wi-Fi password",
          "es": "Tu contraseña Wi-Fi"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t25-users",
    "track": 25,
    "icon": "02",
    "minutes": 10,
    "xp": 50,
    "title": {
      "en": "User accounts on Linux",
      "es": "Cuentas de usuario en Linux"
    },
    "subtitle": {
      "en": "/etc/passwd mindset",
      "es": "mentalidad /etc/passwd"
    },
    "what": {
      "en": "Human users and service accounts live in /etc/passwd; admin tools add users with useradd/adduser.",
      "es": "Usuarios humanos y de servicio viven en /etc/passwd; herramientas admin añaden con useradd/adduser."
    },
    "why": {
      "en": "Shared servers need separate logins — not everyone as root.",
      "es": "Servidores compartidos necesitan logins separados — no todos como root."
    },
    "where": {
      "en": "useradd/adduser on Linux; Computer Management on Windows.",
      "es": "useradd/adduser en Linux; Administración de equipos en Windows."
    },
    "platforms": {
      "windows": {
        "en": "Get-LocalUser",
        "es": "Get-LocalUser"
      },
      "linux": {
        "en": "getent passwd justi",
        "es": "getent passwd justi"
      },
      "termux": {
        "en": "cat /etc/passwd | head",
        "es": "cat /etc/passwd | head"
      }
    },
    "breakdown": [
      {
        "part": "useradd",
        "meaning": {
          "en": "create account (admin)",
          "es": "crear cuenta (admin)"
        }
      },
      {
        "part": "/etc/passwd",
        "meaning": {
          "en": "user database file",
          "es": "archivo base de usuarios"
        }
      }
    ],
    "example": "getent passwd justi",
    "expectedOutput": "justi:x:1000:1000:Justin:/home/justi:/bin/bash",
    "mistakes": [
      {
        "en": "Hand-editing passwd without visudo discipline",
        "es": "Editar passwd a mano sin disciplina de visudo"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Look up user justi in passwd (getent passwd justi).",
        "es": "Busca usuario justi en passwd (getent passwd justi)."
      },
      "accept": [
        "getent passwd justi",
        "grep ^justi /etc/passwd"
      ],
      "output": "justi:x:1000:1000:Justin:/home/justi:/bin/bash",
      "hint": {
        "en": "getent passwd justi",
        "es": "getent passwd justi"
      }
    },
    "check": {
      "question": {
        "en": "Service accounts often…",
        "es": "Las cuentas de servicio a menudo…"
      },
      "choices": [
        {
          "en": "Only exist on phones",
          "es": "Solo existen en teléfonos"
        },
        {
          "en": "Run background daemons without human login",
          "es": "Corren daemons en segundo plano sin login humano"
        },
        {
          "en": "Replace DNS",
          "es": "Reemplazan DNS"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t25-groups",
    "track": 25,
    "icon": "03",
    "minutes": 10,
    "xp": 50,
    "title": {
      "en": "Groups share permissions",
      "es": "Los grupos comparten permisos"
    },
    "subtitle": {
      "en": "groups / usermod -aG",
      "es": "groups / usermod -aG"
    },
    "what": {
      "en": "Users belong to groups; file group bits apply to every member. usermod -aG adds group membership.",
      "es": "Los usuarios pertenecen a grupos; los bits de grupo aplican a cada miembro. usermod -aG añade membresía."
    },
    "why": {
      "en": "docker, sudo, and shared folders are usually group-gated.",
      "es": "docker, sudo y carpetas compartidas suelen estar limitados por grupo."
    },
    "where": {
      "en": "groups command; /etc/group; Get-LocalGroupMember on Windows.",
      "es": "comando groups; /etc/group; Get-LocalGroupMember en Windows."
    },
    "platforms": {
      "windows": {
        "en": "whoami /groups",
        "es": "whoami /groups"
      },
      "linux": {
        "en": "groups",
        "es": "groups"
      },
      "termux": {
        "en": "groups",
        "es": "groups"
      }
    },
    "breakdown": [
      {
        "part": "groups",
        "meaning": {
          "en": "list your groups",
          "es": "listar tus grupos"
        }
      },
      {
        "part": "-aG",
        "meaning": {
          "en": "append groups without removing others",
          "es": "añadir grupos sin quitar otros"
        }
      }
    ],
    "example": "groups",
    "expectedOutput": "justi adm cdrom sudo docker",
    "mistakes": [
      {
        "en": "usermod -G without -a replaces all groups accidentally",
        "es": "usermod -G sin -a reemplaza todos los grupos por error"
      }
    ],
    "practice": {
      "prompt": {
        "en": "List your groups (groups).",
        "es": "Lista tus grupos (groups)."
      },
      "accept": [
        "groups",
        "id -Gn"
      ],
      "output": "justi adm cdrom sudo docker",
      "hint": {
        "en": "groups",
        "es": "groups"
      }
    },
    "check": {
      "question": {
        "en": "Adding a user to the sudo group on Debian/Ubuntu…",
        "es": "Añadir un usuario al grupo sudo en Debian/Ubuntu…"
      },
      "choices": [
        {
          "en": "Deletes their home folder instantly",
          "es": "Borra su home al instante"
        },
        {
          "en": "Grants ability to elevate with sudo after policy checks",
          "es": "Permite elevar con sudo tras comprobaciones de política"
        },
        {
          "en": "Changes their keyboard layout only",
          "es": "Solo cambia el teclado"
        }
      ],
      "answer": 1
    }
  },
  {
    "id": "t25-sudo",
    "track": 25,
    "icon": "04",
    "minutes": 11,
    "xp": 55,
    "title": {
      "en": "sudo: act as admin briefly",
      "es": "sudo: actuar como admin brevemente"
    },
    "subtitle": {
      "en": "sudo -i / sudo command",
      "es": "sudo -i / sudo comando"
    },
    "what": {
      "en": "sudo runs one command (or shell) with elevated rights, leaving an audit trail.",
      "es": "sudo ejecuta un comando (o shell) con derechos elevados, dejando rastro de auditoría."
    },
    "why": {
      "en": "Daily work as a normal user limits damage from typos and malicious scripts.",
      "es": "Trabajar como usuario normal limita daño de typos y scripts maliciosos."
    },
    "where": {
      "en": "sudo on Linux/macOS/WSL; Run as administrator on Windows.",
      "es": "sudo en Linux/macOS/WSL; Ejecutar como administrador en Windows."
    },
    "platforms": {
      "windows": {
        "en": "Start-Process powershell -Verb RunAs",
        "es": "Start-Process powershell -Verb RunAs"
      },
      "linux": {
        "en": "sudo apt update",
        "es": "sudo apt update"
      },
      "termux": {
        "en": "pkg upgrade  # no sudo on Termux userland",
        "es": "pkg upgrade  # sin sudo en Termux"
      }
    },
    "breakdown": [
      {
        "part": "sudo",
        "meaning": {
          "en": "run as superuser if policy allows",
          "es": "ejecutar como superusuario si la política permite"
        }
      },
      {
        "part": "/etc/sudoers",
        "meaning": {
          "en": "who may sudo",
          "es": "quién puede sudo"
        }
      }
    ],
    "example": "sudo -v",
    "expectedOutput": "(simulated) sudo credential check OK",
    "mistakes": [
      {
        "en": "sudo su habit without knowing you are root",
        "es": "sudo su por hábito sin saber que eres root"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Verify sudo credentials (sudo -v, lab).",
        "es": "Verifica credenciales sudo (sudo -v, lab)."
      },
      "accept": [
        "sudo -v",
        "sudo -k"
      ],
      "output": "(simulated) sudo credential check OK",
      "hint": {
        "en": "sudo -v",
        "es": "sudo -v"
      }
    },
    "check": {
      "question": {
        "en": "sudo is safer than sharing the root password because…",
        "es": "sudo es más seguro que compartir la clave root porque…"
      },
      "choices": [
        {
          "en": "It disables all passwords",
          "es": "Desactiva todas las contraseñas"
        },
        {
          "en": "It logs which user ran which command",
          "es": "Registra qué usuario corrió qué comando"
        },
        {
          "en": "It only works on printers",
          "es": "Solo funciona en impresoras"
        }
      ],
      "answer": 1
    }
  }
];
