/** Track 20 — Text Processing (Tier 1 content audit) */
export const TRACK20 = [
  {
    id: "t20-grep-flags",
    track: 20,
    icon: "01",
    minutes: 11,
    xp: 55,
    title: {
      en: "grep options that matter",
      es: "Opciones de grep que importan"
    },
    subtitle: {
      en: "-i -v -n -c -R",
      es: "-i -v -n -c -R"
    },
    what: {
      en: "grep prints lines that match a pattern. Flags change behavior: -i ignores case, -v inverts (show non-matches), -n adds line numbers, -c counts matches, -R walks folders.",
      es: "grep imprime líneas que coinciden con un patrón. Los flags cambian el comportamiento: -i ignora mayúsculas, -v invierte (muestra lo que no coincide), -n añade números de línea, -c cuenta, -R recorre carpetas."
    },
    why: {
      en: "Real logs are messy — you need case-insensitive hunts and quick counts without opening huge files.",
      es: "Los logs reales son desordenados — necesitas búsquedas sin distinguir mayúsculas y conteos rápidos sin abrir archivos enormes."
    },
    where: {
      en: "GNU grep on Linux/Termux/WSL. PowerShell: Select-String with -CaseSensitive and -NotMatch analogs.",
      es: "GNU grep en Linux/Termux/WSL. PowerShell: Select-String con análogos -CaseSensitive y -NotMatch."
    },
    platforms: {
      windows: {
        en: "Select-String -Path app.log -Pattern error -CaseSensitive:$false",
        es: "Select-String -Path app.log -Pattern error -CaseSensitive:$false"
      },
      linux: {
        en: "grep -i error app.log",
        es: "grep -i error app.log"
      },
      termux: {
        en: "Same flags as Linux grep.",
        es: "Mismos flags que grep en Linux."
      }
    },
    breakdown: [
      {
        part: "-i",
        meaning: {
          en: "case-insensitive match",
          es: "coincidencia sin distinguir mayúsculas"
        }
      },
      {
        part: "-R",
        meaning: {
          en: "recurse into directories",
          es: "recorrer directorios"
        }
      },
      {
        part: "-v",
        meaning: {
          en: "invert — lines that do NOT match",
          es: "invertir — líneas que NO coinciden"
        }
      }
    ],
    example: "grep -R error .",
    expectedOutput: "./projects/app.log:error: disk",
    mistakes: [
      {
        en: "Grepping huge trees without narrowing path — slow and noisy.",
        es: "Hacer grep en árboles enormes sin acotar la ruta — lento y ruidoso."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Search recursively from here for lines containing error.",
        es: "Busca de forma recursiva desde aquí líneas que contengan error."
      },
      accept: [
        "grep -R error .",
        "grep -r error .",
        "grep -R \"error\" ."
      ],
      output: "./projects/app.log:error: disk",
      hint: {
        en: "grep -R error .",
        es: "grep -R error ."
      }
    },
    check: {
      question: {
        en: "grep -i mainly changes…",
        es: "grep -i cambia sobre todo…"
      },
      choices: [
        {
          en: "The color of the terminal font",
          es: "El color de la fuente de la terminal"
        },
        {
          en: "Whether letter case matters for the match",
          es: "Si las mayúsculas importan en la coincidencia"
        },
        {
          en: "Your CPU clock speed",
          es: "La velocidad del reloj de la CPU"
        }
      ],
      answer: 1,
      explain: {
        en: "-i compares patterns without case sensitivity — Error matches error.",
        es: "-i compara patrones sin distinguir mayúsculas — Error coincide con error."
      }
    }
  },
  {
    id: "t20-grep-regex",
    track: 20,
    icon: "02",
    minutes: 12,
    xp: 58,
    title: {
      en: "Extended regex with grep -E",
      es: "Regex extendida con grep -E"
    },
    subtitle: {
      en: "alternation and grouping",
      es: "alternancia y agrupación"
    },
    what: {
      en: "grep -E (egrep) uses extended regular expressions: | for “or”, () for grouping, + and ? for repeats. Handy for “error OR warn” in one pass.",
      es: "grep -E (egrep) usa expresiones regulares extendidas: | para “o”, () para agrupar, + y ? para repeticiones. Útil para “error O warn” en una pasada."
    },
    why: {
      en: "One precise pattern beats three separate greps when triaging alerts.",
      es: "Un patrón preciso vale más que tres greps separados al triagear alertas."
    },
    where: {
      en: "Linux/Termux/WSL with -E or egrep. PowerShell patterns differ slightly — test small samples first.",
      es: "Linux/Termux/WSL con -E o egrep. Los patrones de PowerShell difieren un poco — prueba muestras pequeñas primero."
    },
    platforms: {
      windows: {
        en: "Select-String -Pattern \"error|warn\" app.log",
        es: "Select-String -Pattern \"error|warn\" app.log"
      },
      linux: {
        en: "grep -E \"error|warn\" app.log",
        es: "grep -E \"error|warn\" app.log"
      },
      termux: {
        en: "Same -E as Linux.",
        es: "Mismo -E que en Linux."
      }
    },
    breakdown: [
      {
        part: "-E",
        meaning: {
          en: "extended regex syntax",
          es: "sintaxis regex extendida"
        }
      },
      {
        part: "error|warn",
        meaning: {
          en: "match either word",
          es: "coincidir cualquiera de las palabras"
        }
      }
    ],
    example: "grep -E \"error|warn\" app.log",
    expectedOutput: "error: disk\nerror: auth",
    mistakes: [
      {
        en: "Forgetting quotes so the shell eats your | before grep sees it.",
        es: "Olvidar comillas y que el shell se coma tu | antes de que grep lo vea."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "In app.log, show lines matching error OR warn using grep -E.",
        es: "En app.log, muestra líneas que coincidan con error O warn usando grep -E."
      },
      accept: [
        "grep -E \"error|warn\" app.log",
        "grep -E 'error|warn' app.log",
        "grep -E error|warn app.log"
      ],
      output: "error: disk\nerror: auth",
      hint: {
        en: "grep -E \"error|warn\" app.log",
        es: "grep -E \"error|warn\" app.log"
      }
    },
    check: {
      question: {
        en: "In grep -E, the | inside quotes means…",
        es: "En grep -E, el | entre comillas significa…"
      },
      choices: [
        {
          en: "A shell pipe to the next file",
          es: "Un pipe del shell al siguiente archivo"
        },
        {
          en: "Logical OR between patterns",
          es: "OR lógico entre patrones"
        },
        {
          en: "End of the command line",
          es: "Fin de la línea de comando"
        }
      ],
      answer: 1,
      explain: {
        en: "Quotes keep | for regex; unquoted | is parsed as a shell pipe operator.",
        es: "Las comillas reservan | para regex; | sin comillas es el operador pipe del shell."
      }
    }
  },
  {
    id: "t20-cut",
    track: 20,
    icon: "03",
    minutes: 10,
    xp: 50,
    title: {
      en: "Columns with cut",
      es: "Columnas con cut"
    },
    subtitle: {
      en: "-d delimiter -f fields",
      es: "-d delimitador -f campos"
    },
    what: {
      en: "cut slices columns from line-oriented text: -d sets the delimiter (often tab or comma) and -f picks field numbers.",
      es: "cut corta columnas de texto por líneas: -d pone el delimitador (a menudo tab o coma) y -f elige números de campo."
    },
    why: {
      en: "CSV, /etc/passwd shapes, and log fields become usable once you pull one column.",
      es: "CSV, formas tipo /etc/passwd y campos de log se vuelven útiles cuando sacas una columna."
    },
    where: {
      en: "GNU cut on Linux/Termux/WSL. PowerShell: Import-Csv or ForEach-Object split patterns.",
      es: "GNU cut en Linux/Termux/WSL. PowerShell: Import-Csv o patrones split con ForEach-Object."
    },
    platforms: {
      windows: {
        en: "(Get-Content data.csv)[0].Split(\",\")[0]",
        es: "(Get-Content data.csv)[0].Split(\",\")[0]"
      },
      linux: {
        en: "cut -d, -f1 data.csv",
        es: "cut -d, -f1 data.csv"
      },
      termux: {
        en: "Same cut as Linux.",
        es: "Mismo cut que en Linux."
      }
    },
    breakdown: [
      {
        part: "-d,",
        meaning: {
          en: "comma delimiter",
          es: "delimitador coma"
        }
      },
      {
        part: "-f1",
        meaning: {
          en: "first column only",
          es: "solo la primera columna"
        }
      }
    ],
    example: "cut -d, -f1 data.csv",
    expectedOutput: "name\njusti\n",
    mistakes: [
      {
        en: "Wrong delimiter — tabs vs commas change field numbers.",
        es: "Delimitador equivocado — tabs vs comas cambian los números de campo."
      }
    ],
    practice: {
      prompt: {
        en: "Type cut -d, -f1 data.csv to list the first column (lab accepts exact form).",
        es: "Escribe cut -d, -f1 data.csv para listar la primera columna (el lab acepta la forma exacta)."
      },
      accept: [
        "cut -d, -f1 data.csv",
        "cut -d \",\" -f1 data.csv"
      ],
      output: "name\njusti",
      hint: {
        en: "cut -d, -f1 data.csv",
        es: "cut -d, -f1 data.csv"
      }
    },
    check: {
      question: {
        en: "cut -f3 usually means…",
        es: "cut -f3 suele significar…"
      },
      choices: [
        {
          en: "Delete three files",
          es: "Borrar tres archivos"
        },
        {
          en: "Output the third field per line",
          es: "Sacar el tercer campo por línea"
        },
        {
          en: "Change file permissions to 3",
          es: "Cambiar permisos del archivo a 3"
        }
      ],
      answer: 1,
      explain: {
        en: "Fields are numbered left to right after splitting on -d.",
        es: "Los campos se numeran de izquierda a derecha tras dividir con -d."
      }
    }
  },
  {
    id: "t20-sort-uniq",
    track: 20,
    icon: "04",
    minutes: 11,
    xp: 55,
    title: {
      en: "Sort then dedupe",
      es: "Ordenar y quitar duplicados"
    },
    subtitle: {
      en: "sort · uniq -c",
      es: "sort · uniq -c"
    },
    what: {
      en: "sort orders lines. uniq removes adjacent duplicates — so you almost always sort first. uniq -c counts how many times each line appeared.",
      es: "sort ordena líneas. uniq quita duplicados adyacentes — casi siempre ordenas primero. uniq -c cuenta cuántas veces apareció cada línea."
    },
    why: {
      en: "“Top ten IPs” and “most common error strings” are sort | uniq -c | sort -nr patterns.",
      es: "“Top diez IP” y “cadenas de error más comunes” son patrones sort | uniq -c | sort -nr."
    },
    where: {
      en: "GNU sort/uniq on Linux family. PowerShell: Sort-Object and Group-Object.",
      es: "GNU sort/uniq en la familia Linux. PowerShell: Sort-Object y Group-Object."
    },
    platforms: {
      windows: {
        en: "Get-Content tags.txt | Group-Object | Sort-Object Count -Descending",
        es: "Get-Content tags.txt | Group-Object | Sort-Object Count -Descending"
      },
      linux: {
        en: "sort tags.txt | uniq -c | sort -nr",
        es: "sort tags.txt | uniq -c | sort -nr"
      },
      termux: {
        en: "Same sort/uniq pipeline.",
        es: "Mismo pipeline sort/uniq."
      }
    },
    breakdown: [
      {
        part: "sort",
        meaning: {
          en: "order lines",
          es: "ordenar líneas"
        }
      },
      {
        part: "uniq",
        meaning: {
          en: "collapse repeats on adjacent lines",
          es: "colapsar repeticiones en líneas adyacentes"
        }
      },
      {
        part: "-c",
        meaning: {
          en: "prefix with occurrence count",
          es: "prefijo con conteo de ocurrencias"
        }
      }
    ],
    example: "sort | uniq -c",
    expectedOutput: "      2 alpha\n      1 beta\n",
    mistakes: [
      {
        en: "Running uniq without sort first — duplicates separated by other lines remain.",
        es: "Ejecutar uniq sin sort antes — duplicados separados por otras líneas quedan."
      }
    ],
    practice: {
      prompt: {
        en: "Type sort tags.txt | uniq -c (sort before uniq so duplicates group).",
        es: "Escribe sort tags.txt | uniq -c (sort antes de uniq para agrupar duplicados)."
      },
      accept: [
        "sort tags.txt | uniq -c",
        "sort | uniq -c"
      ],
      output: "      2 alpha",
      hint: {
        en: "sort tags.txt | uniq -c",
        es: "sort tags.txt | uniq -c"
      }
    },
    check: {
      question: {
        en: "Why pipe sort before uniq?",
        es: "¿Por qué hacer pipe a sort antes de uniq?"
      },
      choices: [
        {
          en: "sort deletes all files in the folder",
          es: "sort borra todos los archivos de la carpeta"
        },
        {
          en: "uniq only removes duplicate lines that are next to each other",
          es: "uniq solo quita líneas duplicadas que están juntas"
        },
        {
          en: "uniq cannot read text files",
          es: "uniq no puede leer archivos de texto"
        }
      ],
      answer: 1,
      explain: {
        en: "Sorting groups equal lines together so uniq can collapse them.",
        es: "Ordenar agrupa líneas iguales para que uniq pueda colapsarlas."
      }
    }
  },
  {
    id: "t20-tr",
    track: 20,
    icon: "05",
    minutes: 10,
    xp: 50,
    title: {
      en: "Translate characters with tr",
      es: "Traducir caracteres con tr"
    },
    subtitle: {
      en: "squeeze and map chars",
      es: "comprimir y mapear caracteres"
    },
    what: {
      en: "tr reads stdin and maps or deletes characters: tr a-z A-Z uppercases letters; tr -d removes a set; tr -s squeezes repeated characters.",
      es: "tr lee stdin y mapea o borra caracteres: tr a-z A-Z pone mayúsculas; tr -d elimina un conjunto; tr -s comprime caracteres repetidos."
    },
    why: {
      en: "Quick normalization before awk or import — strip CR, collapse spaces, case fixes.",
      es: "Normalización rápida antes de awk o importar — quitar CR, colapsar espacios, arreglar mayúsculas."
    },
    where: {
      en: "GNU tr on Linux/Termux/WSL. PowerShell: -replace operators for similar jobs.",
      es: "GNU tr en Linux/Termux/WSL. PowerShell: operadores -replace para trabajos parecidos."
    },
    platforms: {
      windows: {
        en: "\"hello\".ToUpper()  or  -replace \"a\",\"A\"",
        es: "\"hello\".ToUpper()  o  -replace \"a\",\"A\""
      },
      linux: {
        en: "echo hello | tr a-z A-Z",
        es: "echo hello | tr a-z A-Z"
      },
      termux: {
        en: "Same tr as Linux.",
        es: "Mismo tr que en Linux."
      }
    },
    breakdown: [
      {
        part: "SET1 SET2",
        meaning: {
          en: "map chars from set1 to set2",
          es: "mapear caracteres del conjunto1 al 2"
        }
      },
      {
        part: "-d",
        meaning: {
          en: "delete characters in SET1",
          es: "borrar caracteres en SET1"
        }
      }
    ],
    example: "echo hello | tr a-z A-Z",
    expectedOutput: "HELLO\n",
    mistakes: [
      {
        en: "Sets must be the same length for simple mapping — check man tr for details.",
        es: "Los conjuntos deben tener la misma longitud para mapeo simple — revisa man tr."
      }
    ],
    practice: {
      prompt: {
        en: "Type echo hello | tr a-z A-Z (lab accepts this exact pipeline).",
        es: "Escribe echo hello | tr a-z A-Z (el lab acepta este pipeline exacto)."
      },
      accept: [
        "echo hello | tr a-z A-Z",
        "echo \"hello\" | tr a-z A-Z"
      ],
      output: "HELLO",
      hint: {
        en: "echo hello | tr a-z A-Z",
        es: "echo hello | tr a-z A-Z"
      }
    },
    check: {
      question: {
        en: "tr is primarily a…",
        es: "tr es principalmente una…"
      },
      choices: [
        {
          en: "Tool to format hard disks",
          es: "Herramienta para formatear discos"
        },
        {
          en: "Character-level transform on a stream",
          es: "Transformación a nivel carácter en un flujo"
        },
        {
          en: "Graphical file manager",
          es: "Gestor gráfico de archivos"
        }
      ],
      answer: 1,
      explain: {
        en: "tr works on bytes/characters streaming through stdin — not whole-field logic.",
        es: "tr trabaja con bytes/caracteres que fluyen por stdin — no lógica de campos completos."
      }
    }
  },
  {
    id: "t20-sed",
    track: 20,
    icon: "06",
    minutes: 12,
    xp: 58,
    title: {
      en: "Stream edits with sed",
      es: "Ediciones en flujo con sed"
    },
    subtitle: {
      en: "substitute s/old/new/",
      es: "sustituir s/viejo/nuevo/"
    },
    what: {
      en: "sed applies editing commands to each line of input. s/pattern/replacement/ is the classic search-and-replace on streams — often paired with files or pipes.",
      es: "sed aplica comandos de edición a cada línea de entrada. s/patrón/reemplazo/ es el buscar-y-reemplazar clásico en flujos — a menudo con archivos o pipes."
    },
    why: {
      en: "Config tweaks and log masking happen in scripts without opening an editor.",
      es: "Ajustes de config y enmascarar logs ocurren en scripts sin abrir un editor."
    },
    where: {
      en: "GNU sed on Linux/Termux/WSL. macOS sed differs slightly — test on your box.",
      es: "GNU sed en Linux/Termux/WSL. sed en macOS difiere un poco — prueba en tu máquina."
    },
    platforms: {
      windows: {
        en: "(Get-Content f.txt) -replace \"old\",\"new\"",
        es: "(Get-Content f.txt) -replace \"viejo\",\"nuevo\""
      },
      linux: {
        en: "sed 's/error/warn/' app.log",
        es: "sed 's/error/warn/' app.log"
      },
      termux: {
        en: "Same sed basics as Linux.",
        es: "Mismas bases sed que Linux."
      }
    },
    breakdown: [
      {
        part: "s///",
        meaning: {
          en: "substitute first match per line",
          es: "sustituir primera coincidencia por línea"
        }
      },
      {
        part: "g",
        meaning: {
          en: "global — all matches on the line",
          es: "global — todas las coincidencias en la línea"
        }
      }
    ],
    example: "sed 's/error/warn/' app.log",
    expectedOutput: "warn: disk\nwarn: auth\nok line\n",
    mistakes: [
      {
        en: "Forgetting delimiters — pick a delimiter that does not appear in your pattern.",
        es: "Olvidar delimitadores — elige uno que no aparezca en tu patrón."
      }
    ],
    practice: {
      prompt: {
        en: "Type sed 's/error/warn/' app.log (substitute error → warn).",
        es: "Escribe sed 's/error/warn/' app.log (sustituir error → warn)."
      },
      accept: [
        "sed 's/error/warn/' app.log",
        "sed \"s/error/warn/\" app.log"
      ],
      output: "warn: disk",
      hint: {
        en: "sed 's/error/warn/' app.log",
        es: "sed 's/error/warn/' app.log"
      }
    },
    check: {
      question: {
        en: "sed s/foo/bar/g on a line replaces…",
        es: "sed s/foo/bar/g en una línea reemplaza…"
      },
      choices: [
        {
          en: "Only the first foo on that line",
          es: "Solo el primer foo en esa línea"
        },
        {
          en: "Every foo on that line",
          es: "Cada foo en esa línea"
        },
        {
          en: "Files in other directories only",
          es: "Solo archivos en otros directorios"
        }
      ],
      answer: 1,
      explain: {
        en: "Without g, only the first match per line changes; g is global on the line.",
        es: "Sin g, solo cambia la primera coincidencia por línea; g es global en la línea."
      }
    }
  },
  {
    id: "t20-awk",
    track: 20,
    icon: "07",
    minutes: 12,
    xp: 60,
    title: {
      en: "Awk for columns and sums",
      es: "Awk para columnas y sumas"
    },
    subtitle: {
      en: "print $1 · simple math",
      es: "print $1 · matemática simple"
    },
    what: {
      en: "awk treats each line as fields ($1, $2, …) with whitespace default. print $3 shows the third field; patterns and END blocks enable quick reports.",
      es: "awk trata cada línea como campos ($1, $2, …) con espacios por defecto. print $3 muestra el tercer campo; patrones y bloques END permiten informes rápidos."
    },
    why: {
      en: "When cut is not enough, awk adds conditions and totals — classic for logs and TSV.",
      es: "Cuando cut no basta, awk añade condiciones y totales — clásico para logs y TSV."
    },
    where: {
      en: "gawk/mawk on Linux/Termux/WSL. PowerShell often uses Import-Csv instead.",
      es: "gawk/mawk en Linux/Termux/WSL. PowerShell suele usar Import-Csv."
    },
    platforms: {
      windows: {
        en: "Import-Csv data.tsv | ForEach-Object { $_.Column1 }",
        es: "Import-Csv data.tsv | ForEach-Object { $_.Column1 }"
      },
      linux: {
        en: "awk '{print $1}' data.txt",
        es: "awk '{print $1}' data.txt"
      },
      termux: {
        en: "Same awk field idea.",
        es: "Misma idea de campos awk."
      }
    },
    breakdown: [
      {
        part: "$1",
        meaning: {
          en: "first whitespace-separated field",
          es: "primer campo separado por espacios"
        }
      },
      {
        part: "print",
        meaning: {
          en: "emit fields or text",
          es: "emitir campos o texto"
        }
      }
    ],
    example: "awk '{print $1}' notes.txt",
    expectedOutput: "alpha\nbeta\n",
    mistakes: [
      {
        en: "Quoting the awk program wrong — single quotes protect $ from the shell.",
        es: "Comillas mal en el programa awk — las simples protegen $ del shell."
      }
    ],
    practice: {
      prompt: {
        en: "Type awk '{print $1}' notes.txt to print the first field of each line.",
        es: "Escribe awk '{print $1}' notes.txt para imprimir el primer campo de cada línea."
      },
      accept: [
        "awk '{print $1}' notes.txt",
        "awk \"{print \\$1}\" notes.txt"
      ],
      output: "alpha\nbeta\n",
      hint: {
        en: "awk '{print $1}' notes.txt",
        es: "awk '{print $1}' notes.txt"
      }
    },
    check: {
      question: {
        en: "In awk, $0 usually means…",
        es: "En awk, $0 suele significar…"
      },
      choices: [
        {
          en: "The zeroth user account",
          es: "La cuenta de usuario cero"
        },
        {
          en: "The whole current line",
          es: "Toda la línea actual"
        },
        {
          en: "Nothing — $0 is invalid",
          es: "Nada — $0 no es válido"
        }
      ],
      answer: 1,
      explain: {
        en: "$1 is field one, $0 is the entire input line — handy for debugging field splits.",
        es: "$1 es el campo uno, $0 es la línea completa — útil para depurar divisiones de campos."
      }
    }
  },
  {
    id: "t20-log-pipeline",
    track: 20,
    icon: "08",
    minutes: 13,
    xp: 62,
    title: {
      en: "Log analysis pipeline",
      es: "Pipeline de análisis de logs"
    },
    subtitle: {
      en: "grep · wc · sort",
      es: "grep · wc · sort"
    },
    what: {
      en: "Combine tools: read a log, filter lines, count or sort results. Example: how many error lines — grep error file | wc -l.",
      es: "Combina herramientas: lee un log, filtra líneas, cuenta u ordena. Ejemplo: cuántas líneas con error — grep error archivo | wc -l."
    },
    why: {
      en: "On-call work is pipelines, not memorizing one mega-command.",
      es: "El trabajo on-call son pipelines, no memorizar un mega-comando."
    },
    where: {
      en: "Every Unix ops desk. Windows: mix Select-String, Measure-Object, Sort-Object.",
      es: "Todo escritorio ops Unix. Windows: mezcla Select-String, Measure-Object, Sort-Object."
    },
    platforms: {
      windows: {
        en: "(Select-String -Path app.log -Pattern error).Count",
        es: "(Select-String -Path app.log -Pattern error).Count"
      },
      linux: {
        en: "grep error app.log | wc -l",
        es: "grep error app.log | wc -l"
      },
      termux: {
        en: "Same pipeline habits.",
        es: "Mismos hábitos de pipeline."
      }
    },
    breakdown: [
      {
        part: "grep error",
        meaning: {
          en: "keep matching lines",
          es: "conservar líneas que coinciden"
        }
      },
      {
        part: "wc -l",
        meaning: {
          en: "count lines",
          es: "contar líneas"
        }
      }
    ],
    example: "grep error app.log | wc -l",
    expectedOutput: "2\n",
    mistakes: [
      {
        en: "Counting lines before filtering — know whether you want total lines or error lines only.",
        es: "Contar líneas antes de filtrar — sabe si quieres total de líneas o solo errores."
      }
    ],
    practice: {
      mode: "shell",
      prompt: {
        en: "Count how many lines in app.log contain error (grep and wc -l).",
        es: "Cuenta cuántas líneas de app.log contienen error (grep y wc -l)."
      },
      accept: [
        "grep error app.log | wc -l",
        "grep -i error app.log | wc -l"
      ],
      output: "2\n",
      hint: {
        en: "grep error app.log | wc -l",
        es: "grep error app.log | wc -l"
      }
    },
    check: {
      question: {
        en: "wc -l after grep counts…",
        es: "wc -l después de grep cuenta…"
      },
      choices: [
        {
          en: "Only bytes in the filename",
          es: "Solo bytes en el nombre del archivo"
        },
        {
          en: "Lines that survived the filter",
          es: "Líneas que pasaron el filtro"
        },
        {
          en: "Users logged into SSH",
          es: "Usuarios conectados por SSH"
        }
      ],
      answer: 1,
      explain: {
        en: "grep shrinks the stream; wc -l measures what grep printed — filtered line count.",
        es: "grep reduce el flujo; wc -l mide lo que grep imprimió — conteo de líneas filtradas."
      }
    }
  }
];
