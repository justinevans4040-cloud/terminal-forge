/** Track 5 — Permissions and Ownership (product bible) */
export const TRACK5 = [
  {
    id: "t5-why-perms",
    track: 5,
    icon: "01",
    minutes: 10,
    xp: 50,
    title: {
      en: "Why permissions exist",
      es: "Por qué existen los permisos"
    },
    subtitle: {
      en: "Protect people and machines from accidents",
      es: "Proteger personas y máquinas de accidentes"
    },
    what: {
      en: "Permissions answer: who can read, write, or run this file or folder? They exist so one bad click or pasted command cannot wipe everything.",
      es: "Los permisos responden: ¿quién puede leer, escribir o ejecutar este archivo o carpeta? Existen para que un clic malo o un comando pegado no borre todo."
    },
    why: {
      en: "Every real product machine uses permissions. Ignoring them is how beginners brick installs and leak secrets.",
      es: "Toda máquina de producto real usa permisos. Ignorarlos es cómo se rompen instalaciones y se filtran secretos."
    },
    where: {
      en: "Linux/Termux/WSL use rwx. Windows uses ACLs. Same idea: control who can touch what.",
      es: "Linux/Termux/WSL usan rwx. Windows usa ACL. Misma idea: controlar quién toca qué."
    },
    platforms: {
      windows: {
        en: "Right-click → Properties → Security, or icacls / Get-Acl in the terminal.",
        es: "Clic derecho → Propiedades → Seguridad, o icacls / Get-Acl en la terminal."
      },
      linux: {
        en: "ls -l shows a permission string like -rw-r--r--",
        es: "ls -l muestra una cadena como -rw-r--r--"
      },
      termux: {
        en: "Android storage access is a permission gate — Termux needs setup for shared folders.",
        es: "El acceso al almacenamiento de Android es un permiso — Termux necesita configuración para carpetas compartidas."
      }
    },
    breakdown: [
      {
        part: "read",
        meaning: {
          en: "see contents",
          es: "ver contenido"
        }
      },
      {
        part: "write",
        meaning: {
          en: "change or delete",
          es: "cambiar o borrar"
        }
      },
      {
        part: "execute",
        meaning: {
          en: "run as a program / enter a folder",
          es: "ejecutar como programa / entrar a una carpeta"
        }
      }
    ],
    example: "ls -l",
    reference: [
      {
        name: "ls",
        example: "ls -l",
        purpose: {
          en: "Permissions answer: who can read, write, or run this file or folder? They exist so one bad click or pasted command cannot wipe everything.",
          es: "Los permisos responden: ¿quién puede leer, escribir o ejecutar este archivo o carpeta? Existen para que un clic malo o un comando pegado no borre todo."
        },
        syntax: {
          en: "ls [options] [arguments]",
          es: "ls [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "-rw-r--r--  1 justi justi  128 Aug 6 notes.txt",
    mistakes: [
      {
        en: "Thinking “admin always” is safer — it is usually the opposite.",
        es: "Pensar que “siempre admin” es más seguro — suele ser lo contrario."
      }
    ],
    practice: {
      prompt: {
        en: "List files with permission details (long list).",
        es: "Lista archivos con detalle de permisos (lista larga)."
      },
      accept: [
        "ls -l",
        "ls -la",
        {
          cmd: "Get-Acl . | Format-List",
          note: {
            en: "PowerShell ACL details (permission-focused; pair with ls -l on Linux).",
            es: "Detalle ACL en PowerShell (enfocado en permisos; emparéjalo con ls -l en Linux)."
          }
        },
        {
          cmd: "icacls .",
          note: {
            en: "Windows icacls permission listing.",
            es: "Listado de permisos con icacls en Windows."
          }
        }
      ],
      output: "-rw-r--r--  1 justi justi  128 Aug 6 notes.txt",
      hint: {
        en: "ls -l",
        es: "ls -l"
      }
    },
    check: {
      question: {
        en: "Permissions mainly control…",
        es: "Los permisos controlan sobre todo…"
      },
      choices: [
        {
          en: "Your desktop wallpaper",
          es: "El fondo de escritorio"
        },
        {
          en: "Who can read, write, or run something",
          es: "Quién puede leer, escribir o ejecutar algo"
        },
        {
          en: "Only the Wi‑Fi password length",
          es: "Solo la longitud de la contraseña Wi‑Fi"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-rwx",
    track: 5,
    icon: "02",
    minutes: 12,
    xp: 55,
    title: {
      en: "Read the rwx string",
      es: "Leer la cadena rwx"
    },
    subtitle: {
      en: "owner / group / others",
      es: "dueño / grupo / otros"
    },
    what: {
      en: "On Linux-style systems, -rwxr-xr-- means: file; owner can rwx; group can rx; others can r. Folders use d instead of - at the start.",
      es: "En sistemas estilo Linux, -rwxr-xr-- significa: archivo; dueño rwx; grupo rx; otros r. Las carpetas usan d al inicio en vez de -."
    },
    why: {
      en: "You cannot change permissions safely if you cannot read what they already are.",
      es: "No puedes cambiar permisos con seguridad si no puedes leer cómo están."
    },
    where: {
      en: "ls -l on Linux/Termux/WSL. Windows shows names/ACLs instead of rwx letters.",
      es: "ls -l en Linux/Termux/WSL. Windows muestra nombres/ACL en vez de letras rwx."
    },
    platforms: {
      windows: {
        en: "icacls notes.txt   or   Get-Acl notes.txt | Format-List",
        es: "icacls notes.txt   o   Get-Acl notes.txt | Format-List"
      },
      linux: {
        en: "ls -l notes.txt",
        es: "ls -l notes.txt"
      },
      termux: {
        en: "Same ls -l as Linux.",
        es: "Mismo ls -l que Linux."
      }
    },
    breakdown: [
      {
        part: "-rwxr-xr--",
        meaning: {
          en: "type + owner + group + others bits",
          es: "tipo + bits de dueño + grupo + otros"
        }
      },
      {
        part: "r",
        meaning: {
          en: "read",
          es: "lectura"
        }
      },
      {
        part: "w",
        meaning: {
          en: "write",
          es: "escritura"
        }
      },
      {
        part: "x",
        meaning: {
          en: "execute / enter",
          es: "ejecutar / entrar"
        }
      }
    ],
    example: "ls -l notes.txt",
    reference: [
      {
        name: "ls",
        example: "ls -l notes.txt",
        purpose: {
          en: "On Linux-style systems, -rwxr-xr-- means: file; owner can rwx; group can rx; others can r. Folders use d instead of - at the start.",
          es: "En sistemas estilo Linux, -rwxr-xr-- significa: archivo; dueño rwx; grupo rx; otros r. Las carpetas usan d al inicio en vez de -."
        },
        syntax: {
          en: "ls [options] [arguments]",
          es: "ls [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "-rw-r--r-- 1 justi justi 128 Aug 6 notes.txt",
    mistakes: [
      {
        en: "Mixing up owner vs others — opening write for others is a common leak.",
        es: "Confundir dueño con otros — abrir escritura a otros es una filtración común."
      }
    ],
    practice: {
      prompt: {
        en: "Show the long listing for notes.txt",
        es: "Muestra el listado largo de notes.txt"
      },
      accept: [
        "ls -l notes.txt",
        {
          cmd: "Get-Acl notes.txt",
          note: {
            en: "Windows ACL view.",
            es: "Vista ACL de Windows."
          }
        },
        {
          cmd: "icacls notes.txt",
          note: {
            en: "Windows icacls view.",
            es: "Vista icacls de Windows."
          }
        }
      ],
      output: "-rw-r--r-- 1 justi justi 128 Aug 6 notes.txt",
      hint: {
        en: "ls -l notes.txt",
        es: "ls -l notes.txt"
      }
    },
    check: {
      question: {
        en: "In -rwxr-xr--, the first rwx block is for…",
        es: "En -rwxr-xr--, el primer bloque rwx es para…"
      },
      choices: [
        {
          en: "Every user on the system",
          es: "Todos los usuarios del sistema"
        },
        {
          en: "The file owner",
          es: "El dueño del archivo"
        },
        {
          en: "Only remote servers",
          es: "Solo servidores remotos"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-chmod",
    track: 5,
    icon: "03",
    minutes: 12,
    xp: 60,
    title: {
      en: "Change permissions with care",
      es: "Cambiar permisos con cuidado"
    },
    subtitle: {
      en: "chmod — prefer exact, not wild",
      es: "chmod — preferir exacto, no salvaje"
    },
    what: {
      en: "chmod changes who can read/write/run. Prefer targeted modes like chmod u+x script.sh over blasting 777.",
      es: "chmod cambia quién puede leer/escribir/ejecutar. Prefiere modos puntuales como chmod u+x script.sh en vez de 777 a lo loco."
    },
    why: {
      en: "Scripts need execute. Secrets should not be world-readable. Wrong chmod is a top beginner failure.",
      es: "Los scripts necesitan ejecución. Los secretos no deben ser legibles por todos. Un chmod malo es un fallo típico de quien empieza."
    },
    where: {
      en: "Linux/Termux/WSL: chmod. Windows: icacls / ACL tools — different syntax, same caution.",
      es: "Linux/Termux/WSL: chmod. Windows: icacls / herramientas ACL — otra sintaxis, misma precaución."
    },
    platforms: {
      windows: {
        en: "icacls script.ps1 /grant justi:RX   (example shape — know the target first)",
        es: "icacls script.ps1 /grant justi:RX   (forma de ejemplo — conoce el objetivo primero)"
      },
      linux: {
        en: "chmod u+x script.sh",
        es: "chmod u+x script.sh"
      },
      termux: {
        en: "Same chmod as Linux.",
        es: "Mismo chmod que Linux."
      }
    },
    breakdown: [
      {
        part: "chmod",
        meaning: {
          en: "change mode / permissions",
          es: "cambiar modo / permisos"
        }
      },
      {
        part: "u+x",
        meaning: {
          en: "add execute for the user/owner",
          es: "añadir ejecución al usuario/dueño"
        }
      },
      {
        part: "script.sh",
        meaning: {
          en: "target file",
          es: "archivo objetivo"
        }
      }
    ],
    example: "chmod u+x script.sh",
    reference: [
      {
        name: "chmod",
        example: "chmod u+x script.sh",
        purpose: {
          en: "chmod changes who can read/write/run. Prefer targeted modes like chmod u+x script.sh over blasting 777.",
          es: "chmod cambia quién puede leer/escribir/ejecutar. Prefiere modos puntuales como chmod u+x script.sh en vez de 777 a lo loco."
        },
        syntax: {
          en: "chmod [options] [arguments]",
          es: "chmod [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(no output on success)",
    mistakes: [
      {
        en: "chmod 777 on everything “to make it work” — opens the door wide.",
        es: "chmod 777 a todo “para que funcione” — abre la puerta de par en par."
      }
    ],
    practice: {
      prompt: {
        en: "Give the owner execute permission on script.sh (silent success — verify with ls -l).",
        es: "Da al dueño permiso de ejecución en script.sh (éxito silencioso — verifica con ls -l)."
      },
      accept: [
        "chmod u+x script.sh",
        "chmod +x script.sh",
        {
          cmd: "icacls script.sh /grant justi:RX",
          note: {
            en: "Windows-shaped grant (lab accepts the idea).",
            es: "Concesión estilo Windows (el lab acepta la idea)."
          }
        }
      ],
      output: "(no output on success)",
      hint: {
        en: "chmod u+x script.sh",
        es: "chmod u+x script.sh"
      }
    },
    check: {
      question: {
        en: "Why avoid chmod 777 as a habit?",
        es: "¿Por qué evitar chmod 777 como hábito?"
      },
      choices: [
        {
          en: "It only works on printers",
          es: "Solo funciona en impresoras"
        },
        {
          en: "It often gives everyone full access — too open",
          es: "Suele dar acceso total a todos — demasiado abierto"
        },
        {
          en: "It deletes Git",
          es: "Borra Git"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-sudo",
    track: 5,
    icon: "04",
    minutes: 10,
    xp: 55,
    title: {
      en: "sudo — powerful, not casual",
      es: "sudo — poderoso, no casual"
    },
    subtitle: {
      en: "Admin for one command — know why",
      es: "Admin para un comando — sabe por qué"
    },
    what: {
      en: "sudo runs one command as administrator. It is for system changes you understand — not a default prefix for every tutorial line.",
      es: "sudo ejecuta un comando como administrador. Es para cambios de sistema que entiendes — no un prefijo por defecto en cada línea de tutorial."
    },
    why: {
      en: "Blind sudo is how malware and bad paste jobs get root. Pause and read first.",
      es: "sudo a ciegas es cómo malware y pegados malos llegan a root. Pausa y lee primero."
    },
    where: {
      en: "Linux/Termux/WSL: sudo. Windows: “Run as administrator” / elevated PowerShell — same risk class.",
      es: "Linux/Termux/WSL: sudo. Windows: “Ejecutar como administrador” / PowerShell elevado — misma clase de riesgo."
    },
    platforms: {
      windows: {
        en: "Open an elevated PowerShell only when a trusted task needs it.",
        es: "Abre PowerShell elevado solo cuando una tarea de confianza lo necesita."
      },
      linux: {
        en: "sudo apt update   — only if you trust the source and the goal",
        es: "sudo apt update   — solo si confías en la fuente y el objetivo"
      },
      termux: {
        en: "Termux usually avoids classic sudo; prefer package tools and storage setup.",
        es: "Termux suele evitar el sudo clásico; prefiere herramientas de paquetes y setup de almacenamiento."
      }
    },
    breakdown: [
      {
        part: "sudo",
        meaning: {
          en: "run the following as admin",
          es: "ejecutar lo siguiente como admin"
        }
      },
      {
        part: "apt update",
        meaning: {
          en: "example system task",
          es: "tarea de sistema de ejemplo"
        }
      }
    ],
    example: "sudo apt update",
    reference: [
      {
        name: "sudo",
        example: "sudo apt update",
        purpose: {
          en: "sudo runs one command as administrator. It is for system changes you understand — not a default prefix for every tutorial line.",
          es: "sudo ejecuta un comando como administrador. Es para cambios de sistema que entiendes — no un prefijo por defecto en cada línea de tutorial."
        },
        syntax: {
          en: "sudo [options] [arguments]",
          es: "sudo [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(simulated) package lists refreshed",
    mistakes: [
      {
        en: "Prefixing sudo on random commands from chat because they failed once.",
        es: "Anteponer sudo a comandos al azar de un chat porque fallaron una vez."
      }
    ],
    practice: {
      prompt: {
        en: "Type the safe lab form: sudo apt update",
        es: "Escribe la forma segura del lab: sudo apt update"
      },
      accept: [
        "sudo apt update"
      ],
      output: "(simulated) package lists refreshed",
      hint: {
        en: "sudo apt update",
        es: "sudo apt update"
      }
    },
    check: {
      question: {
        en: "Best habit with sudo?",
        es: "¿Mejor hábito con sudo?"
      },
      choices: [
        {
          en: "Put it on every line forever",
          es: "Ponerlo en cada línea para siempre"
        },
        {
          en: "Use it only when you understand the command and need admin",
          es: "Usarlo solo cuando entiendes el comando y necesitas admin"
        },
        {
          en: "Never learn what the command does",
          es: "Nunca aprender qué hace el comando"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-windows-acl",
    track: 5,
    icon: "05",
    minutes: 10,
    xp: 50,
    title: {
      en: "Windows ACL glance",
      es: "Vistazo a ACL de Windows"
    },
    subtitle: {
      en: "Get-Acl / icacls",
      es: "Get-Acl / icacls"
    },
    what: {
      en: "Windows stores permissions as ACLs (access control lists) — named users/groups with allow/deny rights — not the same letters as Linux rwx.",
      es: "Windows guarda permisos como ACL (listas de control de acceso) — usuarios/grupos con permitir/denegar — no las mismas letras que rwx de Linux."
    },
    why: {
      en: "If you only memorize Linux chmod, Windows boxes will still confuse you. Flagship learners need both.",
      es: "Si solo memorizas chmod de Linux, las máquinas Windows te seguirán confundiendo. Quien aprende en un producto insignia necesita ambos."
    },
    where: {
      en: "PowerShell Get-Acl, icacls.exe, and the Security tab in Properties.",
      es: "Get-Acl en PowerShell, icacls.exe y la pestaña Seguridad en Propiedades."
    },
    platforms: {
      windows: {
        en: "Get-Acl C:\\Users\\justi\\Documents | Format-List",
        es: "Get-Acl C:\\Users\\justi\\Documents | Format-List"
      },
      linux: {
        en: "Different model — use ls -l / chmod / getfacl when available.",
        es: "Otro modelo — usa ls -l / chmod / getfacl cuando exista."
      },
      termux: {
        en: "Android/Termux storage permissions are their own gate.",
        es: "Los permisos de almacenamiento Android/Termux son otra puerta."
      }
    },
    breakdown: [
      {
        part: "Get-Acl",
        meaning: {
          en: "read the access control list",
          es: "leer la lista de control de acceso"
        }
      },
      {
        part: "path",
        meaning: {
          en: "which file or folder",
          es: "qué archivo o carpeta"
        }
      }
    ],
    example: "Get-Acl C:\\Users\\justi\\Documents",
    reference: [
      {
        name: "Get-Acl",
        example: "Get-Acl C:\\Users\\justi\\Documents",
        purpose: {
          en: "Windows stores permissions as ACLs (access control lists) — named users/groups with allow/deny rights — not the same letters as Linux rwx.",
          es: "Windows guarda permisos como ACL (listas de control de acceso) — usuarios/grupos con permitir/denegar — no las mismas letras que rwx de Linux."
        },
        syntax: {
          en: "Get-Acl [options] [arguments]",
          es: "Get-Acl [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(simulated) ACL entries for Documents",
    mistakes: [
      {
        en: "Editing ACL deny rules without a backup plan.",
        es: "Editar reglas deny de ACL sin plan B."
      }
    ],
    practice: {
      prompt: {
        en: "Read ACL info for C:\\Users\\justi\\Documents",
        es: "Lee info ACL de C:\\Users\\justi\\Documents"
      },
      accept: [
        "Get-Acl C:\\Users\\justi\\Documents",
        "Get-Acl C:/Users/justi/Documents",
        {
          cmd: "icacls C:\\Users\\justi\\Documents",
          note: {
            en: "icacls view of the same idea.",
            es: "Vista icacls de la misma idea."
          }
        }
      ],
      output: "(simulated) ACL entries for Documents",
      hint: {
        en: "Get-Acl C:\\Users\\justi\\Documents",
        es: "Get-Acl C:\\Users\\justi\\Documents"
      }
    },
    check: {
      question: {
        en: "Windows permissions are commonly described as…",
        es: "Los permisos de Windows suelen describirse como…"
      },
      choices: [
        {
          en: "Only emoji",
          es: "Solo emojis"
        },
        {
          en: "ACLs with named users/groups",
          es: "ACL con usuarios/grupos nombrados"
        },
        {
          en: "Something that never exists on PCs",
          es: "Algo que nunca existe en PCs"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-termux-storage",
    track: 5,
    icon: "06",
    minutes: 8,
    xp: 45,
    title: {
      en: "Termux storage permission",
      es: "Permiso de almacenamiento Termux"
    },
    subtitle: {
      en: "termux-setup-storage",
      es: "termux-setup-storage"
    },
    what: {
      en: "On Android, Termux cannot see shared phone folders until you grant storage access. termux-setup-storage is the usual gate.",
      es: "En Android, Termux no ve carpetas compartidas del teléfono hasta que concedes almacenamiento. termux-setup-storage es la puerta habitual."
    },
    why: {
      en: "Without it, paths look “broken” when the real issue is permission.",
      es: "Sin eso, las rutas parecen “rotas” cuando el problema real es el permiso."
    },
    where: {
      en: "Termux on Android. Desktop Linux/Windows do not use this exact command.",
      es: "Termux en Android. Linux/Windows de escritorio no usan este comando exacto."
    },
    platforms: {
      windows: {
        en: "N/A on desktop Windows — learn the idea for phone workflows.",
        es: "N/A en Windows de escritorio — aprende la idea para flujos en el teléfono."
      },
      linux: {
        en: "Desktop Linux uses normal user permissions instead.",
        es: "Linux de escritorio usa permisos de usuario normales."
      },
      termux: {
        en: "Run termux-setup-storage and accept the Android prompt.",
        es: "Ejecuta termux-setup-storage y acepta el aviso de Android."
      }
    },
    breakdown: [
      {
        part: "termux-setup-storage",
        meaning: {
          en: "request Android storage access for Termux",
          es: "pedir acceso de almacenamiento Android para Termux"
        }
      }
    ],
    example: "termux-setup-storage",
    reference: [
      {
        name: "termux-setup-storage",
        example: "termux-setup-storage",
        purpose: {
          en: "On Android, Termux cannot see shared phone folders until you grant storage access. termux-setup-storage is the usual gate.",
          es: "En Android, Termux no ve carpetas compartidas del teléfono hasta que concedes almacenamiento. termux-setup-storage es la puerta habitual."
        },
        syntax: {
          en: "termux-setup-storage [options] [arguments]",
          es: "termux-setup-storage [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "(simulated) storage access requested",
    mistakes: [
      {
        en: "Assuming ~/storage exists before setup runs.",
        es: "Asumir que ~/storage existe antes del setup."
      }
    ],
    practice: {
      prompt: {
        en: "Request Termux storage access.",
        es: "Pide acceso de almacenamiento Termux."
      },
      accept: [
        "termux-setup-storage"
      ],
      output: "(simulated) storage access requested",
      hint: {
        en: "termux-setup-storage",
        es: "termux-setup-storage"
      }
    },
    check: {
      question: {
        en: "termux-setup-storage is mainly for…",
        es: "termux-setup-storage es principalmente para…"
      },
      choices: [
        {
          en: "Deleting Windows",
          es: "Borrar Windows"
        },
        {
          en: "Letting Termux reach shared Android storage",
          es: "Permitir que Termux llegue al almacenamiento compartido de Android"
        },
        {
          en: "Buying a new router",
          es: "Comprar un router nuevo"
        }
      ],
      answer: 1
    }
  },
  {
    id: "t5-chmod-octal",
    track: 5,
    icon: "07",
    minutes: 11,
    xp: 55,
    title: {
      en: "Numeric chmod modes",
      es: "Modos chmod numéricos"
    },
    subtitle: {
      en: "644 · 755 · three octal digits",
      es: "644 · 755 · tres dígitos octales"
    },
    what: {
      en: "chmod 644 file sets rw-r--r--: owner read+write, group read, others read. chmod 755 on a folder or script often means rwxr-xr-x. Each digit is owner/group/others in octal (4 read, 2 write, 1 execute).",
      es: "chmod 644 archivo pone rw-r--r--: dueño lectura+escritura, grupo lectura, otros lectura. chmod 755 en carpeta o script suele ser rwxr-xr-x. Cada dígito es dueño/grupo/otros en octal (4 lectura, 2 escritura, 1 ejecución)."
    },
    why: {
      en: "Docs and tutorials quote numbers — you must map them back to rwx before you apply them.",
      es: "Docs y tutoriales citan números — debes traducirlos a rwx antes de aplicarlos."
    },
    where: {
      en: "Linux/Termux/WSL chmod. Windows uses ACL numbers differently — do not blindly copy digits.",
      es: "chmod en Linux/Termux/WSL. Windows usa números ACL distinto — no copies dígitos a ciegas."
    },
    platforms: {
      windows: {
        en: "Think icacls grants, not chmod 644 — parallel idea, different syntax.",
        es: "Piensa en concesiones icacls, no chmod 644 — idea paralela, otra sintaxis."
      },
      linux: {
        en: "chmod 644 notes.txt",
        es: "chmod 644 notes.txt"
      },
      termux: {
        en: "Same octal chmod.",
        es: "Mismo chmod octal."
      }
    },
    breakdown: [
      {
        part: "6",
        meaning: {
          en: "4+2 = rw- for owner",
          es: "4+2 = rw- para dueño"
        }
      },
      {
        part: "4",
        meaning: {
          en: "read-only for group",
          es: "solo lectura para grupo"
        }
      },
      {
        part: "4",
        meaning: {
          en: "read-only for others",
          es: "solo lectura para otros"
        }
      }
    ],
    example: "chmod 644 notes.txt",
    reference: [
      {
        name: "chmod",
        example: "chmod 644 notes.txt",
        purpose: {
          en: "chmod 644 file sets rw-r--r--: owner read+write, group read, others read. chmod 755 on a folder or script often means rwxr-xr-x. Each digit is owner/group/others in octal (4 read, 2 write, 1 execute).",
          es: "chmod 644 archivo pone rw-r--r--: dueño lectura+escritura, grupo lectura, otros lectura. chmod 755 en carpeta o script suele ser rwxr-xr-x. Cada dígito es dueño/grupo/otros en octal (4 lectura, 2 escritura, 1 ejecución)."
        },
        syntax: {
          en: "chmod [options] [arguments]",
          es: "chmod [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "mode of notes.txt changed to 644",
    mistakes: [
      {
        en: "Using 777 because you forgot the math — reopen the rwx lesson instead.",
        es: "Usar 777 porque olvidaste la cuenta — repasa la lección rwx."
      }
    ],
    practice: {
      prompt: {
        en: "Set notes.txt to mode 644 with chmod.",
        es: "Pon notes.txt en modo 644 con chmod."
      },
      accept: [
        "chmod 644 notes.txt",
        "chmod 0644 notes.txt"
      ],
      output: "mode of notes.txt changed to 644",
      hint: {
        en: "chmod 644 notes.txt",
        es: "chmod 644 notes.txt"
      }
    },
    check: {
      question: {
        en: "In chmod 755, the digit 5 for a category means…",
        es: "En chmod 755, el dígito 5 para una categoría significa…"
      },
      choices: [
        {
          en: "Write only",
          es: "Solo escritura"
        },
        {
          en: "Read + execute (4+1)",
          es: "Lectura + ejecución (4+1)"
        },
        {
          en: "No permissions at all",
          es: "Sin permisos"
        }
      ],
      answer: 1,
      explain: {
        en: "5 = 4+1 → r-x. Three digits apply owner, group, others left to right.",
        es: "5 = 4+1 → r-x. Tres dígitos aplican dueño, grupo, otros de izquierda a derecha."
      }
    }
  },
  {
    id: "t5-dir-execute",
    track: 5,
    icon: "08",
    minutes: 10,
    xp: 52,
    title: {
      en: "Directory execute bit",
      es: "Bit de ejecución en directorios"
    },
    subtitle: {
      en: "x on folders = enter (cd)",
      es: "x en carpetas = entrar (cd)"
    },
    what: {
      en: "On directories, x does not mean “run the folder like a program.” It means you may traverse into it — cd, ls inside, and access paths beneath. Without x on a directory, tools block even if files inside are readable.",
      es: "En directorios, x no significa “ejecutar la carpeta como programa.” Significa que puedes atravesarla — cd, ls dentro y rutas debajo. Sin x en un directorio, las herramientas bloquean aunque los archivos internos sean legibles."
    },
    why: {
      en: "“Permission denied” on cd with readable children is almost always missing x on a parent folder.",
      es: "“Permission denied” al hacer cd con hijos legibles es casi siempre falta de x en una carpeta padre."
    },
    where: {
      en: "Unix directory semantics everywhere: Linux, WSL, Termux, macOS.",
      es: "Semántica Unix de directorios en todas partes: Linux, WSL, Termux, macOS."
    },
    platforms: {
      windows: {
        en: "NTFS lists folder contents vs traverse differently — analogous to x.",
        es: "NTFS separa listar contenido vs atravesar — análogo a x."
      },
      linux: {
        en: "chmod u+x projects   # if you own it and need enter",
        es: "chmod u+x projects   # si eres dueño y necesitas entrar"
      },
      termux: {
        en: "Shared storage paths may hide x until setup completes.",
        es: "Rutas de almacenamiento compartido pueden ocultar x hasta terminar setup."
      }
    },
    breakdown: [
      {
        part: "r on dir",
        meaning: {
          en: "list names (ls)",
          es: "listar nombres (ls)"
        }
      },
      {
        part: "x on dir",
        meaning: {
          en: "enter / traverse",
          es: "entrar / atravesar"
        }
      },
      {
        part: "w on dir",
        meaning: {
          en: "create/delete names inside",
          es: "crear/borrar nombres dentro"
        }
      }
    ],
    example: "chmod a+x projects",
    reference: [
      {
        name: "chmod",
        example: "chmod a+x projects",
        purpose: {
          en: "On directories, x does not mean “run the folder like a program.” It means you may traverse into it — cd, ls inside, and access paths beneath. Without x on a directory, tools block even if files inside are readable.",
          es: "En directorios, x no significa “ejecutar la carpeta como programa.” Significa que puedes atravesarla — cd, ls dentro y rutas debajo. Sin x en un directorio, las herramientas bloquean aunque los archivos internos sean legibles."
        },
        syntax: {
          en: "chmod [options] [arguments]",
          es: "chmod [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "traverse into projects now allowed",
    mistakes: [
      {
        en: "chmod -R 644 on a tree — can strip x from directories and break cd.",
        es: "chmod -R 644 en un árbol — puede quitar x de directorios y romper cd."
      }
    ],
    practice: {
      prompt: {
        en: "Allow everyone to traverse into projects: chmod a+x projects",
        es: "Permite que todos atraviesen projects: chmod a+x projects"
      },
      accept: [
        "chmod a+x projects",
        "chmod +x projects",
        "chmod o+x projects"
      ],
      output: "traverse into projects now allowed",
      hint: {
        en: "chmod a+x projects",
        es: "chmod a+x projects"
      }
    },
    check: {
      question: {
        en: "For a directory, missing x usually blocks…",
        es: "En un directorio, faltar x suele bloquear…"
      },
      choices: [
        {
          en: "Changing the monitor brightness",
          es: "Cambiar el brillo del monitor"
        },
        {
          en: "cd into that directory",
          es: "cd a ese directorio"
        },
        {
          en: "Reading email in a browser",
          es: "Leer correo en un navegador"
        }
      ],
      answer: 1,
      explain: {
        en: "Execute on dirs is “search/traverse permission,” not run-as-binary.",
        es: "Ejecutar en dirs es permiso de “buscar/atravesar”, no ejecutar como binario."
      }
    }
  },
  {
    id: "t5-chown-chgrp",
    track: 5,
    icon: "09",
    minutes: 11,
    xp: 58,
    title: {
      en: "chown and chgrp",
      es: "chown y chgrp"
    },
    subtitle: {
      en: "who owns this file?",
      es: "¿quién es dueño de este archivo?"
    },
    what: {
      en: "chown user:group file changes owner and group. chgrp group file changes only the group. You usually need admin (sudo) when you are not the owner.",
      es: "chown usuario:grupo archivo cambia dueño y grupo. chgrp grupo archivo cambia solo el grupo. Sueles necesitar admin (sudo) cuando no eres el dueño."
    },
    why: {
      en: "Web roots, shared repos, and service accounts rely on correct ownership — wrong owner breaks deploy scripts.",
      es: "Raíces web, repos compartidos y cuentas de servicio dependen de la propiedad correcta — dueño malo rompe scripts de deploy."
    },
    where: {
      en: "Linux/Termux/WSL. Windows uses takeown / icacls instead of chown.",
      es: "Linux/Termux/WSL. Windows usa takeown / icacls en vez de chown."
    },
    platforms: {
      windows: {
        en: "takeown /F file.txt & icacls file.txt /setowner DOMAIN\\user",
        es: "takeown /F file.txt & icacls file.txt /setowner DOMINIO\\usuario"
      },
      linux: {
        en: "sudo chown justi:justi notes.txt",
        es: "sudo chown justi:justi notes.txt"
      },
      termux: {
        en: "chown may be limited without root on phone.",
        es: "chown puede estar limitado sin root en el teléfono."
      }
    },
    breakdown: [
      {
        part: "chown",
        meaning: {
          en: "change owner (and optional group)",
          es: "cambiar dueño (y grupo opcional)"
        }
      },
      {
        part: "chgrp",
        meaning: {
          en: "change group only",
          es: "cambiar solo el grupo"
        }
      },
      {
        part: "sudo",
        meaning: {
          en: "admin rights when policy requires",
          es: "derechos admin cuando la política lo exige"
        }
      }
    ],
    example: "sudo chown justi notes.txt",
    reference: [
      {
        name: "sudo",
        example: "sudo chown justi notes.txt",
        purpose: {
          en: "chown user:group file changes owner and group. chgrp group file changes only the group. You usually need admin (sudo) when you are not the owner.",
          es: "chown usuario:grupo archivo cambia dueño y grupo. chgrp grupo archivo cambia solo el grupo. Sueles necesitar admin (sudo) cuando no eres el dueño."
        },
        syntax: {
          en: "sudo [options] [arguments]",
          es: "sudo [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "ownership of notes.txt changed",
    mistakes: [
      {
        en: "Recursive chown -R without a target plan — can lock you out of trees.",
        es: "chown -R recursivo sin plan — puede dejarte fuera de árboles."
      }
    ],
    practice: {
      prompt: {
        en: "Change owner of notes.txt to justi with sudo chown.",
        es: "Cambia el dueño de notes.txt a justi con sudo chown."
      },
      accept: [
        "sudo chown justi notes.txt",
        "sudo chown justi:justi notes.txt",
        "chown justi notes.txt"
      ],
      output: "ownership of notes.txt changed",
      hint: {
        en: "sudo chown justi notes.txt",
        es: "sudo chown justi notes.txt"
      }
    },
    check: {
      question: {
        en: "chgrp changes…",
        es: "chgrp cambia…"
      },
      choices: [
        {
          en: "The CPU model name",
          es: "El nombre del modelo de CPU"
        },
        {
          en: "Only the group on a file",
          es: "Solo el grupo de un archivo"
        },
        {
          en: "The file extension only",
          es: "Solo la extensión del archivo"
        }
      ],
      answer: 1,
      explain: {
        en: "chown can set user and group; chgrp is the group-only shortcut.",
        es: "chown puede fijar usuario y grupo; chgrp es el atajo solo de grupo."
      }
    }
  },
  {
    id: "t5-umask",
    track: 5,
    icon: "10",
    minutes: 10,
    xp: 50,
    title: {
      en: "Default permissions with umask",
      es: "Permisos por defecto con umask"
    },
    subtitle: {
      en: "what new files start with",
      es: "con qué permisos nacen los archivos"
    },
    what: {
      en: "umask is a mask subtracted from default permissions when you create files and directories. umask 022 on files often yields 644 (666 minus 022). It explains why touch creates rw-r--r-- until you chmod.",
      es: "umask es una máscara restada de los permisos por defecto al crear archivos y directorios. umask 022 en archivos suele dar 644 (666 menos 022). Explica por qué touch crea rw-r--r-- hasta que chmod."
    },
    why: {
      en: "Shared servers tune umask so new uploads are not world-writable by accident.",
      es: "Servidores compartidos ajustan umask para que subidas nuevas no sean escribibles por todos por accidente."
    },
    where: {
      en: "Shell startup (~/.bashrc) often sets umask. Windows creation masks differ — learn both ecosystems.",
      es: "El inicio del shell (~/.bashrc) suele fijar umask. Las máscaras de creación en Windows difieren — aprende ambos entornos."
    },
    platforms: {
      windows: {
        en: "Default ACL inheritance replaces umask thinking.",
        es: "La herencia ACL por defecto reemplaza la idea de umask."
      },
      linux: {
        en: "umask   # show current mask",
        es: "umask   # muestra máscara actual"
      },
      termux: {
        en: "Same umask command.",
        es: "Mismo comando umask."
      }
    },
    breakdown: [
      {
        part: "umask",
        meaning: {
          en: "permission mask for new creates",
          es: "máscara de permisos para creaciones nuevas"
        }
      },
      {
        part: "022",
        meaning: {
          en: "common default — group/others lose write",
          es: "defecto común — grupo/otros pierden escritura"
        }
      }
    ],
    example: "umask",
    reference: [
      {
        name: "umask",
        example: "umask",
        purpose: {
          en: "umask is a mask subtracted from default permissions when you create files and directories. umask 022 on files often yields 644 (666 minus 022). It explains why touch creates rw-r--r-- until you chmod.",
          es: "umask es una máscara restada de los permisos por defecto al crear archivos y directorios. umask 022 en archivos suele dar 644 (666 menos 022). Explica por qué touch crea rw-r--r-- hasta que chmod."
        },
        syntax: {
          en: "umask [options] [arguments]",
          es: "umask [opciones] [argumentos]"
        },
        flags: {
          en: "Typical: -l long listing, -a all names; run --help on your OS for more.",
          es: "Habitual: -l listado largo, -a todos los nombres; usa --help en tu sistema para más."
        }
      }
    ],
    expectedOutput: "0022",
    mistakes: [
      {
        en: "Setting umask 000 “to fix permissions” — new files become dangerously open.",
        es: "Poner umask 000 “para arreglar permisos” — archivos nuevos quedan peligrosamente abiertos."
      }
    ],
    practice: {
      prompt: {
        en: "Show the current umask value (type umask).",
        es: "Muestra el valor umask actual (escribe umask)."
      },
      accept: [
        "umask",
        "umask -S"
      ],
      output: "0022",
      hint: {
        en: "umask",
        es: "umask"
      }
    },
    check: {
      question: {
        en: "umask mainly affects…",
        es: "umask afecta sobre todo…"
      },
      choices: [
        {
          en: "Only files created twenty years ago",
          es: "Solo archivos creados hace veinte años"
        },
        {
          en: "Permissions of newly created files and directories",
          es: "Permisos de archivos y directorios recién creados"
        },
        {
          en: "The keyboard layout",
          es: "La distribución del teclado"
        }
      ],
      answer: 1,
      explain: {
        en: "Existing files keep their modes — umask shapes the next mkdir/touch.",
        es: "Los archivos existentes conservan sus modos — umask define permisos del próximo mkdir/touch."
      }
    }
  }
];
