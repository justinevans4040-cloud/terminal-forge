/** Track assessment banks — separate IDs from in-lesson checks for Assessments mode. */
export const ASSESSMENT_BANKS = {
  "1": [
    {
      "id": "bank-t1-what-terminal",
      "track": 1,
      "lessonId": "t1-what-terminal",
      "question": {
        "en": "What is a terminal, in plain words?",
        "es": "¿Qué es una terminal, en palabras claras?"
      },
      "choices": [
        {
          "en": "Only a place that draws icons",
          "es": "Solo un sitio que dibuja iconos"
        },
        {
          "en": "A text window where you type instructions and read replies",
          "es": "Una ventana de texto donde escribes instrucciones y lees respuestas"
        },
        {
          "en": "A button that deletes all your files",
          "es": "Un botón que borra todos tus archivos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-prompt",
      "track": 1,
      "lessonId": "t1-prompt",
      "question": {
        "en": "What does $ at the end of the waiting line usually mean?",
        "es": "¿Qué significa normalmente $ al final de la línea que espera?"
      },
      "choices": [
        {
          "en": "The computer is offline",
          "es": "La computadora está sin red"
        },
        {
          "en": "The computer is waiting for your command",
          "es": "La computadora espera tu comando"
        },
        {
          "en": "A file was deleted",
          "es": "Se borró un archivo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-pwd",
      "track": 1,
      "lessonId": "t1-pwd",
      "question": {
        "en": "pwd tells you…",
        "es": "pwd te dice…"
      },
      "choices": [
        {
          "en": "Your Wi‑Fi password",
          "es": "Tu contraseña de Wi‑Fi"
        },
        {
          "en": "Your current folder path",
          "es": "La ruta de tu carpeta actual"
        },
        {
          "en": "A list of all apps",
          "es": "Una lista de todas las apps"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-help",
      "track": 1,
      "lessonId": "t1-help",
      "question": {
        "en": "Safest first step when you forget an option like -a?",
        "es": "¿Primer paso más seguro si olvidas una opción como -a?"
      },
      "choices": [
        {
          "en": "Delete the folder and retry",
          "es": "Borrar la carpeta y reintentar"
        },
        {
          "en": "Read --help / Get-Help / man",
          "es": "Leer --help / Get-Help / man"
        },
        {
          "en": "Disable antivirus",
          "es": "Desactivar el antivirus"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-clear",
      "track": 1,
      "lessonId": "t1-clear",
      "question": {
        "en": "Does clear remove your files?",
        "es": "¿clear elimina tus archivos?"
      },
      "choices": [
        {
          "en": "Yes — everything in the folder",
          "es": "Sí — todo en la carpeta"
        },
        {
          "en": "No — it only clears the display",
          "es": "No — solo limpia la pantalla"
        },
        {
          "en": "Yes — your entire disk",
          "es": "Sí — todo el disco"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-history",
      "track": 1,
      "lessonId": "t1-history",
      "question": {
        "en": "Before reusing a history command you should…",
        "es": "Antes de reutilizar un comando del historial debes…"
      },
      "choices": [
        {
          "en": "Add sudo for luck",
          "es": "Añadir sudo por suerte"
        },
        {
          "en": "Read it fully",
          "es": "Leerlo completo"
        },
        {
          "en": "Run it twice",
          "es": "Ejecutarlo dos veces"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-stop",
      "track": 1,
      "lessonId": "t1-stop",
      "question": {
        "en": "Ctrl+C primarily…",
        "es": "Ctrl+C principalmente…"
      },
      "choices": [
        {
          "en": "Closes the terminal app immediately",
          "es": "Cierra la app de terminal al instante"
        },
        {
          "en": "Stops the current foreground command",
          "es": "Detiene el comando en primer plano"
        },
        {
          "en": "Sends the command to the background",
          "es": "Manda el comando al segundo plano"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t1-exit",
      "track": 1,
      "lessonId": "t1-exit",
      "question": {
        "en": "Best way to leave an SSH shell?",
        "es": "¿Mejor forma de salir de un shell SSH?"
      },
      "choices": [
        {
          "en": "Unplug the router",
          "es": "Desconectar el router"
        },
        {
          "en": "Type exit",
          "es": "Escribir exit"
        },
        {
          "en": "Delete ~/.ssh",
          "es": "Borrar ~/.ssh"
        }
      ],
      "answer": 1
    }
  ],
  "2": [
    {
      "id": "bank-t2-ls",
      "track": 2,
      "lessonId": "t2-ls",
      "question": {
        "en": "ls and Get-ChildItem are…",
        "es": "ls y Get-ChildItem son…"
      },
      "choices": [
        {
          "en": "Ways to format the disk",
          "es": "Formas de formatear el disco"
        },
        {
          "en": "Different names for listing contents",
          "es": "Nombres distintos para listar contenido"
        },
        {
          "en": "Git commit tools",
          "es": "Herramientas de commit de Git"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t2-cd",
      "track": 2,
      "lessonId": "t2-cd",
      "question": {
        "en": "After cd, relative commands run…",
        "es": "Después de cd, los comandos relativos corren…"
      },
      "choices": [
        {
          "en": "Always at disk root only",
          "es": "Siempre solo en la raíz del disco"
        },
        {
          "en": "In the new current folder",
          "es": "En la nueva carpeta actual"
        },
        {
          "en": "On another computer automatically",
          "es": "En otra computadora automáticamente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t2-cd-up",
      "track": 2,
      "lessonId": "t2-cd-up",
      "question": {
        "en": ".. refers to…",
        "es": ".. se refiere a…"
      },
      "choices": [
        {
          "en": "A hidden virus",
          "es": "Un virus oculto"
        },
        {
          "en": "The parent folder",
          "es": "La carpeta padre"
        },
        {
          "en": "Your desktop wallpaper",
          "es": "El fondo de escritorio"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t2-home",
      "track": 2,
      "lessonId": "t2-home",
      "question": {
        "en": "~ usually means…",
        "es": "~ suele significar…"
      },
      "choices": [
        {
          "en": "Root of another PC",
          "es": "Raíz de otra PC"
        },
        {
          "en": "Home directory",
          "es": "Directorio home"
        },
        {
          "en": "Recycle Bin",
          "es": "Papelera"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t2-absolute",
      "track": 2,
      "lessonId": "t2-absolute",
      "question": {
        "en": "Absolute paths…",
        "es": "Las rutas absolutas…"
      },
      "choices": [
        {
          "en": "Only work offline",
          "es": "Solo funcionan sin internet"
        },
        {
          "en": "Do not depend on your current folder",
          "es": "No dependen de tu carpeta actual"
        },
        {
          "en": "Always delete files",
          "es": "Siempre borran archivos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t2-spaces",
      "track": 2,
      "lessonId": "t2-spaces",
      "question": {
        "en": "Why quote My Notes?",
        "es": "¿Por qué poner comillas a My Notes?"
      },
      "choices": [
        {
          "en": "To make it uppercase",
          "es": "Para ponerlo en mayúsculas"
        },
        {
          "en": "So the space stays inside one path",
          "es": "Para que el espacio quede dentro de una sola ruta"
        },
        {
          "en": "To delete it",
          "es": "Para borrarlo"
        }
      ],
      "answer": 1
    }
  ],
  "3": [
    {
      "id": "bank-t3-mkdir",
      "track": 3,
      "lessonId": "t3-mkdir",
      "question": {
        "en": "Where is projects created by default?",
        "es": "¿Dónde se crea projects por defecto?"
      },
      "choices": [
        {
          "en": "Always on another PC",
          "es": "Siempre en otra PC"
        },
        {
          "en": "Inside the current working directory",
          "es": "Dentro del directorio de trabajo actual"
        },
        {
          "en": "Inside the Recycle Bin",
          "es": "Dentro de la Papelera"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t3-touch",
      "track": 3,
      "lessonId": "t3-touch",
      "question": {
        "en": "touch notes.txt primarily…",
        "es": "touch notes.txt principalmente…"
      },
      "choices": [
        {
          "en": "Formats USB drives",
          "es": "Formatea unidades USB"
        },
        {
          "en": "Creates an empty notes.txt (or updates its time)",
          "es": "Crea notes.txt vacío (o actualiza su hora)"
        },
        {
          "en": "Sends email",
          "es": "Envía correo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t3-cp",
      "track": 3,
      "lessonId": "t3-cp",
      "question": {
        "en": "After a successful copy…",
        "es": "Tras una copia exitosa…"
      },
      "choices": [
        {
          "en": "The original is always deleted",
          "es": "El original siempre se borra"
        },
        {
          "en": "The original still exists",
          "es": "El original sigue existiendo"
        },
        {
          "en": "The disk is reformatted",
          "es": "El disco se reformatea"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t3-mv",
      "track": 3,
      "lessonId": "t3-mv",
      "question": {
        "en": "mv can…",
        "es": "mv puede…"
      },
      "choices": [
        {
          "en": "Only print the weather",
          "es": "Solo imprimir el clima"
        },
        {
          "en": "Rename or relocate a file",
          "es": "Renombrar o reubicar un archivo"
        },
        {
          "en": "Only install games",
          "es": "Solo instalar juegos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t3-rm-safe",
      "track": 3,
      "lessonId": "t3-rm-safe",
      "question": {
        "en": "Before rm/del you should…",
        "es": "Antes de rm/del debes…"
      },
      "choices": [
        {
          "en": "Add -rf to every command",
          "es": "Añadir -rf a cada comando"
        },
        {
          "en": "Confirm the exact name and location",
          "es": "Confirmar el nombre y la ubicación exactos"
        },
        {
          "en": "Disable all backups forever",
          "es": "Desactivar todos los respaldos para siempre"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t3-confirm-ls",
      "track": 3,
      "lessonId": "t3-confirm-ls",
      "question": {
        "en": "Best habit after file changes?",
        "es": "¿Mejor hábito tras cambios de archivos?"
      },
      "choices": [
        {
          "en": "Reboot immediately",
          "es": "Reiniciar de inmediato"
        },
        {
          "en": "List and confirm the result",
          "es": "Listar y confirmar el resultado"
        },
        {
          "en": "Ignore all errors",
          "es": "Ignorar todos los errores"
        }
      ],
      "answer": 1
    }
  ],
  "4": [
    {
      "id": "bank-t4-find-name",
      "track": 4,
      "lessonId": "t4-find-name",
      "question": {
        "en": "Why quote \"*.log\" in many shells?",
        "es": "¿Por qué poner comillas a \"*.log\" en muchos shells?"
      },
      "choices": [
        {
          "en": "Because logs only work in quotes",
          "es": "Porque los logs solo funcionan entre comillas"
        },
        {
          "en": "So the search tool sees the pattern, not an early shell expansion",
          "es": "Para que la herramienta vea el patrón, no una expansión temprana del shell"
        },
        {
          "en": "Quotes delete the files",
          "es": "Las comillas borran los archivos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t4-grep",
      "track": 4,
      "lessonId": "t4-grep",
      "question": {
        "en": "grep / Select-String look for…",
        "es": "grep / Select-String buscan…"
      },
      "choices": [
        {
          "en": "Only empty folders",
          "es": "Solo carpetas vacías"
        },
        {
          "en": "Text patterns inside files",
          "es": "Patrones de texto dentro de archivos"
        },
        {
          "en": "Wi‑Fi passwords on other phones",
          "es": "Contraseñas Wi‑Fi de otros teléfonos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t4-pipe",
      "track": 4,
      "lessonId": "t4-pipe",
      "question": {
        "en": "What does | do?",
        "es": "¿Qué hace |?"
      },
      "choices": [
        {
          "en": "Deletes the previous command",
          "es": "Borra el comando anterior"
        },
        {
          "en": "Feeds one command’s output into the next command",
          "es": "Alimenta la salida de un comando al siguiente"
        },
        {
          "en": "Opens a web browser",
          "es": "Abre un navegador web"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t4-head-tail",
      "track": 4,
      "lessonId": "t4-head-tail",
      "question": {
        "en": "tail is usually for…",
        "es": "tail suele servir para…"
      },
      "choices": [
        {
          "en": "Deleting the file",
          "es": "Borrar el archivo"
        },
        {
          "en": "The newest lines at the end of a file",
          "es": "Las líneas más nuevas al final de un archivo"
        },
        {
          "en": "Changing your password",
          "es": "Cambiar tu contraseña"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t4-sort-uniq",
      "track": 4,
      "lessonId": "t4-sort-uniq",
      "question": {
        "en": "uniq usually wants lines…",
        "es": "uniq suele querer las líneas…"
      },
      "choices": [
        {
          "en": "Encrypted",
          "es": "Cifradas"
        },
        {
          "en": "Already sorted so duplicates sit together",
          "es": "Ya ordenadas para que los duplicados queden juntos"
        },
        {
          "en": "Deleted first",
          "es": "Borradas primero"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t4-wc",
      "track": 4,
      "lessonId": "t4-wc",
      "question": {
        "en": "wc -l reports…",
        "es": "wc -l reporta…"
      },
      "choices": [
        {
          "en": "Your username",
          "es": "Tu nombre de usuario"
        },
        {
          "en": "How many lines are in the file",
          "es": "Cuántas líneas hay en el archivo"
        },
        {
          "en": "Disk brand",
          "es": "Marca del disco"
        }
      ],
      "answer": 1
    }
  ],
  "5": [
    {
      "id": "bank-t5-why-perms",
      "track": 5,
      "lessonId": "t5-why-perms",
      "question": {
        "en": "Permissions mainly control…",
        "es": "Los permisos controlan sobre todo…"
      },
      "choices": [
        {
          "en": "Your desktop wallpaper",
          "es": "El fondo de escritorio"
        },
        {
          "en": "Who can read, write, or run something",
          "es": "Quién puede leer, escribir o ejecutar algo"
        },
        {
          "en": "Only the Wi‑Fi password length",
          "es": "Solo la longitud de la contraseña Wi‑Fi"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-rwx",
      "track": 5,
      "lessonId": "t5-rwx",
      "question": {
        "en": "In -rwxr-xr--, the first rwx block is for…",
        "es": "En -rwxr-xr--, el primer bloque rwx es para…"
      },
      "choices": [
        {
          "en": "The Recycle Bin",
          "es": "La Papelera"
        },
        {
          "en": "The file owner",
          "es": "El dueño del archivo"
        },
        {
          "en": "Only remote servers",
          "es": "Solo servidores remotos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-chmod",
      "track": 5,
      "lessonId": "t5-chmod",
      "question": {
        "en": "Why avoid chmod 777 as a habit?",
        "es": "¿Por qué evitar chmod 777 como hábito?"
      },
      "choices": [
        {
          "en": "It only works on printers",
          "es": "Solo funciona en impresoras"
        },
        {
          "en": "It often gives everyone full access — too open",
          "es": "Suele dar acceso total a todos — demasiado abierto"
        },
        {
          "en": "It deletes Git",
          "es": "Borra Git"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-sudo",
      "track": 5,
      "lessonId": "t5-sudo",
      "question": {
        "en": "Best habit with sudo?",
        "es": "¿Mejor hábito con sudo?"
      },
      "choices": [
        {
          "en": "Put it on every line forever",
          "es": "Ponerlo en cada línea para siempre"
        },
        {
          "en": "Use it only when you understand the command and need admin",
          "es": "Usarlo solo cuando entiendes el comando y necesitas admin"
        },
        {
          "en": "Never learn what the command does",
          "es": "Nunca aprender qué hace el comando"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-windows-acl",
      "track": 5,
      "lessonId": "t5-windows-acl",
      "question": {
        "en": "Windows permissions are commonly described as…",
        "es": "Los permisos de Windows suelen describirse como…"
      },
      "choices": [
        {
          "en": "Only emoji",
          "es": "Solo emojis"
        },
        {
          "en": "ACLs with named users/groups",
          "es": "ACL con usuarios/grupos nombrados"
        },
        {
          "en": "Something that never exists on PCs",
          "es": "Algo que nunca existe en PCs"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-termux-storage",
      "track": 5,
      "lessonId": "t5-termux-storage",
      "question": {
        "en": "termux-setup-storage is mainly for…",
        "es": "termux-setup-storage es principalmente para…"
      },
      "choices": [
        {
          "en": "Deleting Windows",
          "es": "Borrar Windows"
        },
        {
          "en": "Letting Termux reach shared Android storage",
          "es": "Permitir que Termux llegue al almacenamiento compartido de Android"
        },
        {
          "en": "Buying a new router",
          "es": "Comprar un router nuevo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t5-chmod-octal",
      "track": 5,
      "lessonId": "t5-chmod-octal",
      "question": {
        "en": "In chmod 755, the digit 5 for a category means…",
        "es": "En chmod 755, el dígito 5 para una categoría significa…"
      },
      "choices": [
        {
          "en": "Write only",
          "es": "Solo escritura"
        },
        {
          "en": "Read + execute (4+1)",
          "es": "Lectura + ejecución (4+1)"
        },
        {
          "en": "No permissions at all",
          "es": "Sin permisos"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "5 = 4+1 → r-x. Three digits apply owner, group, others left to right.",
        "es": "5 = 4+1 → r-x. Tres dígitos aplican dueño, grupo, otros de izquierda a derecha."
      }
    },
    {
      "id": "bank-t5-dir-execute",
      "track": 5,
      "lessonId": "t5-dir-execute",
      "question": {
        "en": "For a directory, missing x usually blocks…",
        "es": "En un directorio, faltar x suele bloquear…"
      },
      "choices": [
        {
          "en": "Changing the monitor brightness",
          "es": "Cambiar el brillo del monitor"
        },
        {
          "en": "cd into that directory",
          "es": "cd a ese directorio"
        },
        {
          "en": "Reading email in a browser",
          "es": "Leer correo en un navegador"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Execute on dirs is “search/traverse permission,” not run-as-binary.",
        "es": "Ejecutar en dirs es permiso de “buscar/atravesar”, no ejecutar como binario."
      }
    },
    {
      "id": "bank-t5-chown-chgrp",
      "track": 5,
      "lessonId": "t5-chown-chgrp",
      "question": {
        "en": "chgrp changes…",
        "es": "chgrp cambia…"
      },
      "choices": [
        {
          "en": "The CPU model name",
          "es": "El nombre del modelo de CPU"
        },
        {
          "en": "Only the group on a file",
          "es": "Solo el grupo de un archivo"
        },
        {
          "en": "The file extension only",
          "es": "Solo la extensión del archivo"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "chown can set user and group; chgrp is the group-only shortcut.",
        "es": "chown puede fijar usuario y grupo; chgrp es el atajo solo de grupo."
      }
    },
    {
      "id": "bank-t5-umask",
      "track": 5,
      "lessonId": "t5-umask",
      "question": {
        "en": "umask mainly affects…",
        "es": "umask afecta sobre todo…"
      },
      "choices": [
        {
          "en": "Only files created twenty years ago",
          "es": "Solo archivos creados hace veinte años"
        },
        {
          "en": "Permissions of newly created files and directories",
          "es": "Permisos de archivos y directorios recién creados"
        },
        {
          "en": "The keyboard layout",
          "es": "La distribución del teclado"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Existing files keep their modes — umask shapes the next mkdir/touch.",
        "es": "Los archivos existentes conservan sus modos — umask define permisos del próximo mkdir/touch."
      }
    }
  ],
  "6": [
    {
      "id": "bank-t6-what-pkg",
      "track": 6,
      "lessonId": "t6-what-pkg",
      "question": {
        "en": "Package managers mainly help you…",
        "es": "Los gestores de paquetes te ayudan sobre todo a…"
      },
      "choices": [
        {
          "en": "Design logos",
          "es": "Diseñar logos"
        },
        {
          "en": "Install, update, and remove software from known sources",
          "es": "Instalar, actualizar y quitar software de fuentes conocidas"
        },
        {
          "en": "Change only the mouse color",
          "es": "Cambiar solo el color del ratón"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t6-update",
      "track": 6,
      "lessonId": "t6-update",
      "question": {
        "en": "apt update primarily…",
        "es": "apt update principalmente…"
      },
      "choices": [
        {
          "en": "Deletes your home folder",
          "es": "Borra tu carpeta home"
        },
        {
          "en": "Refreshes the known package list",
          "es": "Refresca la lista conocida de paquetes"
        },
        {
          "en": "Sends email",
          "es": "Envía correo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t6-install",
      "track": 6,
      "lessonId": "t6-install",
      "question": {
        "en": "Before installing from a new source you should…",
        "es": "Antes de instalar desde una fuente nueva deberías…"
      },
      "choices": [
        {
          "en": "Disable all backups forever",
          "es": "Desactivar todos los respaldos para siempre"
        },
        {
          "en": "Know why you trust it",
          "es": "Saber por qué confías en ella"
        },
        {
          "en": "Skip reading the name",
          "es": "No leer el nombre"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t6-verify",
      "track": 6,
      "lessonId": "t6-verify",
      "question": {
        "en": "git --version is useful after install because…",
        "es": "git --version es útil tras instalar porque…"
      },
      "choices": [
        {
          "en": "It formats your drive",
          "es": "Formatea tu disco"
        },
        {
          "en": "It proves the tool is reachable and runnable",
          "es": "Prueba que la herramienta es alcanzable y ejecutable"
        },
        {
          "en": "It only works offline forever",
          "es": "Solo funciona sin red para siempre"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t6-pip-npm",
      "track": 6,
      "lessonId": "t6-pip-npm",
      "question": {
        "en": "pip is mainly for…",
        "es": "pip es principalmente para…"
      },
      "choices": [
        {
          "en": "Only printer drivers",
          "es": "Solo controladores de impresora"
        },
        {
          "en": "Python packages",
          "es": "Paquetes de Python"
        },
        {
          "en": "Changing BIOS wallpaper",
          "es": "Cambiar el fondo del BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t6-cleanup",
      "track": 6,
      "lessonId": "t6-cleanup",
      "question": {
        "en": "After a failed package install you should…",
        "es": "Tras un fallo de instalación deberías…"
      },
      "choices": [
        {
          "en": "Ignore errors and keep forcing installs",
          "es": "Ignorar errores y seguir forzando instalaciones"
        },
        {
          "en": "Remove/repair the broken package before retrying",
          "es": "Quitar/reparar el paquete roto antes de reintentar"
        },
        {
          "en": "Delete your entire home folder",
          "es": "Borrar toda tu carpeta home"
        }
      ],
      "answer": 1
    }
  ],
  "7": [
    {
      "id": "bank-t7-wt-profiles",
      "track": 7,
      "lessonId": "t7-wt-profiles",
      "question": {
        "en": "A Windows Terminal profile mainly chooses…",
        "es": "Un perfil de Windows Terminal elige sobre todo…"
      },
      "choices": [
        {
          "en": "Your Wi‑Fi password",
          "es": "Tu contraseña Wi‑Fi"
        },
        {
          "en": "Which shell runs in that tab",
          "es": "Qué shell corre en esa pestaña"
        },
        {
          "en": "Only the mouse color",
          "es": "Solo el color del ratón"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t7-verb-noun",
      "track": 7,
      "lessonId": "t7-verb-noun",
      "question": {
        "en": "Get-ChildItem is an example of…",
        "es": "Get-ChildItem es un ejemplo de…"
      },
      "choices": [
        {
          "en": "A Wi‑Fi standard",
          "es": "Un estándar Wi‑Fi"
        },
        {
          "en": "Verb-Noun naming",
          "es": "Nombrado Verb-Noun"
        },
        {
          "en": "A paint color",
          "es": "Un color de pintura"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t7-objects",
      "track": 7,
      "lessonId": "t7-objects",
      "question": {
        "en": "PowerShell pipelines often pass…",
        "es": "Los pipelines de PowerShell suelen pasar…"
      },
      "choices": [
        {
          "en": "Only printer ink levels",
          "es": "Solo niveles de tinta"
        },
        {
          "en": "Objects with properties",
          "es": "Objetos con propiedades"
        },
        {
          "en": "Random Wi‑Fi SSIDs",
          "es": "SSIDs Wi‑Fi al azar"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t7-filter-sort",
      "track": 7,
      "lessonId": "t7-filter-sort",
      "question": {
        "en": "Where-Object is for…",
        "es": "Where-Object sirve para…"
      },
      "choices": [
        {
          "en": "Painting the desktop",
          "es": "Pintar el escritorio"
        },
        {
          "en": "Filtering objects in the pipeline",
          "es": "Filtrar objetos en el pipeline"
        },
        {
          "en": "Renaming files on disk permanently",
          "es": "Renombrar archivos en disco para siempre"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t7-csv-json",
      "track": 7,
      "lessonId": "t7-csv-json",
      "question": {
        "en": "Export-Csv is best fed…",
        "es": "Export-Csv se alimenta mejor con…"
      },
      "choices": [
        {
          "en": "Random wallpaper files only",
          "es": "Solo fondos de pantalla al azar"
        },
        {
          "en": "Objects from the pipeline",
          "es": "Objetos del pipeline"
        },
        {
          "en": "Encrypted BIOS keys",
          "es": "Claves BIOS cifradas"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t7-profile-script",
      "track": 7,
      "lessonId": "t7-profile-script",
      "question": {
        "en": "A PowerShell profile is for…",
        "es": "Un perfil PowerShell sirve para…"
      },
      "choices": [
        {
          "en": "Formatting hard disks only",
          "es": "Solo formatear discos"
        },
        {
          "en": "Startup customization each session",
          "es": "Personalizar cada inicio de sesión"
        },
        {
          "en": "Changing monitor brightness",
          "es": "Cambiar brillo del monitor"
        }
      ],
      "answer": 1
    }
  ],
  "8": [
    {
      "id": "bank-t8-fs-layout",
      "track": 8,
      "lessonId": "t8-fs-layout",
      "question": {
        "en": "/home is usually for…",
        "es": "/home suele ser para…"
      },
      "choices": [
        {
          "en": "Only GPU drivers",
          "es": "Solo drivers de GPU"
        },
        {
          "en": "User personal folders",
          "es": "Carpetas personales de usuarios"
        },
        {
          "en": "Printer ink counters",
          "es": "Contadores de tinta"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t8-whoami-id",
      "track": 8,
      "lessonId": "t8-whoami-id",
      "question": {
        "en": "id helps you see…",
        "es": "id te ayuda a ver…"
      },
      "choices": [
        {
          "en": "GPU brand only",
          "es": "Solo marca de GPU"
        },
        {
          "en": "User and group identity numbers",
          "es": "Números de identidad de usuario y grupo"
        },
        {
          "en": "Mouse DPI",
          "es": "DPI del ratón"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t8-ps",
      "track": 8,
      "lessonId": "t8-ps",
      "question": {
        "en": "A PID is…",
        "es": "Un PID es…"
      },
      "choices": [
        {
          "en": "A Wi‑Fi channel",
          "es": "Un canal Wi‑Fi"
        },
        {
          "en": "A number identifying a running process",
          "es": "Un número que identifica un proceso en ejecución"
        },
        {
          "en": "A font size",
          "es": "Un tamaño de fuente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t8-df-free",
      "track": 8,
      "lessonId": "t8-df-free",
      "question": {
        "en": "df -h reports…",
        "es": "df -h reporta…"
      },
      "choices": [
        {
          "en": "Only mouse battery",
          "es": "Solo batería del ratón"
        },
        {
          "en": "Disk space by filesystem",
          "es": "Espacio en disco por sistema de archivos"
        },
        {
          "en": "Git commit messages",
          "es": "Mensajes de commit de Git"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t8-logs",
      "track": 8,
      "lessonId": "t8-logs",
      "question": {
        "en": "Logs are mainly for…",
        "es": "Los logs sirven sobre todo para…"
      },
      "choices": [
        {
          "en": "Changing wallpaper themes",
          "es": "Cambiar temas de fondo"
        },
        {
          "en": "Evidence of what the system did",
          "es": "Evidencia de lo que hizo el sistema"
        },
        {
          "en": "Disabling the network card",
          "es": "Desactivar la tarjeta de red"
        }
      ],
      "answer": 1
    }
  ],
  "9": [
    {
      "id": "bank-t9-what-termux",
      "track": 9,
      "lessonId": "t9-what-termux",
      "question": {
        "en": "Termux is best described as…",
        "es": "Termux se describe mejor como…"
      },
      "choices": [
        {
          "en": "A desktop wallpaper pack",
          "es": "Un pack de fondos de escritorio"
        },
        {
          "en": "A Linux-style terminal environment on Android",
          "es": "Un entorno de terminal estilo Linux en Android"
        },
        {
          "en": "A game console firmware",
          "es": "Firmware de consola"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t9-pkg",
      "track": 9,
      "lessonId": "t9-pkg",
      "question": {
        "en": "pkg is Termux’s…",
        "es": "pkg es el… de Termux"
      },
      "choices": [
        {
          "en": "Camera app",
          "es": "App de cámara"
        },
        {
          "en": "Package manager",
          "es": "Gestor de paquetes"
        },
        {
          "en": "Wallpaper editor",
          "es": "Editor de fondos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t9-storage",
      "track": 9,
      "lessonId": "t9-storage",
      "question": {
        "en": "termux-setup-storage mainly unlocks…",
        "es": "termux-setup-storage desbloquea sobre todo…"
      },
      "choices": [
        {
          "en": "Satellite TV",
          "es": "TV satelital"
        },
        {
          "en": "Shared Android storage paths",
          "es": "Rutas de almacenamiento compartido de Android"
        },
        {
          "en": "BIOS flashing",
          "es": "Flasheo de BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t9-python-git",
      "track": 9,
      "lessonId": "t9-python-git",
      "question": {
        "en": "On Termux, git is commonly installed with…",
        "es": "En Termux, git suele instalarse con…"
      },
      "choices": [
        {
          "en": "paint.exe",
          "es": "paint.exe"
        },
        {
          "en": "pkg install git",
          "es": "pkg install git"
        },
        {
          "en": "A wallpaper URL",
          "es": "Una URL de fondo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t9-ssh-phone",
      "track": 9,
      "lessonId": "t9-ssh-phone",
      "question": {
        "en": "Preferred SSH login style long-term…",
        "es": "Estilo de login SSH preferido a largo plazo…"
      },
      "choices": [
        {
          "en": "Shared password on a sticky note",
          "es": "Contraseña compartida en un post-it"
        },
        {
          "en": "Keys over passwords",
          "es": "Claves sobre contraseñas"
        },
        {
          "en": "No authentication ever",
          "es": "Sin autenticación nunca"
        }
      ],
      "answer": 1
    }
  ],
  "10": [
    {
      "id": "bank-t10-what-git",
      "track": 10,
      "lessonId": "t10-what-git",
      "question": {
        "en": "Git’s main job is…",
        "es": "El trabajo principal de Git es…"
      },
      "choices": [
        {
          "en": "Stream movies",
          "es": "Transmitir películas"
        },
        {
          "en": "Track file history and checkpoints",
          "es": "Rastrear historial y puntos de archivos"
        },
        {
          "en": "Replace your keyboard",
          "es": "Reemplazar tu teclado"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Git is version control: commits are checkpoints you can compare and roll back to.",
        "es": "Git es control de versiones: los commits son puntos que puedes comparar y recuperar."
      }
    },
    {
      "id": "bank-t10-init-status",
      "track": 10,
      "lessonId": "t10-init-status",
      "question": {
        "en": "git status tells you…",
        "es": "git status te dice…"
      },
      "choices": [
        {
          "en": "Your Wi‑Fi password",
          "es": "Tu contraseña Wi‑Fi"
        },
        {
          "en": "What changed and what is staged",
          "es": "Qué cambió y qué está en stage"
        },
        {
          "en": "GPU temperature only",
          "es": "Solo temperatura de GPU"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "status summarizes branch, staged edits, unstaged edits, and untracked files.",
        "es": "status resume rama, cambios en stage, sin stage y archivos sin rastrear."
      }
    },
    {
      "id": "bank-t10-add-commit",
      "track": 10,
      "lessonId": "t10-add-commit",
      "question": {
        "en": "git add prepares files to be…",
        "es": "git add prepara archivos para ser…"
      },
      "choices": [
        {
          "en": "Deleted from GitHub forever automatically",
          "es": "Borrados de GitHub para siempre automáticamente"
        },
        {
          "en": "Included in the next commit",
          "es": "Incluidos en el próximo commit"
        },
        {
          "en": "Converted to wallpaper",
          "es": "Convertidos en fondo"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "The index (staging area) holds what will be snapshotted on the next commit.",
        "es": "El índice (staging) guarda lo que irá al siguiente commit."
      }
    },
    {
      "id": "bank-t10-branch",
      "track": 10,
      "lessonId": "t10-branch",
      "question": {
        "en": "A branch is useful to…",
        "es": "Una rama es útil para…"
      },
      "choices": [
        {
          "en": "Increase mouse DPI",
          "es": "Subir DPI del ratón"
        },
        {
          "en": "Isolate work from the main line",
          "es": "Aislar trabajo de la línea principal"
        },
        {
          "en": "Delete PATH permanently",
          "es": "Borrar PATH para siempre"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Branches point at commits; switching branches changes which line of history you extend.",
        "es": "Las ramas apuntan a commits; cambiar de rama cambia qué línea de historial extiendes."
      }
    },
    {
      "id": "bank-t10-remote",
      "track": 10,
      "lessonId": "t10-remote",
      "question": {
        "en": "git push typically…",
        "es": "git push típicamente…"
      },
      "choices": [
        {
          "en": "Formats your SSD",
          "es": "Formatea tu SSD"
        },
        {
          "en": "Sends your commits to a remote",
          "es": "Envía tus commits a un remoto"
        },
        {
          "en": "Changes keyboard layout only",
          "es": "Solo cambia el layout del teclado"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "push uploads local commits to a remote; pull downloads and merges remote work (often after fetch).",
        "es": "push sube commits locales al remoto; pull baja e integra trabajo remoto (a menudo tras fetch)."
      }
    },
    {
      "id": "bank-t10-clone",
      "track": 10,
      "lessonId": "t10-clone",
      "question": {
        "en": "git clone mainly…",
        "es": "git clone principalmente…"
      },
      "choices": [
        {
          "en": "Erases the remote repository",
          "es": "Borra el repositorio remoto"
        },
        {
          "en": "Changes your BIOS settings",
          "es": "Cambia la configuración del BIOS"
        },
        {
          "en": "Creates a local copy with history from a remote",
          "es": "Crea una copia local con historial desde un remoto"
        }
      ],
      "answer": 2,
      "explain": {
        "en": "clone fetches objects and checks out a working tree; it does not delete the server repo.",
        "es": "clone trae objetos y deja un working tree; no borra el repo del servidor."
      }
    },
    {
      "id": "bank-t10-log-diff",
      "track": 10,
      "lessonId": "t10-log-diff",
      "question": {
        "en": "git diff (no flags) usually shows…",
        "es": "git diff (sin flags) suele mostrar…"
      },
      "choices": [
        {
          "en": "Only remote branch names",
          "es": "Solo nombres de ramas remotas"
        },
        {
          "en": "Your monitor brightness curve",
          "es": "La curva de brillo del monitor"
        },
        {
          "en": "Changes in the working tree not yet staged",
          "es": "Cambios en el working tree aún sin stage"
        }
      ],
      "answer": 2,
      "explain": {
        "en": "Plain diff compares working files to the index (or HEAD when unstaged); --cached shows staged edits.",
        "es": "diff simple compara archivos de trabajo con el índice (o HEAD); --cached muestra lo en stage."
      }
    },
    {
      "id": "bank-t10-restore-revert",
      "track": 10,
      "lessonId": "t10-restore-revert",
      "question": {
        "en": "git restore file.txt without --staged mostly…",
        "es": "git restore file.txt sin --staged sobre todo…"
      },
      "choices": [
        {
          "en": "Deletes the remote named origin",
          "es": "Borra el remoto llamado origin"
        },
        {
          "en": "Reinstalls the Linux kernel",
          "es": "Reinstala el kernel de Linux"
        },
        {
          "en": "Replaces the working copy with the last staged/committed version",
          "es": "Reemplaza la copia de trabajo con la última versión en stage/commit"
        }
      ],
      "answer": 2,
      "explain": {
        "en": "restore rewinds your editor changes; revert is for undoing commits already in shared history.",
        "es": "restore rebobina cambios del editor; revert sirve para deshacer commits ya compartidos."
      }
    },
    {
      "id": "bank-t10-gitignore",
      "track": 10,
      "lessonId": "t10-gitignore",
      "question": {
        "en": "A tracked pattern in .gitignore means git add…",
        "es": "Un patrón en .gitignore significa que git add…"
      },
      "choices": [
        {
          "en": "Always uploads to the cloud instantly",
          "es": "Siempre sube a la nube al instante"
        },
        {
          "en": "Skips matching files unless you force-add",
          "es": "Omite archivos que coinciden salvo que forces add"
        },
        {
          "en": "Encrypts your monitor",
          "es": "Cifra tu monitor"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Ignored paths stay out of the index; use git add -f only when you truly intend to track them.",
        "es": "Las rutas ignoradas no entran al índice; usa git add -f solo si de verdad quieres rastrearlas."
      }
    },
    {
      "id": "bank-t10-merge-conflict",
      "track": 10,
      "lessonId": "t10-merge-conflict",
      "question": {
        "en": "After a merge conflict, your next safe step is usually…",
        "es": "Tras un conflicto de merge, tu siguiente paso seguro suele ser…"
      },
      "choices": [
        {
          "en": "Delete the .git folder",
          "es": "Borrar la carpeta .git"
        },
        {
          "en": "Power off the router",
          "es": "Apagar el router"
        },
        {
          "en": "Edit files to remove markers, git add, then commit",
          "es": "Editar archivos, quitar marcadores, git add y commit"
        }
      ],
      "answer": 2,
      "explain": {
        "en": "Resolve content, stage the fixed paths, and commit completes the merge.",
        "es": "Resuelve el contenido, pon en stage las rutas arregladas y el commit termina el merge."
      }
    }
  ],
  "11": [
    {
      "id": "bank-t11-ping",
      "track": 11,
      "lessonId": "t11-ping",
      "question": {
        "en": "ping is mainly used to…",
        "es": "ping se usa sobre todo para…"
      },
      "choices": [
        {
          "en": "Edit photos",
          "es": "Editar fotos"
        },
        {
          "en": "Check if a host responds on the network",
          "es": "Comprobar si un host responde en la red"
        },
        {
          "en": "Compile C++ only",
          "es": "Compilar solo C++"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-dns",
      "track": 11,
      "lessonId": "t11-dns",
      "question": {
        "en": "DNS maps…",
        "es": "DNS mapea…"
      },
      "choices": [
        {
          "en": "Fonts to colors",
          "es": "Fuentes a colores"
        },
        {
          "en": "Names to IP addresses",
          "es": "Nombres a direcciones IP"
        },
        {
          "en": "Mice to keyboards",
          "es": "Ratones a teclados"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-ipconfig",
      "track": 11,
      "lessonId": "t11-ipconfig",
      "question": {
        "en": "ipconfig / ip addr help you find…",
        "es": "ipconfig / ip addr te ayudan a encontrar…"
      },
      "choices": [
        {
          "en": "Steam achievements",
          "es": "Logros de Steam"
        },
        {
          "en": "This machine’s network addresses",
          "es": "Las direcciones de red de esta máquina"
        },
        {
          "en": "Font licenses",
          "es": "Licencias de fuentes"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-curl",
      "track": 11,
      "lessonId": "t11-curl",
      "question": {
        "en": "curl is commonly used for…",
        "es": "curl se usa comúnmente para…"
      },
      "choices": [
        {
          "en": "3D modeling only",
          "es": "Solo modelado 3D"
        },
        {
          "en": "HTTP requests from the terminal",
          "es": "Peticiones HTTP desde la terminal"
        },
        {
          "en": "Changing BIOS themes",
          "es": "Cambiar temas del BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-ports",
      "track": 11,
      "lessonId": "t11-ports",
      "question": {
        "en": "Port 443 is commonly…",
        "es": "El puerto 443 suele ser…"
      },
      "choices": [
        {
          "en": "Only printer ink",
          "es": "Solo tinta de impresora"
        },
        {
          "en": "HTTPS",
          "es": "HTTPS"
        },
        {
          "en": "A font weight",
          "es": "Un grosor de fuente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-traceroute",
      "track": 11,
      "lessonId": "t11-traceroute",
      "question": {
        "en": "traceroute helps you see…",
        "es": "traceroute te ayuda a ver…"
      },
      "choices": [
        {
          "en": "Only your CPU temperature",
          "es": "Solo la temperatura de tu CPU"
        },
        {
          "en": "Each router hop toward a host",
          "es": "Cada salto de router hacia un host"
        },
        {
          "en": "Git branch names",
          "es": "Nombres de ramas Git"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t11-wget",
      "track": 11,
      "lessonId": "t11-wget",
      "question": {
        "en": "wget is especially good for…",
        "es": "wget es especialmente bueno para…"
      },
      "choices": [
        {
          "en": "3D animation rendering",
          "es": "Render 3D"
        },
        {
          "en": "Simple file downloads on servers",
          "es": "Descargas simples de archivos en servidores"
        },
        {
          "en": "Changing file permissions only",
          "es": "Solo cambiar permisos"
        }
      ],
      "answer": 1
    }
  ],
  "12": [
    {
      "id": "bank-t12-what-ssh",
      "track": 12,
      "lessonId": "t12-what-ssh",
      "question": {
        "en": "SSH primarily provides…",
        "es": "SSH proporciona sobre todo…"
      },
      "choices": [
        {
          "en": "Wallpaper sync",
          "es": "Sincronización de fondos"
        },
        {
          "en": "Encrypted remote terminal access",
          "es": "Acceso remoto cifrado a la terminal"
        },
        {
          "en": "Font packaging",
          "es": "Empaquetado de fuentes"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-keys",
      "track": 12,
      "lessonId": "t12-keys",
      "question": {
        "en": "Which key must stay secret?",
        "es": "¿Qué clave debe quedar secreta?"
      },
      "choices": [
        {
          "en": "The public key only",
          "es": "Solo la clave pública"
        },
        {
          "en": "The private key",
          "es": "La clave privada"
        },
        {
          "en": "Neither key matters",
          "es": "Ninguna clave importa"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-config",
      "track": 12,
      "lessonId": "t12-config",
      "question": {
        "en": "~/.ssh/config is for…",
        "es": "~/.ssh/config sirve para…"
      },
      "choices": [
        {
          "en": "Storing wallpapers",
          "es": "Guardar fondos"
        },
        {
          "en": "Saving SSH connection shortcuts and options",
          "es": "Guardar atajos y opciones de conexión SSH"
        },
        {
          "en": "Compiling kernels only",
          "es": "Solo compilar kernels"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-scp",
      "track": 12,
      "lessonId": "t12-scp",
      "question": {
        "en": "scp transfers files using…",
        "es": "scp transfiere archivos usando…"
      },
      "choices": [
        {
          "en": "Unencrypted FTP only",
          "es": "Solo FTP sin cifrar"
        },
        {
          "en": "SSH as the transport",
          "es": "SSH como transporte"
        },
        {
          "en": "Bluetooth wallpaper sync",
          "es": "Sync de fondos por Bluetooth"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-exit",
      "track": 12,
      "lessonId": "t12-exit",
      "question": {
        "en": "Best way to leave SSH…",
        "es": "Mejor forma de dejar SSH…"
      },
      "choices": [
        {
          "en": "Unplug the ISP forever",
          "es": "Desconectar el ISP para siempre"
        },
        {
          "en": "exit / logout cleanly",
          "es": "exit / logout limpio"
        },
        {
          "en": "Delete PATH",
          "es": "Borrar PATH"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-sftp",
      "track": 12,
      "lessonId": "t12-sftp",
      "question": {
        "en": "SFTP differs from plain FTP because…",
        "es": "SFTP difiere de FTP simple porque…"
      },
      "choices": [
        {
          "en": "It only works on floppy disks",
          "es": "Solo funciona en disquetes"
        },
        {
          "en": "It rides inside SSH encryption",
          "es": "Viaja dentro del cifrado SSH"
        },
        {
          "en": "It disables passwords globally",
          "es": "Desactiva contraseñas globalmente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t12-forward",
      "track": 12,
      "lessonId": "t12-forward",
      "question": {
        "en": "ssh -L creates…",
        "es": "ssh -L crea…"
      },
      "choices": [
        {
          "en": "A new Linux kernel",
          "es": "Un kernel Linux nuevo"
        },
        {
          "en": "A local port tunnel through SSH",
          "es": "Un túnel de puerto local por SSH"
        },
        {
          "en": "A desktop wallpaper",
          "es": "Un fondo de escritorio"
        }
      ],
      "answer": 1
    }
  ],
  "13": [
    {
      "id": "bank-t13-list",
      "track": 13,
      "lessonId": "t13-list",
      "question": {
        "en": "Before stopping a process you should…",
        "es": "Antes de detener un proceso deberías…"
      },
      "choices": [
        {
          "en": "Kill every PID on the machine",
          "es": "Matar cada PID de la máquina"
        },
        {
          "en": "Identify it and understand what it is",
          "es": "Identificarlo y entender qué es"
        },
        {
          "en": "Delete System32",
          "es": "Borrar System32"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-stop",
      "track": 13,
      "lessonId": "t13-stop",
      "question": {
        "en": "Prefer first…",
        "es": "Prefiere primero…"
      },
      "choices": [
        {
          "en": "Format the disk",
          "es": "Formatear el disco"
        },
        {
          "en": "A graceful stop, then force if needed",
          "es": "Una parada elegante, luego fuerza si hace falta"
        },
        {
          "en": "Unplug the building power",
          "es": "Desenchufar la corriente del edificio"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-services",
      "track": 13,
      "lessonId": "t13-services",
      "question": {
        "en": "A service is typically…",
        "es": "Un servicio suele ser…"
      },
      "choices": [
        {
          "en": "A desktop sticker",
          "es": "Un sticker del escritorio"
        },
        {
          "en": "A background program managed by the OS",
          "es": "Un programa en segundo plano gestionado por el SO"
        },
        {
          "en": "A font file",
          "es": "Un archivo de fuente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-resources",
      "track": 13,
      "lessonId": "t13-resources",
      "question": {
        "en": "First instinct on a slow box…",
        "es": "Primer instinto en una caja lenta…"
      },
      "choices": [
        {
          "en": "Reinstall the OS immediately always",
          "es": "Reinstalar el SO siempre de inmediato"
        },
        {
          "en": "Check CPU / memory / disk evidence",
          "es": "Mirar evidencia de CPU / memoria / disco"
        },
        {
          "en": "Buy a new chair",
          "es": "Comprar una silla nueva"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-ports-listen",
      "track": 13,
      "lessonId": "t13-ports-listen",
      "question": {
        "en": "“Address already in use” often means…",
        "es": "“Address already in use” suele significar…"
      },
      "choices": [
        {
          "en": "Your mouse is unplugged",
          "es": "Tu ratón está desconectado"
        },
        {
          "en": "Another process is already listening on that port",
          "es": "Otro proceso ya escucha en ese puerto"
        },
        {
          "en": "Git deleted itself",
          "es": "Git se borró solo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-jobs",
      "track": 13,
      "lessonId": "t13-jobs",
      "question": {
        "en": "bg is used to…",
        "es": "bg se usa para…"
      },
      "choices": [
        {
          "en": "Delete your home directory",
          "es": "Borrar tu directorio home"
        },
        {
          "en": "Continue a suspended job in the background",
          "es": "Continuar un job suspendido en segundo plano"
        },
        {
          "en": "Change BIOS colors",
          "es": "Cambiar colores del BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t13-cron",
      "track": 13,
      "lessonId": "t13-cron",
      "question": {
        "en": "cron is for…",
        "es": "cron es para…"
      },
      "choices": [
        {
          "en": "Editing PNG images only",
          "es": "Solo editar imágenes PNG"
        },
        {
          "en": "Repeating commands on a schedule",
          "es": "Repetir comandos en un horario"
        },
        {
          "en": "Uninstalling the shell",
          "es": "Desinstalar el shell"
        }
      ],
      "answer": 1
    }
  ],
  "14": [
    {
      "id": "bank-t14-shebang",
      "track": 14,
      "lessonId": "t14-shebang",
      "question": {
        "en": "A shebang selects…",
        "es": "Un shebang selecciona…"
      },
      "choices": [
        {
          "en": "Your wallpaper",
          "es": "Tu fondo"
        },
        {
          "en": "Which interpreter runs the script",
          "es": "Qué intérprete ejecuta el script"
        },
        {
          "en": "GPU brand",
          "es": "Marca de GPU"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t14-chmod-x",
      "track": 14,
      "lessonId": "t14-chmod-x",
      "question": {
        "en": "chmod +x is commonly needed to…",
        "es": "chmod +x suele necesitarse para…"
      },
      "choices": [
        {
          "en": "Change the desktop theme",
          "es": "Cambiar el tema del escritorio"
        },
        {
          "en": "Allow running the script as a program",
          "es": "Permitir ejecutar el script como programa"
        },
        {
          "en": "Rename GitHub",
          "es": "Renombrar GitHub"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t14-vars",
      "track": 14,
      "lessonId": "t14-vars",
      "question": {
        "en": "In bash, prefer echoing…",
        "es": "En bash, prefieres hacer echo de…"
      },
      "choices": [
        {
          "en": "Unquoted expansions always",
          "es": "Expansiones sin comillas siempre"
        },
        {
          "en": "\"$NAME\" with quotes",
          "es": "\"$NAME\" con comillas"
        },
        {
          "en": "Nothing ever",
          "es": "Nada nunca"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t14-if",
      "track": 14,
      "lessonId": "t14-if",
      "question": {
        "en": "[ -f file ] checks…",
        "es": "[ -f file ] comprueba…"
      },
      "choices": [
        {
          "en": "GPU clock speed",
          "es": "Reloj de GPU"
        },
        {
          "en": "Whether a regular file exists",
          "es": "Si existe un archivo regular"
        },
        {
          "en": "Font kerning",
          "es": "Kerning de fuentes"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t14-loop",
      "track": 14,
      "lessonId": "t14-loop",
      "question": {
        "en": "A for-loop is for…",
        "es": "Un for sirve para…"
      },
      "choices": [
        {
          "en": "Changing only BIOS color",
          "es": "Cambiar solo el color del BIOS"
        },
        {
          "en": "Repeating work across a list",
          "es": "Repetir trabajo sobre una lista"
        },
        {
          "en": "Deleting PATH permanently",
          "es": "Borrar PATH para siempre"
        }
      ],
      "answer": 1
    }
  ],
  "15": [
    {
      "id": "bank-t15-ps1",
      "track": 15,
      "lessonId": "t15-ps1",
      "question": {
        "en": "Execution policy mainly affects…",
        "es": "La execution policy afecta sobre todo…"
      },
      "choices": [
        {
          "en": "Wallpaper brightness only",
          "es": "Solo brillo del fondo"
        },
        {
          "en": "Whether scripts are allowed to run",
          "es": "Si se permite ejecutar scripts"
        },
        {
          "en": "GPU fan curves",
          "es": "Curvas del ventilador GPU"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t15-params",
      "track": 15,
      "lessonId": "t15-params",
      "question": {
        "en": "Parameters help scripts…",
        "es": "Los parámetros ayudan a que los scripts…"
      },
      "choices": [
        {
          "en": "Change BIOS color",
          "es": "Cambien el color del BIOS"
        },
        {
          "en": "Accept inputs without rewriting code",
          "es": "Acepten entradas sin reescribir código"
        },
        {
          "en": "Delete Git history automatically always",
          "es": "Boren historial Git siempre automáticamente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t15-error",
      "track": 15,
      "lessonId": "t15-error",
      "question": {
        "en": "try/catch is for…",
        "es": "try/catch sirve para…"
      },
      "choices": [
        {
          "en": "Choosing wallpapers",
          "es": "Elegir fondos"
        },
        {
          "en": "Handling failures without crashing blindly",
          "es": "Manejar fallos sin crashear a ciegas"
        },
        {
          "en": "Renaming the kernel only",
          "es": "Solo renombrar el kernel"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t15-csv-report",
      "track": 15,
      "lessonId": "t15-csv-report",
      "question": {
        "en": "Export-Csv should receive…",
        "es": "Export-Csv debería recibir…"
      },
      "choices": [
        {
          "en": "Random wallpapers",
          "es": "Fondos al azar"
        },
        {
          "en": "Objects with properties",
          "es": "Objetos con propiedades"
        },
        {
          "en": "BIOS dumps only",
          "es": "Solo dumps de BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t15-scheduled",
      "track": 15,
      "lessonId": "t15-scheduled",
      "question": {
        "en": "Schedulers exist to…",
        "es": "Los programadores existen para…"
      },
      "choices": [
        {
          "en": "Change only mouse DPI",
          "es": "Cambiar solo DPI del ratón"
        },
        {
          "en": "Run work on a timetable without babysitting",
          "es": "Correr trabajo en horario sin cuidarlo"
        },
        {
          "en": "Delete SSH forever",
          "es": "Borrar SSH para siempre"
        }
      ],
      "answer": 1
    }
  ],
  "16": [
    {
      "id": "bank-t16-version",
      "track": 16,
      "lessonId": "t16-version",
      "question": {
        "en": "This track’s relationship to Python Pal…",
        "es": "Relación de este track con Python Pal…"
      },
      "choices": [
        {
          "en": "Replaces it entirely",
          "es": "Lo reemplaza por completo"
        },
        {
          "en": "Complements it from the terminal side",
          "es": "Lo complementa desde el lado terminal"
        },
        {
          "en": "Is unrelated to coding",
          "es": "No tiene relación con código"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t16-repl",
      "track": 16,
      "lessonId": "t16-repl",
      "question": {
        "en": "python -c is best for…",
        "es": "python -c es mejor para…"
      },
      "choices": [
        {
          "en": "Editing wallpapers",
          "es": "Editar fondos"
        },
        {
          "en": "Short one-off checks",
          "es": "Comprobaciones cortas de un tiro"
        },
        {
          "en": "Flashing BIOS",
          "es": "Flashear BIOS"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t16-run-py",
      "track": 16,
      "lessonId": "t16-run-py",
      "question": {
        "en": "Arguments to a script usually go…",
        "es": "Los argumentos a un script suelen ir…"
      },
      "choices": [
        {
          "en": "Inside the GPU",
          "es": "Dentro de la GPU"
        },
        {
          "en": "After the script filename",
          "es": "Después del nombre del script"
        },
        {
          "en": "Only in wallpapers",
          "es": "Solo en fondos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t16-pip-venv",
      "track": 16,
      "lessonId": "t16-pip-venv",
      "question": {
        "en": "venv exists to…",
        "es": "venv existe para…"
      },
      "choices": [
        {
          "en": "Change mouse color",
          "es": "Cambiar el color del ratón"
        },
        {
          "en": "Isolate project dependencies",
          "es": "Aislar dependencias del proyecto"
        },
        {
          "en": "Delete SSH keys automatically",
          "es": "Borrar claves SSH automáticamente"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t16-files",
      "track": 16,
      "lessonId": "t16-files",
      "question": {
        "en": "Before bulk file changes…",
        "es": "Antes de cambios masivos de archivos…"
      },
      "choices": [
        {
          "en": "Disable all logs forever",
          "es": "Desactiva todos los logs para siempre"
        },
        {
          "en": "Work on copies / have a backup plan",
          "es": "Trabaja en copias / ten plan de respaldo"
        },
        {
          "en": "Share private keys",
          "es": "Comparte claves privadas"
        }
      ],
      "answer": 1
    }
  ],
  "17": [
    {
      "id": "bank-t17-review",
      "track": 17,
      "lessonId": "t17-review",
      "question": {
        "en": "Best reaction to a random pasted command…",
        "es": "Mejor reacción a un comando pegado al azar…"
      },
      "choices": [
        {
          "en": "Run it twice faster",
          "es": "Correrlo dos veces más rápido"
        },
        {
          "en": "Read and understand before running",
          "es": "Leer y entender antes de ejecutar"
        },
        {
          "en": "Email your private key with it",
          "es": "Enviar tu clave privada con él"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t17-secrets",
      "track": 17,
      "lessonId": "t17-secrets",
      "question": {
        "en": "Private SSH keys should be…",
        "es": "Las claves SSH privadas deben…"
      },
      "choices": [
        {
          "en": "Posted in Discord for convenience",
          "es": "Publicarse en Discord por comodidad"
        },
        {
          "en": "Kept secret and tightly permissioned",
          "es": "Mantenerse secretas y con permisos estrictos"
        },
        {
          "en": "Committed to public GitHub",
          "es": "Hacerse commit a GitHub público"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t17-dangerous",
      "track": 17,
      "lessonId": "t17-dangerous",
      "question": {
        "en": "Safe delete order…",
        "es": "Orden seguro de borrado…"
      },
      "choices": [
        {
          "en": "Delete first, ask later",
          "es": "Borrar primero, preguntar después"
        },
        {
          "en": "List, confirm name, then delete",
          "es": "Listar, confirmar nombre, luego borrar"
        },
        {
          "en": "Disable backups then delete",
          "es": "Desactivar respaldos y luego borrar"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t17-trust",
      "track": 17,
      "lessonId": "t17-trust",
      "question": {
        "en": "When downloading tools, prefer…",
        "es": "Al descargar herramientas, prefiere…"
      },
      "choices": [
        {
          "en": "Random mirrored APK blogs",
          "es": "Blogs APK espejo al azar"
        },
        {
          "en": "Known managers / official publishers",
          "es": "Gestores conocidos / publicadores oficiales"
        },
        {
          "en": "Email attachments from strangers",
          "es": "Adjuntos de desconocidos"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t17-incident",
      "track": 17,
      "lessonId": "t17-incident",
      "question": {
        "en": "After a suspected compromise…",
        "es": "Tras un compromiso sospechado…"
      },
      "choices": [
        {
          "en": "Post private keys publicly for help",
          "es": "Publicar claves privadas para pedir ayuda"
        },
        {
          "en": "Contain, preserve evidence, rotate secrets",
          "es": "Contener, preservar evidencia, rotar secretos"
        },
        {
          "en": "Ignore it and hope",
          "es": "Ignorarlo y esperar"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t17-sandbox",
      "track": 17,
      "lessonId": "t17-sandbox",
      "question": {
        "en": "Before running unknown scripts you should…",
        "es": "Antes de scripts desconocidos deberías…"
      },
      "choices": [
        {
          "en": "Always use production first",
          "es": "Usar siempre producción primero"
        },
        {
          "en": "Use a sandbox with nothing critical to lose",
          "es": "Usar sandbox sin nada crítico que perder"
        },
        {
          "en": "Disable all backups",
          "es": "Desactivar todos los respaldos"
        }
      ],
      "answer": 1
    }
  ],
  "18": [
    {
      "id": "bank-t18-wt-workspace",
      "track": 18,
      "lessonId": "t18-wt-workspace",
      "question": {
        "en": "A good workspace starts with…",
        "es": "Un buen workspace empieza con…"
      },
      "choices": [
        {
          "en": "Deleting PATH",
          "es": "Borrar PATH"
        },
        {
          "en": "Clear profiles and knowing which shell you are in",
          "es": "Perfiles claros y saber en qué shell estás"
        },
        {
          "en": "Sharing private keys",
          "es": "Compartir claves privadas"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t18-github-site",
      "track": 18,
      "lessonId": "t18-github-site",
      "question": {
        "en": "Before enabling Pages you need…",
        "es": "Antes de activar Pages necesitas…"
      },
      "choices": [
        {
          "en": "A broken local history on purpose",
          "es": "Un historial local roto a propósito"
        },
        {
          "en": "Solid Git commits and a correct remote",
          "es": "Commits Git sólidos y un remoto correcto"
        },
        {
          "en": "Private keys in the repo",
          "es": "Claves privadas en el repo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t18-backup",
      "track": 18,
      "lessonId": "t18-backup",
      "question": {
        "en": "A backup is complete when…",
        "es": "Un respaldo está completo cuando…"
      },
      "choices": [
        {
          "en": "You intended to copy someday",
          "es": "Tenías la intención de copiar algún día"
        },
        {
          "en": "You can restore from a verified copy",
          "es": "Puedes restaurar desde una copia verificada"
        },
        {
          "en": "You deleted the original first",
          "es": "Borraste el original primero"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t18-diag",
      "track": 18,
      "lessonId": "t18-diag",
      "question": {
        "en": "A diagnostic report should include…",
        "es": "Un informe de diagnóstico debería incluir…"
      },
      "choices": [
        {
          "en": "Only vibes",
          "es": "Solo vibes"
        },
        {
          "en": "Evidence: identity, resources, connectivity",
          "es": "Evidencia: identidad, recursos, conectividad"
        },
        {
          "en": "Private keys in plaintext",
          "es": "Claves privadas en texto plano"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t18-final",
      "track": 18,
      "lessonId": "t18-final",
      "question": {
        "en": "Terminal Forge operator standard…",
        "es": "Estándar de operador Terminal Forge…"
      },
      "choices": [
        {
          "en": "Paste anything from the internet",
          "es": "Pegar cualquier cosa de internet"
        },
        {
          "en": "Know where you are, list first, change carefully, exit clean",
          "es": "Saber dónde estás, listar primero, cambiar con cuidado, salir limpio"
        },
        {
          "en": "Disable all safety checks",
          "es": "Desactivar todas las comprobaciones de seguridad"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t18-termux-env",
      "track": 18,
      "lessonId": "t18-termux-env",
      "question": {
        "en": "Termux capstone focuses on…",
        "es": "El capstone Termux se centra en…"
      },
      "choices": [
        {
          "en": "Overclocking the GPU",
          "es": "Overclock de la GPU"
        },
        {
          "en": "Safe mobile package + Git workflow",
          "es": "Flujo seguro de paquetes móvil + Git"
        },
        {
          "en": "Deleting system apps",
          "es": "Borrar apps del sistema"
        }
      ],
      "answer": 1
    }
  ],
  "19": [
    {
      "id": "bank-t19-stdout-redirect",
      "track": 19,
      "lessonId": "t19-stdout-redirect",
      "question": {
        "en": "What does >> do compared to >?",
        "es": "¿Qué hace >> comparado con >?"
      },
      "choices": [
        {
          "en": "Deletes the file twice as fast",
          "es": "Borra el archivo el doble de rápido"
        },
        {
          "en": "Appends to the file instead of replacing it",
          "es": "Añade al archivo en vez de reemplazarlo"
        },
        {
          "en": "Only works on folders",
          "es": "Solo funciona en carpetas"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "> truncates the target file; >> keeps existing bytes and adds new output at the end.",
        "es": "> trunca el archivo objetivo; >> conserva lo que había y añade la nueva salida al final."
      }
    },
    {
      "id": "bank-t19-stdin-redirect",
      "track": 19,
      "lessonId": "t19-stdin-redirect",
      "question": {
        "en": "The < redirect connects…",
        "es": "La redirección < conecta…"
      },
      "choices": [
        {
          "en": "Two monitors together",
          "es": "Dos monitores entre sí"
        },
        {
          "en": "A file into a command’s input",
          "es": "Un archivo a la entrada de un comando"
        },
        {
          "en": "Only USB devices",
          "es": "Solo dispositivos USB"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Stdin normally comes from the keyboard; < replaces that source with file contents.",
        "es": "Stdin suele venir del teclado; < sustituye esa fuente por el contenido del archivo."
      }
    },
    {
      "id": "bank-t19-stderr-redirect",
      "track": 19,
      "lessonId": "t19-stderr-redirect",
      "question": {
        "en": "File descriptor 2 usually means…",
        "es": "El descriptor de archivo 2 suele significar…"
      },
      "choices": [
        {
          "en": "A second hard drive only",
          "es": "Solo un segundo disco duro"
        },
        {
          "en": "Standard error (diagnostics)",
          "es": "Error estándar (diagnóstico)"
        },
        {
          "en": "Internet download speed",
          "es": "Velocidad de descarga de internet"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "0=stdin, 1=stdout, 2=stderr is the POSIX convention most shells follow.",
        "es": "0=stdin, 1=stdout, 2=stderr es la convención POSIX que siguen la mayoría de shells."
      }
    },
    {
      "id": "bank-t19-dev-null",
      "track": 19,
      "lessonId": "t19-dev-null",
      "question": {
        "en": "Why send stdout to /dev/null?",
        "es": "¿Por qué mandar stdout a /dev/null?"
      },
      "choices": [
        {
          "en": "To make files larger forever",
          "es": "Para hacer archivos más grandes para siempre"
        },
        {
          "en": "To discard output you do not need on screen",
          "es": "Descartar salida que no necesitas en pantalla"
        },
        {
          "en": "Because null means encrypt",
          "es": "Porque null significa cifrar"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "/dev/null accepts writes and throws them away — handy for noisy success messages.",
        "es": "/dev/null acepta escrituras y las tira — útil para mensajes de éxito ruidosos."
      }
    },
    {
      "id": "bank-t19-pipe-chains",
      "track": 19,
      "lessonId": "t19-pipe-chains",
      "question": {
        "en": "In a pipe chain, data flows…",
        "es": "En una cadena de pipes, los datos fluyen…"
      },
      "choices": [
        {
          "en": "Only from the last command to the first",
          "es": "Solo del último comando al primero"
        },
        {
          "en": "Left to right through each command",
          "es": "De izquierda a derecha por cada comando"
        },
        {
          "en": "Randomly between unrelated folders",
          "es": "Al azar entre carpetas sin relación"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Each stage reads what the previous stage printed — order matters for the final result.",
        "es": "Cada etapa lee lo que imprimió la anterior — el orden importa para el resultado final."
      }
    },
    {
      "id": "bank-t19-tee",
      "track": 19,
      "lessonId": "t19-tee",
      "question": {
        "en": "tee is useful when you want…",
        "es": "tee sirve cuando quieres…"
      },
      "choices": [
        {
          "en": "Only to delete both streams",
          "es": "Solo borrar ambos flujos"
        },
        {
          "en": "Output on screen and in a file at once",
          "es": "Salida en pantalla y en archivo a la vez"
        },
        {
          "en": "To rename every user on the system",
          "es": "Renombrar a cada usuario del sistema"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "tee is a T-junction for text — operators use it during long-running jobs.",
        "es": "tee es una T para texto — los operadores lo usan en trabajos largos."
      }
    },
    {
      "id": "bank-t19-logic-xargs",
      "track": 19,
      "lessonId": "t19-logic-xargs",
      "question": {
        "en": "When does cmd1 && cmd2 run cmd2?",
        "es": "¿Cuándo cmd1 && cmd2 ejecuta cmd2?"
      },
      "choices": [
        {
          "en": "Only when cmd1 exits with failure",
          "es": "Solo cuando cmd1 falla"
        },
        {
          "en": "Only when cmd1 exits successfully",
          "es": "Solo cuando cmd1 termina con éxito"
        },
        {
          "en": "Never — && is only decorative",
          "es": "Nunca — && es solo decorativo"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "&& is short-circuit AND: failure skips the rest so scripts fail fast.",
        "es": "&& es AND de cortocircuito: un fallo salta el resto para que el script falle rápido."
      }
    }
  ],
  "20": [
    {
      "id": "bank-t20-grep-flags",
      "track": 20,
      "lessonId": "t20-grep-flags",
      "question": {
        "en": "grep -i mainly changes…",
        "es": "grep -i cambia sobre todo…"
      },
      "choices": [
        {
          "en": "The color of the terminal font",
          "es": "El color de la fuente de la terminal"
        },
        {
          "en": "Whether letter case matters for the match",
          "es": "Si las mayúsculas importan en la coincidencia"
        },
        {
          "en": "Your CPU clock speed",
          "es": "La velocidad del reloj de la CPU"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "-i compares patterns without case sensitivity — Error matches error.",
        "es": "-i compara patrones sin distinguir mayúsculas — Error coincide con error."
      }
    },
    {
      "id": "bank-t20-grep-regex",
      "track": 20,
      "lessonId": "t20-grep-regex",
      "question": {
        "en": "In grep -E, the | inside quotes means…",
        "es": "En grep -E, el | entre comillas significa…"
      },
      "choices": [
        {
          "en": "A shell pipe to the next file",
          "es": "Un pipe del shell al siguiente archivo"
        },
        {
          "en": "Logical OR between patterns",
          "es": "OR lógico entre patrones"
        },
        {
          "en": "End of the command line",
          "es": "Fin de la línea de comando"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Quotes keep | for regex; unquoted | is parsed as a shell pipe operator.",
        "es": "Las comillas reservan | para regex; | sin comillas es el operador pipe del shell."
      }
    },
    {
      "id": "bank-t20-cut",
      "track": 20,
      "lessonId": "t20-cut",
      "question": {
        "en": "cut -f3 usually means…",
        "es": "cut -f3 suele significar…"
      },
      "choices": [
        {
          "en": "Delete three files",
          "es": "Borrar tres archivos"
        },
        {
          "en": "Output the third field per line",
          "es": "Sacar el tercer campo por línea"
        },
        {
          "en": "Change file permissions to 3",
          "es": "Cambiar permisos del archivo a 3"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Fields are numbered left to right after splitting on -d.",
        "es": "Los campos se numeran de izquierda a derecha tras dividir con -d."
      }
    },
    {
      "id": "bank-t20-sort-uniq",
      "track": 20,
      "lessonId": "t20-sort-uniq",
      "question": {
        "en": "Why pipe sort before uniq?",
        "es": "¿Por qué hacer pipe a sort antes de uniq?"
      },
      "choices": [
        {
          "en": "sort deletes all files in the folder",
          "es": "sort borra todos los archivos de la carpeta"
        },
        {
          "en": "uniq only removes duplicate lines that are next to each other",
          "es": "uniq solo quita líneas duplicadas que están juntas"
        },
        {
          "en": "uniq cannot read text files",
          "es": "uniq no puede leer archivos de texto"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Sorting groups equal lines together so uniq can collapse them.",
        "es": "Ordenar agrupa líneas iguales para que uniq pueda colapsarlas."
      }
    },
    {
      "id": "bank-t20-tr",
      "track": 20,
      "lessonId": "t20-tr",
      "question": {
        "en": "tr is primarily a…",
        "es": "tr es principalmente una…"
      },
      "choices": [
        {
          "en": "Tool to format hard disks",
          "es": "Herramienta para formatear discos"
        },
        {
          "en": "Character-level transform on a stream",
          "es": "Transformación a nivel carácter en un flujo"
        },
        {
          "en": "Graphical file manager",
          "es": "Gestor gráfico de archivos"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "tr works on bytes/characters streaming through stdin — not whole-field logic.",
        "es": "tr trabaja con bytes/caracteres que fluyen por stdin — no lógica de campos completos."
      }
    },
    {
      "id": "bank-t20-sed",
      "track": 20,
      "lessonId": "t20-sed",
      "question": {
        "en": "sed s/foo/bar/g on a line replaces…",
        "es": "sed s/foo/bar/g en una línea reemplaza…"
      },
      "choices": [
        {
          "en": "Only the first foo on that line",
          "es": "Solo el primer foo en esa línea"
        },
        {
          "en": "Every foo on that line",
          "es": "Cada foo en esa línea"
        },
        {
          "en": "Files in other directories only",
          "es": "Solo archivos en otros directorios"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Without g, only the first match per line changes; g is global on the line.",
        "es": "Sin g, solo cambia la primera coincidencia por línea; g es global en la línea."
      }
    },
    {
      "id": "bank-t20-awk",
      "track": 20,
      "lessonId": "t20-awk",
      "question": {
        "en": "In awk, $0 usually means…",
        "es": "En awk, $0 suele significar…"
      },
      "choices": [
        {
          "en": "The zeroth user account",
          "es": "La cuenta de usuario cero"
        },
        {
          "en": "The whole current line",
          "es": "Toda la línea actual"
        },
        {
          "en": "Nothing — $0 is invalid",
          "es": "Nada — $0 no es válido"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "$1 is field one, $0 is the entire input line — handy for debugging field splits.",
        "es": "$1 es el campo uno, $0 es la línea completa — útil para depurar divisiones de campos."
      }
    },
    {
      "id": "bank-t20-log-pipeline",
      "track": 20,
      "lessonId": "t20-log-pipeline",
      "question": {
        "en": "wc -l after grep counts…",
        "es": "wc -l después de grep cuenta…"
      },
      "choices": [
        {
          "en": "Only bytes in the filename",
          "es": "Solo bytes en el nombre del archivo"
        },
        {
          "en": "Lines that survived the filter",
          "es": "Líneas que pasaron el filtro"
        },
        {
          "en": "Users logged into SSH",
          "es": "Usuarios conectados por SSH"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "grep shrinks the stream; wc -l measures what grep printed — filtered line count.",
        "es": "grep reduce el flujo; wc -l mide lo que grep imprimió — conteo de líneas filtradas."
      }
    }
  ],
  "21": [
    {
      "id": "bank-t21-env",
      "track": 21,
      "lessonId": "t21-env",
      "question": {
        "en": "export is needed when you want…",
        "es": "export hace falta cuando quieres…"
      },
      "choices": [
        {
          "en": "The variable only inside your head",
          "es": "La variable solo en tu cabeza"
        },
        {
          "en": "Child processes to see the variable",
          "es": "Que los procesos hijos vean la variable"
        },
        {
          "en": "To uninstall the shell",
          "es": "Desinstalar el shell"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Without export, many shells keep a variable local to the current shell only.",
        "es": "Sin export, muchos shells guardan la variable solo en el shell actual."
      }
    },
    {
      "id": "bank-t21-path",
      "track": 21,
      "lessonId": "t21-path",
      "question": {
        "en": "When you type ls, the shell…",
        "es": "Cuando escribes ls, el shell…"
      },
      "choices": [
        {
          "en": "Always downloads ls from the cloud",
          "es": "Siempre descarga ls de la nube"
        },
        {
          "en": "Searches directories listed in PATH for an executable named ls",
          "es": "Busca en PATH un ejecutable llamado ls"
        },
        {
          "en": "Only looks in /tmp",
          "es": "Solo mira en /tmp"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "PATH is the ordered search path for bare command names.",
        "es": "PATH es la ruta de búsqueda ordenada para nombres de comando sin ruta."
      }
    },
    {
      "id": "bank-t21-which",
      "track": 21,
      "lessonId": "t21-which",
      "question": {
        "en": "Get-Command on Windows is closest to…",
        "es": "Get-Command en Windows se parece más a…"
      },
      "choices": [
        {
          "en": "rm -rf on Unix",
          "es": "rm -rf en Unix"
        },
        {
          "en": "which / command -v on Unix",
          "es": "which / command -v en Unix"
        },
        {
          "en": "Only formatting USB drives",
          "es": "Solo formatear memorias USB"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "All answer “what executable or alias resolves to this name?”",
        "es": "Todos responden “¿a qué ejecutable o alias resuelve este nombre?”"
      }
    },
    {
      "id": "bank-t21-profile",
      "track": 21,
      "lessonId": "t21-profile",
      "question": {
        "en": "Dotfiles like ~/.bashrc live…",
        "es": "Dotfiles como ~/.bashrc viven…"
      },
      "choices": [
        {
          "en": "Only on read-only CDs",
          "es": "Solo en CDs de solo lectura"
        },
        {
          "en": "In your home directory, often hidden",
          "es": "En tu directorio home, a menudo ocultos"
        },
        {
          "en": "Inside every binary you compile",
          "es": "Dentro de cada binario que compilas"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Leading . hides names from casual ls unless you use -a.",
        "es": "El punto inicial oculta nombres en ls casual salvo que uses -a."
      }
    },
    {
      "id": "bank-t21-aliases",
      "track": 21,
      "lessonId": "t21-aliases",
      "question": {
        "en": "Scripts should usually avoid aliases because…",
        "es": "Los scripts suelen evitar alias porque…"
      },
      "choices": [
        {
          "en": "Aliases double your RAM forever",
          "es": "Los alias duplican la RAM para siempre"
        },
        {
          "en": "Non-interactive shells may not define them",
          "es": "Los shells no interactivos puede que no los definan"
        },
        {
          "en": "Aliases only work on printers",
          "es": "Los alias solo funcionan en impresoras"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Aliases are a convenience for interactive sessions — scripts prefer full command names.",
        "es": "Los alias son comodidad en sesiones interactivas — los scripts prefieren nombres completos."
      }
    },
    {
      "id": "bank-t21-ps1",
      "track": 21,
      "lessonId": "t21-ps1",
      "question": {
        "en": "In bash PS1, \\w usually expands to…",
        "es": "En PS1 de bash, \\w suele expandirse a…"
      },
      "choices": [
        {
          "en": "The weather forecast",
          "es": "El pronóstico del tiempo"
        },
        {
          "en": "The current working directory",
          "es": "El directorio de trabajo actual"
        },
        {
          "en": "Week number only on Mars",
          "es": "Solo el número de semana en Marte"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "\\u user, \\h host short name, \\w cwd — common prompt building blocks.",
        "es": "\\u usuario, \\h nombre corto del host, \\w cwd — bloques típicos del prompt."
      }
    },
    {
      "id": "bank-t21-pwsh-profile",
      "track": 21,
      "lessonId": "t21-pwsh-profile",
      "question": {
        "en": "$PROFILE in PowerShell is mainly…",
        "es": "$PROFILE en PowerShell es principalmente…"
      },
      "choices": [
        {
          "en": "A list of every file on the PC",
          "es": "Una lista de cada archivo del PC"
        },
        {
          "en": "The path to your personal startup script",
          "es": "La ruta a tu script personal de inicio"
        },
        {
          "en": "A replacement for Task Manager",
          "es": "Un reemplazo del Administrador de tareas"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Edit that script to set prompts, aliases, and imports each time pwsh starts.",
        "es": "Edita ese script para fijar prompts, alias e imports cada vez que arranca pwsh."
      }
    }
  ],
  "22": [
    {
      "id": "bank-t22-tar",
      "track": 22,
      "lessonId": "t22-tar",
      "question": {
        "en": "tar -tf archive.tar mostly…",
        "es": "tar -tf archive.tar sobre todo…"
      },
      "choices": [
        {
          "en": "Encrypts with a new password",
          "es": "Cifra con una contraseña nueva"
        },
        {
          "en": "Lists contents without extracting",
          "es": "Lista el contenido sin extraer"
        },
        {
          "en": "Renames every file to .tar",
          "es": "Renombra cada archivo a .tar"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "-t is table of contents — inspect before you extract unknown archives.",
        "es": "-t es tabla de contenidos — inspecciona antes de extraer archivos desconocidos."
      }
    },
    {
      "id": "bank-t22-gzip",
      "track": 22,
      "lessonId": "t22-gzip",
      "question": {
        "en": "Compared to plain tar, tar -czf also…",
        "es": "Comparado con tar simple, tar -czf también…"
      },
      "choices": [
        {
          "en": "Deletes the source folder automatically",
          "es": "Borra la carpeta origen automáticamente"
        },
        {
          "en": "Compresses the archive with gzip",
          "es": "Comprime el archivo con gzip"
        },
        {
          "en": "Requires a GUI only",
          "es": "Requiere solo interfaz gráfica"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "-z tells tar to pipe through gzip — one file, smaller on disk.",
        "es": "-z indica a tar pasar por gzip — un archivo, más pequeño en disco."
      }
    },
    {
      "id": "bank-t22-zip",
      "track": 22,
      "lessonId": "t22-zip",
      "question": {
        "en": "zip -r is needed when…",
        "es": "zip -r hace falta cuando…"
      },
      "choices": [
        {
          "en": "You only compress one empty line of text",
          "es": "Solo comprimes una línea vacía"
        },
        {
          "en": "You want files inside subfolders included",
          "es": "Quieres incluir archivos en subcarpetas"
        },
        {
          "en": "You never want compression",
          "es": "Nunca quieres compresión"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "-r walks the directory tree so the archive mirrors the folder layout.",
        "es": "-r recorre el árbol de directorios para que el archivo refleje la estructura."
      }
    },
    {
      "id": "bank-t22-compress-archive",
      "track": 22,
      "lessonId": "t22-compress-archive",
      "question": {
        "en": "Expand-Archive does the opposite of…",
        "es": "Expand-Archive hace lo contrario de…"
      },
      "choices": [
        {
          "en": "Get-Host",
          "es": "Get-Host"
        },
        {
          "en": "Compress-Archive",
          "es": "Compress-Archive"
        },
        {
          "en": "Clear-Host only on Linux",
          "es": "Clear-Host solo en Linux"
        }
      ],
      "answer": 1,
      "explain": {
        "en": "Compress packs; Expand unpacks — same zip format Explorer understands.",
        "es": "Compress empaqueta; Expand desempaqueta — zip que Explorer entiende."
      }
    }
  ],
  "23": [
    {
      "id": "bank-t23-nano",
      "track": 23,
      "lessonId": "t23-nano",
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
    },
    {
      "id": "bank-t23-vim",
      "track": 23,
      "lessonId": "t23-vim",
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
    },
    {
      "id": "bank-t23-set-content",
      "track": 23,
      "lessonId": "t23-set-content",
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
  ],
  "24": [
    {
      "id": "bank-t24-df",
      "track": 24,
      "lessonId": "t24-df",
      "question": {
        "en": "df is mainly for…",
        "es": "df sirve sobre todo para…"
      },
      "choices": [
        {
          "en": "Printing stickers",
          "es": "Imprimir stickers"
        },
        {
          "en": "Seeing free space on mounted filesystems",
          "es": "Ver espacio libre en sistemas montados"
        },
        {
          "en": "Compiling shaders only",
          "es": "Solo compilar shaders"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t24-du",
      "track": 24,
      "lessonId": "t24-du",
      "question": {
        "en": "du helps you…",
        "es": "du te ayuda a…"
      },
      "choices": [
        {
          "en": "Rename fonts",
          "es": "Renombrar fuentes"
        },
        {
          "en": "Find which folders use the most space",
          "es": "Encontrar qué carpetas usan más espacio"
        },
        {
          "en": "Order pizza",
          "es": "Pedir pizza"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t24-mount",
      "track": 24,
      "lessonId": "t24-mount",
      "question": {
        "en": "A mount point is…",
        "es": "Un punto de montaje es…"
      },
      "choices": [
        {
          "en": "A keyboard shortcut",
          "es": "Un atajo de teclado"
        },
        {
          "en": "A directory where a filesystem is attached",
          "es": "Un directorio donde se adjunta un sistema de archivos"
        },
        {
          "en": "A wallpaper setting",
          "es": "Un ajuste de fondo"
        }
      ],
      "answer": 1
    },
    {
      "id": "bank-t24-lsblk",
      "track": 24,
      "lessonId": "t24-lsblk",
      "question": {
        "en": "lsblk shows…",
        "es": "lsblk muestra…"
      },
      "choices": [
        {
          "en": "Only Wi-Fi passwords",
          "es": "Solo contraseñas Wi-Fi"
        },
        {
          "en": "Disks, partitions, and mount points",
          "es": "Discos, particiones y puntos de montaje"
        },
        {
          "en": "Desktop themes only",
          "es": "Solo temas de escritorio"
        }
      ],
      "answer": 1
    }
  ],
  "25": [
    {
      "id": "bank-t25-identity",
      "track": 25,
      "lessonId": "t25-identity",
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
    },
    {
      "id": "bank-t25-users",
      "track": 25,
      "lessonId": "t25-users",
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
    },
    {
      "id": "bank-t25-groups",
      "track": 25,
      "lessonId": "t25-groups",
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
    },
    {
      "id": "bank-t25-sudo",
      "track": 25,
      "lessonId": "t25-sudo",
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
  ],
  "26": [
    {
      "id": "bank-t26-wsl-list",
      "track": 26,
      "lessonId": "t26-wsl-list",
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
    },
    {
      "id": "bank-t26-wsl-run",
      "track": 26,
      "lessonId": "t26-wsl-run",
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
    },
    {
      "id": "bank-t26-wsl-paths",
      "track": 26,
      "lessonId": "t26-wsl-paths",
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
  ]
};

export function bankQuestionsForTrack(trackId) {
  return ASSESSMENT_BANKS[trackId] || [];
}
