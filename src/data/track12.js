/** Track 12 — SSH and Remote Access (product bible) */
export const TRACK12 = [
  {
    id: 't12-what-ssh',
    track: 12,
    icon: '01',
    minutes: 8,
    xp: 45,
    title: { en: 'What SSH does', es: 'Qué hace SSH' },
    subtitle: { en: 'Secure remote shell', es: 'Shell remoto seguro' },
    what: {
      en: 'SSH lets you run a terminal session on another machine over an encrypted channel.',
      es: 'SSH te deja correr una sesión de terminal en otra máquina por un canal cifrado.',
    },
    why: {
      en: 'Servers, Pi boards, and cloud boxes are operated this way every day.',
      es: 'Servidores, Pis y cajas en la nube se operan así todos los días.',
    },
    where: {
      en: 'OpenSSH client on Windows/Linux/Termux; server on the remote host.',
      es: 'Cliente OpenSSH en Windows/Linux/Termux; servidor en el host remoto.',
    },
    platforms: {
      windows: { en: 'ssh user@host', es: 'ssh user@host' },
      linux: { en: 'ssh user@host', es: 'ssh user@host' },
      termux: { en: 'pkg install openssh ; ssh user@host', es: 'pkg install openssh ; ssh user@host' },
    },
    breakdown: [
      { part: 'ssh', meaning: { en: 'secure shell client', es: 'cliente secure shell' } },
      { part: 'user@host', meaning: { en: 'account and machine', es: 'cuenta y máquina' } },
    ],
    example: 'ssh justi@192.168.1.50',
    expectedOutput: '(simulated) welcome to remote host',
    mistakes: [{ en: 'Using telnet habits on the public internet.', es: 'Usar hábitos de telnet en internet pública.' }],
    practice: {
      prompt: { en: 'Type an SSH connect form: ssh justi@192.168.1.50', es: 'Escribe forma SSH: ssh justi@192.168.1.50' },
      accept: ['ssh justi@192.168.1.50', 'ssh justi@192.168.1.50 -p 22'],
      output: '(simulated) welcome to remote host',
      hint: { en: 'ssh justi@192.168.1.50', es: 'ssh justi@192.168.1.50' },
    },
    check: {
      question: { en: 'SSH primarily provides…', es: 'SSH proporciona sobre todo…' },
      choices: [
        { en: 'Encrypted remote terminal access', es: 'Acceso remoto cifrado a la terminal' },
        { en: 'Wallpaper sync', es: 'Sincronización de fondos' },
        { en: 'Font packaging', es: 'Empaquetado de fuentes' },
      ],
      answer: 0,
    },
  },
  {
    id: 't12-keys',
    track: 12,
    icon: '02',
    minutes: 12,
    xp: 60,
    title: { en: 'SSH keys beat passwords', es: 'Las claves SSH ganan a las contraseñas' },
    subtitle: { en: 'ssh-keygen', es: 'ssh-keygen' },
    what: {
      en: 'ssh-keygen creates a key pair. You keep the private key secret and place the public key on servers you trust.',
      es: 'ssh-keygen crea un par de claves. Guardas la privada en secreto y pones la pública en servidores de confianza.',
    },
    why: {
      en: 'Keys reduce phishing and repeated password typing — still protect the private file.',
      es: 'Las claves reducen phishing y teclear contraseñas — aún protege el archivo privado.',
    },
    where: {
      en: 'Client machine first; then authorize the public key on the server.',
      es: 'Primero en el cliente; luego autoriza la pública en el servidor.',
    },
    platforms: {
      windows: { en: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"', es: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"' },
      linux: { en: 'ssh-keygen -t ed25519 -C "justi@box"', es: 'ssh-keygen -t ed25519 -C "justi@box"' },
      termux: { en: 'ssh-keygen -t ed25519', es: 'ssh-keygen -t ed25519' },
    },
    breakdown: [
      { part: 'ssh-keygen', meaning: { en: 'generate key pair', es: 'generar par de claves' } },
      { part: '-t ed25519', meaning: { en: 'modern key type', es: 'tipo de clave moderno' } },
    ],
    example: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"',
    expectedOutput: '(simulated) key pair written to ~/.ssh/',
    mistakes: [{ en: 'Emailing or chat-pasting your private key.', es: 'Enviar por correo o pegar en chat la clave privada.' }],
    practice: {
      prompt: { en: 'Generate an ed25519 key with your comment.', es: 'Genera una clave ed25519 con tu comentario.' },
      accept: [
        'ssh-keygen -t ed25519 -C "justi@justinlenovo"',
        'ssh-keygen -t ed25519',
      ],
      output: '(simulated) key pair written to ~/.ssh/',
      hint: { en: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"', es: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"' },
    },
    check: {
      question: { en: 'Which key must stay secret?', es: '¿Qué clave debe quedar secreta?' },
      choices: [
        { en: 'The private key', es: 'La clave privada' },
        { en: 'The public key only', es: 'Solo la clave pública' },
        { en: 'Neither key matters', es: 'Ninguna clave importa' },
      ],
      answer: 0,
    },
  },
  {
    id: 't12-config',
    track: 12,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'ssh config aliases', es: 'Alias en ssh config' },
    subtitle: { en: '~/.ssh/config', es: '~/.ssh/config' },
    what: {
      en: 'A config file stores Host shortcuts: hostname, user, port, identity file — so you type ssh lab instead of a long line.',
      es: 'Un archivo config guarda atajos Host: hostname, user, puerto, identity — escribes ssh lab en vez de una línea larga.',
    },
    why: {
      en: 'Fewer typos, safer defaults, faster daily ops.',
      es: 'Menos typos, defaults más seguros, ops diarias más rápidas.',
    },
    where: {
      en: '~/.ssh/config on client machines.',
      es: '~/.ssh/config en máquinas cliente.',
    },
    platforms: {
      windows: { en: 'C:\\Users\\justi\\.ssh\\config', es: 'C:\\Users\\justi\\.ssh\\config' },
      linux: { en: '~/.ssh/config', es: '~/.ssh/config' },
      termux: { en: '~/.ssh/config', es: '~/.ssh/config' },
    },
    breakdown: [
      { part: 'Host lab', meaning: { en: 'alias you type after ssh', es: 'alias que escribes tras ssh' } },
      { part: 'HostName', meaning: { en: 'real DNS/IP', es: 'DNS/IP real' } },
    ],
    example: 'ssh lab',
    expectedOutput: '(simulated) connected using ~/.ssh/config Host lab',
    mistakes: [{ en: 'World-readable private keys or config with secrets in chat logs.', es: 'Claves privadas legibles por todos o config con secretos en chats.' }],
    practice: {
      prompt: { en: 'Connect using alias form: ssh lab', es: 'Conecta con forma de alias: ssh lab' },
      accept: ['ssh lab'],
      output: '(simulated) connected using ~/.ssh/config Host lab',
      hint: { en: 'ssh lab', es: 'ssh lab' },
    },
    check: {
      question: { en: '~/.ssh/config is for…', es: '~/.ssh/config sirve para…' },
      choices: [
        { en: 'Saving SSH connection shortcuts and options', es: 'Guardar atajos y opciones de conexión SSH' },
        { en: 'Storing wallpapers', es: 'Guardar fondos' },
        { en: 'Compiling kernels only', es: 'Solo compilar kernels' },
      ],
      answer: 0,
    },
  },
  {
    id: 't12-scp',
    track: 12,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'Copy files with SCP', es: 'Copiar archivos con SCP' },
    subtitle: { en: 'scp local remote', es: 'scp local remoto' },
    what: {
      en: 'scp copies files over SSH. Same trust model as ssh — keys and known hosts matter.',
      es: 'scp copia archivos por SSH. Mismo modelo de confianza — importan claves y known hosts.',
    },
    why: {
      en: 'Deploying a file or pulling a log should not require a USB drive.',
      es: 'Desplegar un archivo o traer un log no debería requerir USB.',
    },
    where: {
      en: 'OpenSSH scp/sftp on all major platforms.',
      es: 'scp/sftp de OpenSSH en las plataformas principales.',
    },
    platforms: {
      windows: { en: 'scp .\\note.txt justi@host:~/note.txt', es: 'scp .\\note.txt justi@host:~/note.txt' },
      linux: { en: 'scp note.txt justi@host:~/note.txt', es: 'scp note.txt justi@host:~/note.txt' },
      termux: { en: 'scp note.txt justi@host:~/note.txt', es: 'scp note.txt justi@host:~/note.txt' },
    },
    breakdown: [
      { part: 'scp', meaning: { en: 'secure copy over SSH', es: 'copia segura por SSH' } },
      { part: 'justi@host:~/note.txt', meaning: { en: 'remote destination', es: 'destino remoto' } },
    ],
    example: 'scp note.txt justi@192.168.1.50:~/note.txt',
    expectedOutput: '(simulated) note.txt 100%',
    mistakes: [{ en: 'scping secrets into shared directories without checking permissions.', es: 'hacer scp de secretos a directorios compartidos sin mirar permisos.' }],
    practice: {
      prompt: { en: 'Copy note.txt to the lab host home.', es: 'Copia note.txt al home del host lab.' },
      accept: [
        'scp note.txt justi@192.168.1.50:~/note.txt',
        'scp note.txt justi@192.168.1.50:~/',
      ],
      output: '(simulated) note.txt 100%',
      hint: { en: 'scp note.txt justi@192.168.1.50:~/note.txt', es: 'scp note.txt justi@192.168.1.50:~/note.txt' },
    },
    check: {
      question: { en: 'scp transfers files using…', es: 'scp transfiere archivos usando…' },
      choices: [
        { en: 'SSH as the transport', es: 'SSH como transporte' },
        { en: 'Unencrypted FTP only', es: 'Solo FTP sin cifrar' },
        { en: 'Bluetooth wallpaper sync', es: 'Sync de fondos por Bluetooth' },
      ],
      answer: 0,
    },
  },
  {
    id: 't12-exit',
    track: 12,
    icon: '05',
    minutes: 6,
    xp: 40,
    title: { en: 'Close remote sessions cleanly', es: 'Cerrar sesiones remotas bien' },
    subtitle: { en: 'exit / logout', es: 'exit / logout' },
    what: {
      en: 'exit (or logout) ends the remote shell. Do not leave admin sessions idle on shared machines.',
      es: 'exit (o logout) termina el shell remoto. No dejes sesiones admin idle en máquinas compartidas.',
    },
    why: {
      en: 'Clean logout is part of security hygiene and avoids stuck sessions.',
      es: 'Un logout limpio es higiene de seguridad y evita sesiones atascadas.',
    },
    where: {
      en: 'Any SSH session.',
      es: 'Cualquier sesión SSH.',
    },
    platforms: {
      windows: { en: 'exit', es: 'exit' },
      linux: { en: 'exit', es: 'exit' },
      termux: { en: 'exit', es: 'exit' },
    },
    breakdown: [
      { part: 'exit', meaning: { en: 'leave the current shell session', es: 'salir de la sesión de shell actual' } },
    ],
    example: 'exit',
    expectedOutput: 'Connection to 192.168.1.50 closed.',
    mistakes: [{ en: 'Killing the window mid-command on a shared bastion habitually.', es: 'Matar la ventana a mitad de comando en un bastion compartido por hábito.' }],
    practice: {
      prompt: { en: 'End the session with exit', es: 'Termina la sesión con exit' },
      accept: ['exit', 'logout'],
      output: 'Connection to 192.168.1.50 closed.',
      hint: { en: 'exit', es: 'exit' },
    },
    check: {
      question: { en: 'Best way to leave SSH…', es: 'Mejor forma de dejar SSH…' },
      choices: [
        { en: 'exit / logout cleanly', es: 'exit / logout limpio' },
        { en: 'Unplug the ISP forever', es: 'Desconectar el ISP para siempre' },
        { en: 'Delete PATH', es: 'Borrar PATH' },
      ],
      answer: 0,
    },
  },
];
