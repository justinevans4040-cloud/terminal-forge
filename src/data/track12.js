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
    reference: [
      {
        name: 'ssh',
        example: 'ssh justi@192.168.1.50',
        purpose: {
          en: 'SSH lets you run a terminal session on another machine over an encrypted channel.',
          es: 'SSH te deja correr una sesión de terminal en otra máquina por un canal cifrado.',
        },
        syntax: {
          en: 'ssh [options] [arguments]',
          es: 'ssh [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
    expectedOutput: '(simulated) welcome to remote host',
    mistakes: [{ en: 'Using telnet habits on the public internet.', es: 'Usar hábitos de telnet en internet pública.' }],
    practice: {
      prompt: { en: 'Type an SSH connect form: ssh justi@192.168.1.50', es: 'Escribe forma SSH: ssh justi@192.168.1.50' },
      accept: ['ssh justi@192.168.1.50'],
      output: '(simulated) welcome to remote host',
      hint: { en: 'ssh justi@192.168.1.50', es: 'ssh justi@192.168.1.50' },
    },
    check: {
      question: { en: 'SSH primarily provides…', es: 'SSH proporciona sobre todo…' },
      choices: [
        { en: 'Wallpaper sync', es: 'Sincronización de fondos' },
        { en: 'Encrypted remote terminal access', es: 'Acceso remoto cifrado a la terminal' },
        { en: 'Font packaging', es: 'Empaquetado de fuentes' },
      ],
      answer: 1,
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
    reference: [
      {
        name: 'ssh-keygen',
        example: 'ssh-keygen -t ed25519 -C "justi@justinlenovo"',
        purpose: {
          en: 'ssh-keygen creates a key pair. You keep the private key secret and place the public key on servers you trust.',
          es: 'ssh-keygen crea un par de claves. Guardas la privada en secreto y pones la pública en servidores de confianza.',
        },
        syntax: {
          en: 'ssh-keygen [options] [arguments]',
          es: 'ssh-keygen [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'The public key only', es: 'Solo la clave pública' },
        { en: 'The private key', es: 'La clave privada' },
        { en: 'Neither key matters', es: 'Ninguna clave importa' },
      ],
      answer: 1,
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
    reference: [
      {
        name: 'ssh',
        example: 'ssh lab',
        purpose: {
          en: 'A config file stores Host shortcuts: hostname, user, port, identity file — so you type ssh lab instead of a long line.',
          es: 'Un archivo config guarda atajos Host: hostname, user, puerto, identity — escribes ssh lab en vez de una línea larga.',
        },
        syntax: {
          en: 'ssh [options] [arguments]',
          es: 'ssh [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Storing wallpapers', es: 'Guardar fondos' },
        { en: 'Saving SSH connection shortcuts and options', es: 'Guardar atajos y opciones de conexión SSH' },
        { en: 'Compiling kernels only', es: 'Solo compilar kernels' },
      ],
      answer: 1,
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
    reference: [
      {
        name: 'scp',
        example: 'scp note.txt justi@192.168.1.50:~/note.txt',
        purpose: {
          en: 'scp copies files over SSH. Same trust model as ssh — keys and known hosts matter.',
          es: 'scp copia archivos por SSH. Mismo modelo de confianza — importan claves y known hosts.',
        },
        syntax: {
          en: 'scp [options] [arguments]',
          es: 'scp [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Unencrypted FTP only', es: 'Solo FTP sin cifrar' },
        { en: 'SSH as the transport', es: 'SSH como transporte' },
        { en: 'Bluetooth wallpaper sync', es: 'Sync de fondos por Bluetooth' },
      ],
      answer: 1,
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
    reference: [
      {
        name: 'exit',
        example: 'exit',
        purpose: {
          en: 'exit (or logout) ends the remote shell. Do not leave admin sessions idle on shared machines.',
          es: 'exit (o logout) termina el shell remoto. No dejes sesiones admin idle en máquinas compartidas.',
        },
        syntax: {
          en: 'exit [options] [arguments]',
          es: 'exit [opciones] [argumentos]',
        },
        flags: {
          en: 'Common flags vary by platform; try --help on your system.',
          es: 'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
        },
      },
    ],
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
        { en: 'Unplug the ISP forever', es: 'Desconectar el ISP para siempre' },
        { en: 'exit / logout cleanly', es: 'exit / logout limpio' },
        { en: 'Delete PATH', es: 'Borrar PATH' },
      ],
      answer: 1,
    },
  },
  {
  "id": "t12-sftp",
  "track": 12,
  "icon": "06",
  "minutes": 10,
  "xp": 50,
  "title": {
    "en": "SFTP interactive transfers",
    "es": "Transferencias interactivas SFTP"
  },
  "subtitle": {
    "en": "sftp session",
    "es": "sesión sftp"
  },
  "what": {
    "en": "sftp is an interactive file transfer shell over SSH — ls, get, put without retyping passwords.",
    "es": "sftp es un shell interactivo de transferencia por SSH — ls, get, put sin reescribir contraseñas."
  },
  "why": {
    "en": "When you browse remote folders, SFTP beats one-off scp guesses.",
    "es": "Cuando exploras carpetas remotas, SFTP supera adivinar scp una vez."
  },
  "where": {
    "en": "sftp user@host from OpenSSH clients.",
    "es": "sftp user@host desde clientes OpenSSH."
  },
  "platforms": {
    "windows": {
      "en": "sftp justi@192.168.1.50",
      "es": "sftp justi@192.168.1.50"
    },
    "linux": {
      "en": "sftp justi@192.168.1.50",
      "es": "sftp justi@192.168.1.50"
    },
    "termux": {
      "en": "sftp justi@host",
      "es": "sftp justi@host"
    }
  },
  "breakdown": [
    {
      "part": "get",
      "meaning": {
        "en": "download remote file",
        "es": "descargar archivo remoto"
      }
    },
    {
      "part": "put",
      "meaning": {
        "en": "upload local file",
        "es": "subir archivo local"
      }
    }
  ],
  "example": "sftp justi@192.168.1.50",
  "expectedOutput": "Connected to 192.168.1.50.\nsftp>",
  "mistakes": [
    {
      "en": "put into the wrong remote directory without pwd first",
      "es": "put en directorio remoto equivocado sin pwd antes"
    }
  ],
  "practice": {
    "prompt": {
      "en": "Open SFTP to the lab host.",
      "es": "Abre SFTP al host lab."
    },
    "accept": [
      "sftp justi@192.168.1.50",
      "sftp justi@host"
    ],
    "output": "Connected to 192.168.1.50.\nsftp>",
    "hint": {
      "en": "sftp justi@192.168.1.50",
      "es": "sftp justi@192.168.1.50"
    }
  },
  "check": {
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
  }
},
{
  "id": "t12-forward",
  "track": 12,
  "icon": "07",
  "minutes": 11,
  "xp": 55,
  "title": {
    "en": "SSH local port forwarding",
    "es": "Reenvío local de puertos SSH"
  },
  "subtitle": {
    "en": "ssh -L",
    "es": "ssh -L"
  },
  "what": {
    "en": "ssh -L localPort:targetHost:targetPort user@bastion forwards a port through a jump host securely.",
    "es": "ssh -L puertoLocal:hostDestino:puertoDestino user@bastion reenvía un puerto por un salto con seguridad."
  },
  "why": {
    "en": "Databases and admin UIs behind firewalls become reachable without VPN drama.",
    "es": "Bases y UIs admin detrás de firewalls quedan alcanzables sin drama de VPN."
  },
  "where": {
    "en": "OpenSSH -L / -R forwarding.",
    "es": "Reenvío -L / -R de OpenSSH."
  },
  "platforms": {
    "windows": {
      "en": "ssh -L 5432:db.internal:5432 justi@bastion",
      "es": "ssh -L 5432:db.internal:5432 justi@bastion"
    },
    "linux": {
      "en": "ssh -L 8080:localhost:80 justi@server",
      "es": "ssh -L 8080:localhost:80 justi@server"
    },
    "termux": {
      "en": "ssh -L 8080:localhost:80 justi@server",
      "es": "ssh -L 8080:localhost:80 justi@server"
    }
  },
  "breakdown": [
    {
      "part": "-L",
      "meaning": {
        "en": "local forward bind",
        "es": "enlace de reenvío local"
      }
    },
    {
      "part": "bastion",
      "meaning": {
        "en": "jump host you SSH into first",
        "es": "host salto al que entras primero"
      }
    }
  ],
  "example": "ssh -L 8080:localhost:80 justi@server",
  "expectedOutput": "(simulated) port 8080 forwarded",
  "mistakes": [
    {
      "en": "Leaving forwards open on shared laptops after debugging",
      "es": "Dejar forwards abiertos en portátiles compartidos tras depurar"
    }
  ],
  "practice": {
    "prompt": {
      "en": "Forward local 8080 to remote port 80 (ssh -L, lab).",
      "es": "Reenvía 8080 local al puerto 80 remoto (ssh -L, lab)."
    },
    "accept": [
      "ssh -L 8080:localhost:80 justi@server",
      "ssh -L 8080:127.0.0.1:80 justi@server"
    ],
    "output": "(simulated) port 8080 forwarded",
    "hint": {
      "en": "ssh -L 8080:localhost:80 justi@server",
      "es": "ssh -L 8080:localhost:80 justi@server"
    }
  },
  "check": {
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
}
];
