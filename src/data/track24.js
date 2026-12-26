/** Track 24 — Disks and Mounts (Tier 2 content audit) */
export const TRACK24 = [
  {
    "id": "t24-df",
    "track": 24,
    "icon": "01",
    "minutes": 9,
    "xp": 50,
    "title": {
      "en": "Disk free at a glance",
      "es": "Espacio libre de un vistazo"
    },
    "subtitle": {
      "en": "df -h",
      "es": "df -h"
    },
    "what": {
      "en": "df reports how full each mounted filesystem is — available and used space in human units.",
      "es": "df informa qué tan lleno está cada sistema de archivos montado — espacio libre y usado en unidades legibles."
    },
    "why": {
      "en": "“Disk full” errors often show up here first before apps mysteriously fail.",
      "es": "Los errores de “disco lleno” suelen verse aquí primero antes de que las apps fallen sin razón aparente."
    },
    "where": {
      "en": "df on Linux/macOS/WSL; Get-PSDrive or wmic on Windows.",
      "es": "df en Linux/macOS/WSL; Get-PSDrive o wmic en Windows."
    },
    "platforms": {
      "windows": {
        "en": "Get-PSDrive -PSProvider FileSystem",
        "es": "Get-PSDrive -PSProvider FileSystem"
      },
      "linux": {
        "en": "df -h",
        "es": "df -h"
      },
      "termux": {
        "en": "df -h",
        "es": "df -h"
      }
    },
    "breakdown": [
      {
        "part": "df",
        "meaning": {
          "en": "disk free summary",
          "es": "resumen de espacio en disco"
        }
      },
      {
        "part": "-h",
        "meaning": {
          "en": "human sizes (G, M)",
          "es": "tamaños legibles (G, M)"
        }
      }
    ],
    "example": "df -h",
    "expectedOutput": "Filesystem      Size  Used Avail Use% Mounted on",
    "mistakes": [
      {
        "en": "Ignoring 100% on / or C: until writes fail",
        "es": "Ignorar 100% en / o C: hasta que fallen escrituras"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Show filesystem usage with df -h",
        "es": "Muestra uso de sistemas de archivos con df -h"
      },
      "accept": [
        "df -h",
        "df -h /",
        {
          "cmd": "Get-PSDrive -PSProvider FileSystem",
          "note": {
            "en": "PowerShell drive view.",
            "es": "Vista de unidades en PowerShell."
          }
        }
      ],
      "output": "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        48G   12G   34G  26% /",
      "hint": {
        "en": "df -h",
        "es": "df -h"
      }
    },
    "check": {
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
    }
  },
  {
    "id": "t24-du",
    "track": 24,
    "icon": "02",
    "minutes": 10,
    "xp": 55,
    "title": {
      "en": "What is eating disk?",
      "es": "¿Qué se come el disco?"
    },
    "subtitle": {
      "en": "du -sh",
      "es": "du -sh"
    },
    "what": {
      "en": "du totals disk usage per folder so you can find giant logs or caches.",
      "es": "du suma el uso de disco por carpeta para encontrar logs o cachés gigantes."
    },
    "why": {
      "en": "df says you are full; du tells you which folder is the hog.",
      "es": "df dice que estás lleno; du dice qué carpeta es la voraz."
    },
    "where": {
      "en": "du on Unix; PowerShell measure commands for folders.",
      "es": "du en Unix; comandos de medida en carpetas en PowerShell."
    },
    "platforms": {
      "windows": {
        "en": "Get-ChildItem -Recurse | Measure-Object -Property Length -Sum",
        "es": "Get-ChildItem -Recurse | Measure-Object -Property Length -Sum"
      },
      "linux": {
        "en": "du -sh *",
        "es": "du -sh *"
      },
      "termux": {
        "en": "du -sh ~",
        "es": "du -sh ~"
      }
    },
    "breakdown": [
      {
        "part": "du",
        "meaning": {
          "en": "disk usage per path",
          "es": "uso de disco por ruta"
        }
      },
      {
        "part": "-s -h",
        "meaning": {
          "en": "summary, human sizes",
          "es": "resumen, tamaños legibles"
        }
      }
    ],
    "example": "du -sh projects",
    "expectedOutput": "128M\tprojects",
    "mistakes": [
      {
        "en": "Running du on / as root without narrowing first",
        "es": "Ejecutar du en / como root sin acotar primero"
      }
    ],
    "practice": {
      "prompt": {
        "en": "Summarize the projects folder size (du -sh projects).",
        "es": "Resume el tamaño de projects (du -sh projects)."
      },
      "accept": [
        "du -sh projects",
        "du -sh ./projects"
      ],
      "output": "128M\tprojects",
      "hint": {
        "en": "du -sh projects",
        "es": "du -sh projects"
      }
    },
    "check": {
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
    }
  },
  {
    "id": "t24-mount",
    "track": 24,
    "icon": "03",
    "minutes": 11,
    "xp": 55,
    "title": {
      "en": "Mounts connect storage",
      "es": "Los montajes conectan almacenamiento"
    },
    "subtitle": {
      "en": "mount / umount",
      "es": "mount / umount"
    },
    "what": {
      "en": "mount attaches a device or image to a directory; umount detaches it safely.",
      "es": "mount une un dispositivo o imagen a un directorio; umount lo desconecta con seguridad."
    },
    "why": {
      "en": "USB drives, network shares, and WSL disks all show up as mount points in df.",
      "es": "USB, recursos de red y discos WSL aparecen como puntos de montaje en df."
    },
    "where": {
      "en": "Linux mount; Windows assigns drive letters; WSL mounts under /mnt.",
      "es": "mount en Linux; Windows asigna letras; WSL monta bajo /mnt."
    },
    "platforms": {
      "windows": {
        "en": "mountvol   # list volumes (admin)",
        "es": "mountvol   # listar volúmenes (admin)"
      },
      "linux": {
        "en": "mount | column -t",
        "es": "mount | column -t"
      },
      "termux": {
        "en": "termux-setup-storage  # grants shared storage",
        "es": "termux-setup-storage  # concede almacenamiento compartido"
      }
    },
    "breakdown": [
      {
        "part": "mount",
        "meaning": {
          "en": "attach filesystem to a path",
          "es": "unir sistema de archivos a una ruta"
        }
      },
      {
        "part": "/mnt/c",
        "meaning": {
          "en": "example WSL Windows disk",
          "es": "ejemplo disco Windows en WSL"
        }
      }
    ],
    "example": "mount | head",
    "expectedOutput": "/dev/sda1 on / type ext4 (rw,relatime)",
    "mistakes": [
      {
        "en": "umount while files are busy — causes I/O errors",
        "es": "umount con archivos en uso — provoca errores de E/S"
      }
    ],
    "practice": {
      "prompt": {
        "en": "List active mounts (mount, lab shows first lines).",
        "es": "Lista montajes activos (mount, el lab muestra primeras líneas)."
      },
      "accept": [
        "mount",
        "mount | head",
        "findmnt"
      ],
      "output": "/dev/sda1 on / type ext4 (rw,relatime)\nproc on /proc type proc (rw,nosuid,nodev,noexec,relatime)",
      "hint": {
        "en": "mount",
        "es": "mount"
      }
    },
    "check": {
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
    }
  },
  {
    "id": "t24-lsblk",
    "track": 24,
    "icon": "04",
    "minutes": 10,
    "xp": 50,
    "title": {
      "en": "Block devices overview",
      "es": "Vista de dispositivos de bloque"
    },
    "subtitle": {
      "en": "lsblk / Get-Volume",
      "es": "lsblk / Get-Volume"
    },
    "what": {
      "en": "lsblk lists disks and partitions as a tree; Windows uses Get-Volume for similar visibility.",
      "es": "lsblk lista discos y particiones en árbol; Windows usa Get-Volume para visibilidad similar."
    },
    "why": {
      "en": "Before resizing or imaging a disk you need the device name — not a guess.",
      "es": "Antes de redimensionar o clonar un disco necesitas el nombre del dispositivo — no adivinar."
    },
    "where": {
      "en": "lsblk, blkid on Linux; Get-Disk/Get-Volume on Windows.",
      "es": "lsblk, blkid en Linux; Get-Disk/Get-Volume en Windows."
    },
    "platforms": {
      "windows": {
        "en": "Get-Volume",
        "es": "Get-Volume"
      },
      "linux": {
        "en": "lsblk",
        "es": "lsblk"
      },
      "termux": {
        "en": "lsblk if available; otherwise df -h",
        "es": "lsblk si existe; si no df -h"
      }
    },
    "breakdown": [
      {
        "part": "NAME",
        "meaning": {
          "en": "device node like sda1",
          "es": "nodo como sda1"
        }
      },
      {
        "part": "MOUNTPOINT",
        "meaning": {
          "en": "where it is mounted",
          "es": "dónde está montado"
        }
      }
    ],
    "example": "lsblk",
    "expectedOutput": "NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT\nsda      8:0    0   50G  0 disk",
    "mistakes": [
      {
        "en": "Formatting /dev/sda thinking it was a USB stick without checking lsblk",
        "es": "Formatear /dev/sda creyendo que era USB sin revisar lsblk"
      }
    ],
    "practice": {
      "prompt": {
        "en": "List block devices with lsblk (or Get-Volume).",
        "es": "Lista dispositivos de bloque con lsblk (o Get-Volume)."
      },
      "accept": [
        "lsblk",
        "Get-Volume",
        "Get-Disk"
      ],
      "output": "NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT\nsda      8:0    0   50G  0 disk\n└─sda1   8:1    0   48G  0 part /",
      "hint": {
        "en": "lsblk",
        "es": "lsblk"
      }
    },
    "check": {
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
  }
];
