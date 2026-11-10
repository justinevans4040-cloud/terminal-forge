/** Track 13 — Processes, Services, Monitoring (product bible) */
export const TRACK13 = [
  {
    id: 't13-list',
    track: 13,
    icon: '01',
    minutes: 8,
    xp: 45,
    title: { en: 'List processes', es: 'Listar procesos' },
    subtitle: { en: 'ps / Get-Process', es: 'ps / Get-Process' },
    what: {
      en: 'See what is running and which PID owns it before you stop anything.',
      es: 'Mira qué corre y qué PID lo posee antes de detener nada.',
    },
    why: {
      en: 'Support starts with visibility, not kill -9.',
      es: 'El soporte empieza con visibilidad, no con kill -9.',
    },
    where: {
      en: 'Linux ps; Windows Get-Process / Task Manager.',
      es: 'ps en Linux; Get-Process / Administrador de tareas en Windows.',
    },
    platforms: {
      windows: { en: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10', es: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10' },
      linux: { en: 'ps aux | head', es: 'ps aux | head' },
      termux: { en: 'ps aux | head', es: 'ps aux | head' },
    },
    breakdown: [
      { part: 'Get-Process', meaning: { en: 'list Windows processes', es: 'listar procesos de Windows' } },
      { part: 'ps aux', meaning: { en: 'list Linux processes', es: 'listar procesos Linux' } },
    ],
    example: 'Get-Process',
    expectedOutput: 'Handles NPM(K) PM(K) WS(K) CPU(s) Id ProcessName',
    mistakes: [{ en: 'Sorting after Format-List and losing object power.', es: 'Ordenar tras Format-List y perder poder de objetos.' }],
    practice: {
      prompt: { en: 'List processes (Get-Process or ps aux).', es: 'Lista procesos (Get-Process o ps aux).' },
      accept: ['Get-Process', 'ps aux', 'ps -ef'],
      output: 'Handles NPM(K) PM(K) WS(K) CPU(s) Id ProcessName',
      hint: { en: 'Get-Process', es: 'Get-Process' },
    },
    check: {
      question: { en: 'Before stopping a process you should…', es: 'Antes de detener un proceso deberías…' },
      choices: [
        { en: 'Identify it and understand what it is', es: 'Identificarlo y entender qué es' },
        { en: 'Kill every PID on the machine', es: 'Matar cada PID de la máquina' },
        { en: 'Delete System32', es: 'Borrar System32' },
      ],
      answer: 0,
    },
  },
  {
    id: 't13-stop',
    track: 13,
    icon: '02',
    minutes: 10,
    xp: 55,
    title: { en: 'Stop a process carefully', es: 'Detener un proceso con cuidado' },
    subtitle: { en: 'kill / Stop-Process', es: 'kill / Stop-Process' },
    what: {
      en: 'Stop politely first (SIGTERM / Stop-Process). Force only when stuck and you accept the risk.',
      es: 'Detén con educación primero (SIGTERM / Stop-Process). Fuerza solo si está atascado y aceptas el riesgo.',
    },
    why: {
      en: 'Force-kill can corrupt files mid-write.',
      es: 'Forzar el kill puede corromper archivos a mitad de escritura.',
    },
    where: {
      en: 'kill PID on Linux; Stop-Process on Windows.',
      es: 'kill PID en Linux; Stop-Process en Windows.',
    },
    platforms: {
      windows: { en: 'Stop-Process -Id 1234', es: 'Stop-Process -Id 1234' },
      linux: { en: 'kill 1234', es: 'kill 1234' },
      termux: { en: 'kill 1234', es: 'kill 1234' },
    },
    breakdown: [
      { part: 'Stop-Process -Id', meaning: { en: 'stop by PID on Windows', es: 'detener por PID en Windows' } },
      { part: 'kill', meaning: { en: 'signal a process on Unix', es: 'señalar un proceso en Unix' } },
    ],
    example: 'Stop-Process -Id 1234',
    expectedOutput: '(simulated) process 1234 stopped',
    mistakes: [{ en: 'kill -9 as the first move every time.', es: 'kill -9 como primer movimiento siempre.' }],
    practice: {
      prompt: { en: 'Stop PID 1234 gently (lab form).', es: 'Detén el PID 1234 con suavidad (forma del lab).' },
      accept: ['Stop-Process -Id 1234', 'kill 1234', 'kill -15 1234'],
      output: '(simulated) process 1234 stopped',
      hint: { en: 'Stop-Process -Id 1234', es: 'Stop-Process -Id 1234' },
    },
    check: {
      question: { en: 'Prefer first…', es: 'Prefiere primero…' },
      choices: [
        { en: 'A graceful stop, then force if needed', es: 'Una parada elegante, luego fuerza si hace falta' },
        { en: 'Format the disk', es: 'Formatear el disco' },
        { en: 'Unplug the building power', es: 'Desenchufar la corriente del edificio' },
      ],
      answer: 0,
    },
  },
  {
    id: 't13-services',
    track: 13,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'Services overview', es: 'Vista de servicios' },
    subtitle: { en: 'systemctl / Get-Service', es: 'systemctl / Get-Service' },
    what: {
      en: 'Services are long-running background programs managed by the OS (ssh, databases, web servers).',
      es: 'Los servicios son programas de fondo de larga duración gestionados por el SO (ssh, bases, web).',
    },
    why: {
      en: 'Knowing service state explains “why is port 22 dead?” faster than rebooting.',
      es: 'Saber el estado del servicio explica “¿por qué murió el puerto 22?” más rápido que reiniciar.',
    },
    where: {
      en: 'systemctl on systemd Linux; Get-Service / services.msc on Windows.',
      es: 'systemctl en Linux systemd; Get-Service / services.msc en Windows.',
    },
    platforms: {
      windows: { en: 'Get-Service | Where-Object Status -eq Running', es: 'Get-Service | Where-Object Status -eq Running' },
      linux: { en: 'systemctl status ssh', es: 'systemctl status ssh' },
      termux: { en: 'Fewer classic services; know the idea for servers.', es: 'Menos servicios clásicos; conoce la idea para servidores.' },
    },
    breakdown: [
      { part: 'Get-Service', meaning: { en: 'list Windows services', es: 'listar servicios de Windows' } },
      { part: 'systemctl status', meaning: { en: 'show one service state', es: 'mostrar estado de un servicio' } },
    ],
    example: 'Get-Service',
    expectedOutput: 'Status  Name  DisplayName\nRunning ssh-agent OpenSSH Authentication Agent',
    mistakes: [{ en: 'Disabling critical services to “speed up” a machine blindly.', es: 'Desactivar servicios críticos para “acelerar” a ciegas.' }],
    practice: {
      prompt: { en: 'List services with Get-Service (or systemctl status ssh).', es: 'Lista servicios con Get-Service (o systemctl status ssh).' },
      accept: ['Get-Service', 'systemctl status ssh', 'systemctl list-units --type=service'],
      output: 'Status  Name  DisplayName\nRunning ssh-agent OpenSSH Authentication Agent',
      hint: { en: 'Get-Service', es: 'Get-Service' },
    },
    check: {
      question: { en: 'A service is typically…', es: 'Un servicio suele ser…' },
      choices: [
        { en: 'A background program managed by the OS', es: 'Un programa en segundo plano gestionado por el SO' },
        { en: 'A desktop sticker', es: 'Un sticker del escritorio' },
        { en: 'A font file', es: 'Un archivo de fuente' },
      ],
      answer: 0,
    },
  },
  {
    id: 't13-resources',
    track: 13,
    icon: '04',
    minutes: 8,
    xp: 45,
    title: { en: 'CPU, memory, disk pressure', es: 'Presión de CPU, memoria, disco' },
    subtitle: { en: 'top / Task Manager mindset', es: 'mentalidad top / Administrador de tareas' },
    what: {
      en: 'When a machine feels slow, check CPU, memory, and disk before reinstalling everything.',
      es: 'Cuando la máquina se siente lenta, mira CPU, memoria y disco antes de reinstalar todo.',
    },
    why: {
      en: 'Resource pressure is a top real-world outage cause.',
      es: 'La presión de recursos es una causa top de caídas reales.',
    },
    where: {
      en: 'top/htop; Windows Task Manager / Get-Process counters; df for disk.',
      es: 'top/htop; Administrador de tareas / contadores Get-Process; df para disco.',
    },
    platforms: {
      windows: { en: 'Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5', es: 'Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5' },
      linux: { en: 'top -b -n 1 | head', es: 'top -b -n 1 | head' },
      termux: { en: 'top -n 1', es: 'top -n 1' },
    },
    breakdown: [
      { part: 'CPU', meaning: { en: 'compute load', es: 'carga de cómputo' } },
      { part: 'memory', meaning: { en: 'RAM usage', es: 'uso de RAM' } },
    ],
    example: 'top -b -n 1',
    expectedOutput: '(simulated) process list by CPU',
    mistakes: [{ en: 'Closing random apps without checking which one eats RAM.', es: 'Cerrar apps al azar sin mirar cuál come RAM.' }],
    practice: {
      prompt: { en: 'Take a one-shot top snapshot (lab).', es: 'Toma una instantánea top de un tiro (lab).' },
      accept: [
        'top -b -n 1',
        'top -n 1',
        { cmd: 'Get-Process | Sort-Object CPU -Descending', note: { en: 'PowerShell CPU sort.', es: 'Orden por CPU en PowerShell.' } },
      ],
      output: '(simulated) process list by CPU',
      hint: { en: 'top -b -n 1', es: 'top -b -n 1' },
    },
    check: {
      question: { en: 'First instinct on a slow box…', es: 'Primer instinto en una caja lenta…' },
      choices: [
        { en: 'Check CPU / memory / disk evidence', es: 'Mirar evidencia de CPU / memoria / disco' },
        { en: 'Reinstall the OS immediately always', es: 'Reinstalar el SO siempre de inmediato' },
        { en: 'Buy a new chair', es: 'Comprar una silla nueva' },
      ],
      answer: 0,
    },
  },
  {
    id: 't13-ports-listen',
    track: 13,
    icon: '05',
    minutes: 10,
    xp: 50,
    title: { en: 'Who is listening on a port?', es: '¿Quién escucha en un puerto?' },
    subtitle: { en: 'ss / Get-NetTCPConnection', es: 'ss / Get-NetTCPConnection' },
    what: {
      en: 'Find which process holds a port when “address already in use” appears.',
      es: 'Encuentra qué proceso tiene un puerto cuando aparece “address already in use”.',
    },
    why: {
      en: 'Local servers and SSH conflicts are diagnosed here.',
      es: 'Servidores locales y conflictos SSH se diagnostican aquí.',
    },
    where: {
      en: 'ss -tulpn; Get-NetTCPConnection on Windows.',
      es: 'ss -tulpn; Get-NetTCPConnection en Windows.',
    },
    platforms: {
      windows: { en: 'Get-NetTCPConnection -State Listen', es: 'Get-NetTCPConnection -State Listen' },
      linux: { en: 'ss -tulpn', es: 'ss -tulpn' },
      termux: { en: 'netstat -tulpn if available', es: 'netstat -tulpn si existe' },
    },
    breakdown: [
      { part: 'Listen', meaning: { en: 'accepting inbound connections', es: 'aceptando conexiones entrantes' } },
      { part: 'LocalPort', meaning: { en: 'port number on this machine', es: 'número de puerto en esta máquina' } },
    ],
    example: 'ss -tulpn',
    expectedOutput: '(simulated) listening sockets list',
    mistakes: [{ en: 'Killing the wrong listener and taking down production.', es: 'Matar el listener equivocado y tumbar producción.' }],
    practice: {
      prompt: { en: 'List listening sockets (ss or Get-NetTCPConnection).', es: 'Lista sockets en escucha (ss o Get-NetTCPConnection).' },
      accept: ['ss -tulpn', 'ss -lntp', 'Get-NetTCPConnection -State Listen', 'netstat -tulpn'],
      output: '(simulated) listening sockets list',
      hint: { en: 'ss -tulpn', es: 'ss -tulpn' },
    },
    check: {
      question: { en: '“Address already in use” often means…', es: '“Address already in use” suele significar…' },
      choices: [
        { en: 'Another process is already listening on that port', es: 'Otro proceso ya escucha en ese puerto' },
        { en: 'Your mouse is unplugged', es: 'Tu ratón está desconectado' },
        { en: 'Git deleted itself', es: 'Git se borró solo' },
      ],
      answer: 0,
    },
  },
];
