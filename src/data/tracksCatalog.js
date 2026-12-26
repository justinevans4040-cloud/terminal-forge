/**
 * Full curriculum catalog — source of truth aligns with
 * store-submission/copy/PRODUCT_DESCRIPTION.md (18+ tier-1 tracks).
 *
 * status:
 *   live      — lessons exist and are playable
 *   locked    — blueprint only (no lessons yet)
 */

/** @typedef {{ en: string, es: string }} Bi */

/**
 * @typedef {object} TrackMeta
 * @property {number} id
 * @property {string} icon
 * @property {'live'|'locked'} status
 * @property {Bi} title
 * @property {Bi} desc
 * @property {Bi[]} modules  — bible module list (always present)
 * @property {string[]} [commands] — representative commands
 */

/** @type {TrackMeta[]} */
export const TRACKS = [
  {
    id: 1,
    icon: '01',
    status: 'live',
    title: { en: 'Terminal Foundations', es: 'Fundamentos de terminal' },
    desc: {
      en: 'What this window is, how to read it, get help, and stay safe.',
      es: 'Qué es esta ventana, cómo leerla, pedir ayuda y estar seguro.',
    },
    modules: [
      { en: 'What a terminal is', es: 'Qué es una terminal' },
      { en: 'Shells and interpreters', es: 'Shells e intérpretes' },
      { en: 'Reading the waiting line', es: 'Leer la línea que espera' },
      { en: 'Commands, options, arguments', es: 'Comandos, opciones, argumentos' },
      { en: 'History, Tab, clear, help', es: 'Historial, Tab, limpiar, ayuda' },
      { en: 'Stop and close sessions safely', es: 'Detener y cerrar sesiones con seguridad' },
    ],
  },
  {
    id: 2,
    icon: '02',
    status: 'live',
    title: { en: 'Navigation and Paths', es: 'Navegación y rutas' },
    desc: {
      en: 'Find folders, jump around, and know where you are.',
      es: 'Encuentra carpetas, salta entre ellas y sabe dónde estás.',
    },
    modules: [
      { en: 'pwd / working directory', es: 'pwd / directorio de trabajo' },
      { en: 'ls / dir listing', es: 'ls / listar con dir' },
      { en: 'cd, .., ~, absolute paths', es: 'cd, .., ~, rutas absolutas' },
      { en: 'Drive letters and mounts', es: 'Letras de unidad y montajes' },
      { en: 'Paths with spaces', es: 'Rutas con espacios' },
    ],
    commands: ['pwd', 'cd', 'ls', 'dir', 'Get-Location', 'Get-ChildItem'],
  },
  {
    id: 3,
    icon: '03',
    status: 'live',
    title: { en: 'Files and Folders', es: 'Archivos y carpetas' },
    desc: {
      en: 'Create, copy, move, and clean up without fear.',
      es: 'Crea, copia, mueve y ordena sin miedo.',
    },
    modules: [
      { en: 'mkdir / touch', es: 'mkdir / touch' },
      { en: 'Copy, move, rename', es: 'Copiar, mover, renombrar' },
      { en: 'Delete carefully', es: 'Borrar con cuidado' },
      { en: 'Verify after changes', es: 'Verificar después de cambios' },
    ],
    commands: ['mkdir', 'touch', 'cp', 'copy', 'mv', 'rm', 'del'],
  },
  {
    id: 4,
    icon: '04',
    status: 'live',
    title: { en: 'Searching and Text Processing', es: 'Búsqueda y texto' },
    desc: {
      en: 'Find files and text, then shape output with pipes.',
      es: 'Encuentra archivos y texto, y da forma a la salida con pipes.',
    },
    modules: [
      { en: 'Search by filename', es: 'Buscar por nombre de archivo' },
      { en: 'Search inside files', es: 'Buscar dentro de archivos' },
      { en: 'Pipes connect commands', es: 'Los pipes unen comandos' },
      { en: 'head / tail / Get-Content slices', es: 'head / tail / rebanadas de Get-Content' },
      { en: 'sort and uniq', es: 'sort y uniq' },
      { en: 'Count with wc / Measure-Object', es: 'Contar con wc / Measure-Object' },
    ],
    commands: ['find', 'grep', 'Select-String', 'findstr', 'head', 'tail', 'sort', 'uniq', 'wc'],
  },
  {
    id: 5,
    icon: '05',
    status: 'live',
    title: { en: 'Permissions and Ownership', es: 'Permisos y propiedad' },
    desc: {
      en: 'Who can read, write, run — and when not to use sudo.',
      es: 'Quién puede leer, escribir, ejecutar — y cuándo no usar sudo.',
    },
    modules: [
      { en: 'Why permissions exist', es: 'Por qué existen los permisos' },
      { en: 'rwx and numeric modes', es: 'rwx y modos numéricos' },
      { en: 'chmod / chown / sudo', es: 'chmod / chown / sudo' },
      { en: 'Windows ACL / icacls / Get-Acl', es: 'ACL de Windows / icacls / Get-Acl' },
      { en: 'Termux storage permissions', es: 'Permisos de almacenamiento Termux' },
      { en: 'Octal chmod and directory x bit', es: 'chmod octal y bit x en directorios' },
      { en: 'chown, chgrp, umask', es: 'chown, chgrp, umask' },
    ],
    commands: ['chmod', 'chown', 'sudo', 'Get-Acl', 'Set-Acl', 'icacls'],
  },
  {
    id: 6,
    icon: '06',
    status: 'live',
    title: { en: 'Package and Software Management', es: 'Paquetes y software' },
    desc: {
      en: 'Install, update, and recover tools with package managers.',
      es: 'Instala, actualiza y recupera herramientas con gestores de paquetes.',
    },
    modules: [
      { en: 'Repositories and trust', es: 'Repositorios y confianza' },
      { en: 'winget / apt / Termux pkg', es: 'winget / apt / Termux pkg' },
      { en: 'pip / npm / PowerShell modules', es: 'pip / npm / módulos PowerShell' },
      { en: 'Broken installs and cleanup', es: 'Instalaciones rotas y limpieza' },
    ],
  },
  {
    id: 7,
    icon: '07',
    status: 'live',
    title: { en: 'Windows Terminal and PowerShell', es: 'Windows Terminal y PowerShell' },
    desc: {
      en: 'Profiles, objects, pipelines, and real Windows automation.',
      es: 'Perfiles, objetos, pipelines y automatización real en Windows.',
    },
    modules: [
      { en: 'Windows Terminal profiles', es: 'Perfiles de Windows Terminal' },
      { en: 'Verb-Noun discovery', es: 'Descubrimiento Verb-Noun' },
      { en: 'Objects vs text', es: 'Objetos vs texto' },
      { en: 'Select / filter / sort / CSV / JSON', es: 'Select / filtrar / ordenar / CSV / JSON' },
      { en: 'Scripts and profiles', es: 'Scripts y perfiles' },
    ],
  },
  {
    id: 8,
    icon: '08',
    status: 'live',
    title: { en: 'Linux Essentials', es: 'Esenciales de Linux' },
    desc: {
      en: 'Filesystem, users, processes, logs, and day-one Linux ops.',
      es: 'Sistema de archivos, usuarios, procesos, logs y ops básicas de Linux.',
    },
    modules: [
      { en: 'Filesystem layout', es: 'Estructura del sistema de archivos' },
      { en: 'Users and groups', es: 'Usuarios y grupos' },
      { en: 'Processes and services', es: 'Procesos y servicios' },
      { en: 'Logs and troubleshooting', es: 'Logs y diagnóstico' },
    ],
  },
  {
    id: 9,
    icon: '09',
    status: 'live',
    title: { en: 'Termux and Android Terminal', es: 'Termux y terminal Android' },
    desc: {
      en: 'A real Linux-style toolkit on your phone — setup through Git/Python.',
      es: 'Un kit estilo Linux en el teléfono — de instalación a Git/Python.',
    },
    modules: [
      { en: 'Safe install and updates', es: 'Instalación segura y actualizaciones' },
      { en: 'Storage access', es: 'Acceso al almacenamiento' },
      { en: 'Git / Python / OpenSSH on phone', es: 'Git / Python / OpenSSH en el teléfono' },
      { en: 'SSH and Termux API', es: 'SSH y Termux API' },
    ],
  },
  {
    id: 10,
    icon: '10',
    status: 'live',
    title: { en: 'Git and GitHub', es: 'Git y GitHub' },
    desc: {
      en: 'Version control, branches, remotes, and recovery from mistakes.',
      es: 'Control de versiones, ramas, remotos y recuperación de errores.',
    },
    modules: [
      { en: 'Init, clone, status', es: 'Init, clone, status' },
      { en: 'Stage, commit, history, diff', es: 'Stage, commit, historial, diff' },
      { en: 'Branches, merge, conflicts', es: 'Ramas, merge, conflictos' },
      { en: 'Push / pull / GitHub auth', es: 'Push / pull / auth de GitHub' },
      { en: 'Pages, .gitignore, undo safely', es: 'Pages, .gitignore, deshacer con seguridad' },
    ],
  },
  {
    id: 11,
    icon: '11',
    status: 'live',
    title: { en: 'Networking Fundamentals', es: 'Fundamentos de red' },
    desc: {
      en: 'IP, DNS, ports, connectivity checks, and HTTP basics.',
      es: 'IP, DNS, puertos, comprobaciones de conexión y bases de HTTP.',
    },
    modules: [
      { en: 'IP and hostnames', es: 'IP y nombres de host' },
      { en: 'ping / DNS / traceroute', es: 'ping / DNS / traceroute' },
      { en: 'Ports and listeners', es: 'Puertos y listeners' },
      { en: 'curl / wget / Test-NetConnection', es: 'curl / wget / Test-NetConnection' },
    ],
    commands: ['ping', 'ipconfig', 'nslookup', 'tracert', 'curl', 'wget', 'Test-NetConnection'],
  },
  {
    id: 12,
    icon: '12',
    status: 'live',
    title: { en: 'SSH and Remote Access', es: 'SSH y acceso remoto' },
    desc: {
      en: 'Keys, config, SCP/SFTP, and closing connections cleanly.',
      es: 'Claves, config, SCP/SFTP y cerrar conexiones bien.',
    },
    modules: [
      { en: 'What SSH does', es: 'Qué hace SSH' },
      { en: 'Password vs keys', es: 'Contraseña vs claves' },
      { en: 'ssh config and aliases', es: 'ssh config y alias' },
      { en: 'SCP / SFTP / port forwarding', es: 'SCP / SFTP / reenvío de puertos' },
    ],
  },
  {
    id: 13,
    icon: '13',
    status: 'live',
    title: { en: 'Processes, Services, Monitoring', es: 'Procesos, servicios, monitoreo' },
    desc: {
      en: 'PIDs, stop/force-stop, CPU/memory, services, and frozen apps.',
      es: 'PIDs, detener/forzar, CPU/memoria, servicios y apps congeladas.',
    },
    modules: [
      { en: 'List and stop processes', es: 'Listar y detener procesos' },
      { en: 'CPU / memory / storage', es: 'CPU / memoria / almacenamiento' },
      { en: 'Services and startup', es: 'Servicios e inicio' },
      { en: 'Logs and performance', es: 'Logs y rendimiento' },
    ],
  },
  {
    id: 14,
    icon: '14',
    status: 'live',
    title: { en: 'Bash Scripting', es: 'Scripts en Bash' },
    desc: {
      en: 'From shebang to loops, functions, and real utility scripts.',
      es: 'Del shebang a bucles, funciones y scripts de utilidad reales.',
    },
    modules: [
      { en: 'Scripts and shebang', es: 'Scripts y shebang' },
      { en: 'Variables, conditions, loops', es: 'Variables, condiciones, bucles' },
      { en: 'Functions and args', es: 'Funciones y argumentos' },
      { en: 'Backup / organizer projects', es: 'Proyectos de respaldo / organizador' },
    ],
  },
  {
    id: 15,
    icon: '15',
    status: 'live',
    title: { en: 'PowerShell Automation', es: 'Automatización PowerShell' },
    desc: {
      en: 'Scripts, objects, REST, scheduled jobs, support toolkits.',
      es: 'Scripts, objetos, REST, trabajos programados, kits de soporte.',
    },
    modules: [
      { en: 'Script structure and parameters', es: 'Estructura de scripts y parámetros' },
      { en: 'Pipeline and objects', es: 'Pipeline y objetos' },
      { en: 'CSV / JSON / REST', es: 'CSV / JSON / REST' },
      { en: 'Scheduled automation projects', es: 'Proyectos de automatización programada' },
    ],
  },
  {
    id: 16,
    icon: '16',
    status: 'live',
    title: { en: 'Python Through the Terminal', es: 'Python desde la terminal' },
    desc: {
      en: 'Run Python, venvs, files, HTTP — complements Python Pal, does not replace it.',
      es: 'Ejecutar Python, venvs, archivos, HTTP — complementa Python Pal, no lo reemplaza.',
    },
    modules: [
      { en: 'python / versions / REPL', es: 'python / versiones / REPL' },
      { en: '.py files and args', es: 'Archivos .py y argumentos' },
      { en: 'pip and venvs', es: 'pip y venvs' },
      { en: 'File / CSV / JSON / HTTP utilities', es: 'Utilidades de archivos / CSV / JSON / HTTP' },
    ],
  },
  {
    id: 17,
    icon: '17',
    status: 'live',
    title: { en: 'Security and Safe Terminal Use', es: 'Seguridad y uso seguro' },
    desc: {
      en: 'Risk review, credentials, trusted sources, and incident basics.',
      es: 'Revisión de riesgo, credenciales, fuentes confiables y bases de incidente.',
    },
    modules: [
      { en: 'Review before you run', es: 'Revisar antes de ejecutar' },
      { en: 'Secrets and SSH keys', es: 'Secretos y claves SSH' },
      { en: 'Dangerous deletion patterns', es: 'Patrones peligrosos de borrado' },
      { en: 'Safe test environments', es: 'Entornos de prueba seguros' },
    ],
  },
  {
    id: 18,
    icon: '18',
    status: 'live',
    title: { en: 'Capstone Projects', es: 'Proyectos capstone' },
    desc: {
      en: 'Multi-skill missions: workspace, GitHub site, backup, diagnostics, final operator run.',
      es: 'Misiones multi-habilidad: workspace, sitio GitHub, respaldo, diagnóstico, misión final.',
    },
    modules: [
      { en: 'Windows Terminal workspace', es: 'Workspace de Windows Terminal' },
      { en: 'Termux development environment', es: 'Entorno de desarrollo Termux' },
      { en: 'GitHub-hosted website', es: 'Sitio alojado en GitHub' },
      { en: 'Automated backup system', es: 'Sistema de respaldo automatizado' },
      { en: 'Final operator mission', es: 'Misión final de operador' },
    ],
  },
  {
    id: 19,
    icon: '19',
    status: 'live',
    title: { en: 'Redirection and Pipes', es: 'Redirección y pipes' },
    desc: {
      en: 'stdout/stderr redirects, /dev/null, pipe chains, tee, xargs, and conditional && || ;',
      es: 'Redirección stdout/stderr, /dev/null, cadenas de pipes, tee, xargs y && || ; condicionales.',
    },
    modules: [
      { en: '> and >> to files', es: '> y >> a archivos' },
      { en: '< stdin from files', es: '< stdin desde archivos' },
      { en: '2> and 2>&1 stderr', es: '2> y 2>&1 stderr' },
      { en: '/dev/null discard', es: 'Descartar con /dev/null' },
      { en: 'Multi-stage pipes', es: 'Pipes de varias etapas' },
      { en: 'tee dual output', es: 'Salida doble con tee' },
      { en: '&& || ; and xargs', es: '&& || ; y xargs' },
    ],
    commands: ['>', '>>', '<', '2>', '|', 'tee', 'xargs', '&&', '||'],
  },
  {
    id: 20,
    icon: '20',
    status: 'live',
    title: { en: 'Text Processing', es: 'Procesamiento de texto' },
    desc: {
      en: 'grep flags and regex, cut, sort/uniq, tr, sed, awk, and log pipelines.',
      es: 'Flags y regex de grep, cut, sort/uniq, tr, sed, awk y pipelines de logs.',
    },
    modules: [
      { en: 'grep flags', es: 'Flags de grep' },
      { en: 'grep -E regex', es: 'grep -E regex' },
      { en: 'cut columns', es: 'Columnas con cut' },
      { en: 'sort and uniq -c', es: 'sort y uniq -c' },
      { en: 'tr transforms', es: 'Transformaciones con tr' },
      { en: 'sed substitutions', es: 'Sustituciones con sed' },
      { en: 'awk fields', es: 'Campos con awk' },
      { en: 'Log analysis pipes', es: 'Pipes de análisis de logs' },
    ],
    commands: ['grep', 'cut', 'sort', 'uniq', 'tr', 'sed', 'awk', 'wc'],
  },
  {
    id: 21,
    icon: '21',
    status: 'live',
    title: { en: 'Environment and Shell Config', es: 'Entorno y configuración del shell' },
    desc: {
      en: 'env, PATH, which, profiles, aliases, PS1, and PowerShell $PROFILE.',
      es: 'env, PATH, which, perfiles, alias, PS1 y $PROFILE de PowerShell.',
    },
    modules: [
      { en: 'Environment variables', es: 'Variables de entorno' },
      { en: 'PATH search order', es: 'Orden de búsqueda PATH' },
      { en: 'which / command -v', es: 'which / command -v' },
      { en: '.bashrc / .profile', es: '.bashrc / .profile' },
      { en: 'Aliases', es: 'Alias' },
      { en: 'PS1 prompt', es: 'Prompt PS1' },
      { en: 'PowerShell $PROFILE', es: '$PROFILE de PowerShell' },
    ],
    commands: ['env', 'export', 'echo $PATH', 'which', 'alias', 'umask'],
  },
  {
    id: 22,
    icon: '22',
    status: 'live',
    title: { en: 'Archives and Compression', es: 'Archivos y compresión' },
    desc: {
      en: 'tar, gzip, zip, and Compress-Archive for backups and handoffs.',
      es: 'tar, gzip, zip y Compress-Archive para respaldos y entregas.',
    },
    modules: [
      { en: 'tar create/extract', es: 'tar crear/extraer' },
      { en: 'gzip and tar.gz', es: 'gzip y tar.gz' },
      { en: 'zip / unzip', es: 'zip / unzip' },
      { en: 'Compress-Archive', es: 'Compress-Archive' },
    ],
    commands: ['tar', 'gzip', 'zip', 'Compress-Archive', 'Expand-Archive'],
  },
  {
    id: 23,
    icon: '23',
    status: 'live',
    title: { en: 'Terminal Editors', es: 'Editores en terminal' },
    desc: {
      en: 'nano, vim survival, and PowerShell Set-Content for quick file edits.',
      es: 'nano, supervivencia en vim y Set-Content en PowerShell para edits rápidos.',
    },
    modules: [
      { en: 'nano basics', es: 'Bases de nano' },
      { en: 'vim modes and :wq', es: 'Modos vim y :wq' },
      { en: 'Set-Content on Windows', es: 'Set-Content en Windows' },
    ],
    commands: ['nano', 'vim', 'Set-Content'],
  },
  {
    id: 24,
    icon: '24',
    status: 'live',
    title: { en: 'Disks and Mounts', es: 'Discos y montajes' },
    desc: {
      en: 'df, du, mount points, and block devices — know before the disk is full.',
      es: 'df, du, puntos de montaje y dispositivos de bloque — antes de que el disco se llene.',
    },
    modules: [
      { en: 'df free space', es: 'Espacio libre con df' },
      { en: 'du folder usage', es: 'Uso por carpeta con du' },
      { en: 'mount / umount', es: 'mount / umount' },
      { en: 'lsblk and volumes', es: 'lsblk y volúmenes' },
    ],
    commands: ['df', 'du', 'mount', 'lsblk', 'Get-Volume'],
  },
  {
    id: 25,
    icon: '25',
    status: 'live',
    title: { en: 'Users and Groups', es: 'Usuarios y grupos' },
    desc: {
      en: 'Identity, accounts, groups, and sudo — who is allowed to do what.',
      es: 'Identidad, cuentas, grupos y sudo — quién puede hacer qué.',
    },
    modules: [
      { en: 'whoami / id', es: 'whoami / id' },
      { en: 'User accounts', es: 'Cuentas de usuario' },
      { en: 'Groups and membership', es: 'Grupos y membresía' },
      { en: 'sudo elevation', es: 'Elevación con sudo' },
    ],
    commands: ['whoami', 'id', 'groups', 'sudo'],
  },
  {
    id: 26,
    icon: '26',
    status: 'live',
    title: { en: 'WSL Integration', es: 'Integración WSL' },
    desc: {
      en: 'List distros, run Linux from Windows, and survive mixed paths.',
      es: 'Lista distros, corre Linux desde Windows y sobrevive rutas mezcladas.',
    },
    modules: [
      { en: 'wsl -l -v', es: 'wsl -l -v' },
      { en: 'One-shot wsl commands', es: 'Comandos wsl de un tiro' },
      { en: '/mnt/c path interop', es: 'Interop de rutas /mnt/c' },
    ],
    commands: ['wsl', 'wsl -l -v', 'wsl -e'],
  },
  {
    id: 27,
    icon: '27',
    status: 'live',
    title: { en: 'Multiplexers & shortcuts', es: 'Multiplexores y atajos' },
    desc: {
      en: 'tmux, screen, Ctrl+L/C/R/Z, and job control — work fast without losing sessions.',
      es: 'tmux, screen, Ctrl+L/C/R/Z y control de trabajos — trabaja rápido sin perder sesiones.',
    },
    modules: [
      { en: 'tmux sessions and panes', es: 'Sesiones y paneles tmux' },
      { en: 'GNU screen basics', es: 'Bases de GNU screen' },
      { en: 'Clear and interrupt keys', es: 'Teclas limpiar e interrumpir' },
      { en: 'History search', es: 'Búsqueda en historial' },
    ],
    commands: ['tmux', 'screen', 'clear', 'jobs', 'history'],
  },
];

/** Learning modes from the product bible */
export const LEARNING_MODES = [
  { id: 'lessons', status: 'live', title: { en: 'Guided lessons', es: 'Lecciones guiadas' } },
  { id: 'symbols', status: 'live', title: { en: 'Symbol index', es: 'Índice de símbolos' } },
  {
    id: 'reference',
    status: 'live',
    title: { en: 'Command reference', es: 'Referencia de comandos' },
  },
  {
    id: 'challenges',
    status: 'live',
    title: { en: 'Challenge mode', es: 'Modo desafío' },
  },
  {
    id: 'troubleshoot',
    status: 'live',
    title: { en: 'Troubleshooting', es: 'Diagnóstico de errores' },
  },
  {
    id: 'projects',
    status: 'live',
    title: { en: 'Projects', es: 'Proyectos' },
  },
  {
    id: 'scenarios',
    status: 'live',
    title: { en: 'Scenario missions', es: 'Misiones escenario' },
  },
  {
    id: 'assessments',
    status: 'live',
    title: { en: 'Assessments', es: 'Evaluaciones' },
  },
  {
    id: 'recovery',
    status: 'live',
    title: { en: 'Recovery & safety', es: 'Recuperación y seguridad' },
  },
];
