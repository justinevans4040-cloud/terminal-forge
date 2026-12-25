/** Track 11 — Networking Fundamentals (product bible) */
export const TRACK11 = [
  {
    id: 't11-ping',
    track: 11,
    icon: '01',
    minutes: 8,
    xp: 45,
    title: { en: 'Test connectivity with ping', es: 'Probar conectividad con ping' },
    subtitle: { en: 'ping host', es: 'ping host' },
    what: {
      en: 'ping asks whether a host answers on the network. Replies and timing give a first health signal.',
      es: 'ping pregunta si un host responde en la red. Respuestas y tiempos dan una primera señal de salud.',
    },
    why: {
      en: 'Before blaming an app, check if the network path is alive.',
      es: 'Antes de culpar a una app, mira si el camino de red está vivo.',
    },
    where: {
      en: 'Windows, Linux, Termux (may need permission). Some networks block ICMP.',
      es: 'Windows, Linux, Termux (puede pedir permiso). Algunas redes bloquean ICMP.',
    },
    platforms: {
      windows: { en: 'ping 1.1.1.1', es: 'ping 1.1.1.1' },
      linux: { en: 'ping -c 4 1.1.1.1', es: 'ping -c 4 1.1.1.1' },
      termux: { en: 'ping -c 4 1.1.1.1', es: 'ping -c 4 1.1.1.1' },
    },
    breakdown: [
      { part: 'ping', meaning: { en: 'send echo requests', es: 'enviar solicitudes echo' } },
      { part: '1.1.1.1', meaning: { en: 'example public DNS host', es: 'host DNS público de ejemplo' } },
    ],
    example: 'ping -c 4 1.1.1.1',
    expectedOutput: '4 packets transmitted, 4 received',
    mistakes: [{ en: 'Assuming ping failure always means the whole internet is down.', es: 'Asumir que fallar ping siempre significa que internet entero cayó.' }],
    practice: {
      prompt: { en: 'Ping 1.1.1.1 four times (lab form).', es: 'Haz ping a 1.1.1.1 cuatro veces (forma del lab).' },
      accept: [
        'ping -c 4 1.1.1.1',
        'ping 1.1.1.1',
        { cmd: 'Test-Connection 1.1.1.1 -Count 4', note: { en: 'PowerShell connectivity test.', es: 'Prueba de conectividad en PowerShell.' } },
      ],
      output: '4 packets transmitted, 4 received',
      hint: { en: 'ping -c 4 1.1.1.1', es: 'ping -c 4 1.1.1.1' },
    },
    check: {
      question: { en: 'ping is mainly used to…', es: 'ping se usa sobre todo para…' },
      choices: [
        { en: 'Edit photos', es: 'Editar fotos' },
        { en: 'Check if a host responds on the network', es: 'Comprobar si un host responde en la red' },
        { en: 'Compile C++ only', es: 'Compilar solo C++' },
      ],
      answer: 1,
    },
  },
  {
    id: 't11-dns',
    track: 11,
    icon: '02',
    minutes: 10,
    xp: 50,
    title: { en: 'DNS lookups', es: 'Consultas DNS' },
    subtitle: { en: 'nslookup / dig / Resolve-DnsName', es: 'nslookup / dig / Resolve-DnsName' },
    what: {
      en: 'DNS turns names like example.com into IP addresses. Lookup tools show what your resolver answers.',
      es: 'DNS convierte nombres como example.com en IPs. Las herramientas de lookup muestran qué responde tu resolver.',
    },
    why: {
      en: '“Site down” is often DNS wrong, stale, or blocked.',
      es: '“Sitio caído” a menudo es DNS malo, viejo o bloqueado.',
    },
    where: {
      en: 'nslookup everywhere; dig on Linux; Resolve-DnsName on PowerShell.',
      es: 'nslookup en todos lados; dig en Linux; Resolve-DnsName en PowerShell.',
    },
    platforms: {
      windows: { en: 'Resolve-DnsName example.com', es: 'Resolve-DnsName example.com' },
      linux: { en: 'dig example.com +short', es: 'dig example.com +short' },
      termux: { en: 'pkg install dnsutils ; dig example.com', es: 'pkg install dnsutils ; dig example.com' },
    },
    breakdown: [
      { part: 'nslookup', meaning: { en: 'query DNS for a name', es: 'consultar DNS por un nombre' } },
      { part: 'example.com', meaning: { en: 'hostname to resolve', es: 'hostname a resolver' } },
    ],
    example: 'nslookup example.com',
    expectedOutput: 'Name: example.com\nAddress: 93.184.216.34',
    mistakes: [{ en: 'Editing the hosts file randomly when DNS was the real issue.', es: 'Editar el archivo hosts al azar cuando el problema era DNS.' }],
    practice: {
      prompt: { en: 'Look up example.com with nslookup', es: 'Consulta example.com con nslookup' },
      accept: [
        'nslookup example.com',
        'dig example.com',
        'dig example.com +short',
        { cmd: 'Resolve-DnsName example.com', note: { en: 'PowerShell DNS.', es: 'DNS en PowerShell.' } },
      ],
      output: 'Name: example.com\nAddress: 93.184.216.34',
      hint: { en: 'nslookup example.com', es: 'nslookup example.com' },
    },
    check: {
      question: { en: 'DNS maps…', es: 'DNS mapea…' },
      choices: [
        { en: 'Fonts to colors', es: 'Fuentes a colores' },
        { en: 'Names to IP addresses', es: 'Nombres a direcciones IP' },
        { en: 'Mice to keyboards', es: 'Ratones a teclados' },
      ],
      answer: 1,
    },
  },
  {
    id: 't11-ipconfig',
    track: 11,
    icon: '03',
    minutes: 10,
    xp: 50,
    title: { en: 'See your local addresses', es: 'Ver tus direcciones locales' },
    subtitle: { en: 'ipconfig / ip addr / ifconfig', es: 'ipconfig / ip addr / ifconfig' },
    what: {
      en: 'Local tools show your machine’s IP, adapters, and often the gateway/DNS hints.',
      es: 'Herramientas locales muestran IP, adaptadores y a menudo gateway/DNS.',
    },
    why: {
      en: 'You need your address for SSH, local servers, and “am I on the right network?”',
      es: 'Necesitas tu dirección para SSH, servidores locales y “¿estoy en la red correcta?”',
    },
    where: {
      en: 'Windows: ipconfig. Linux: ip addr. Older: ifconfig.',
      es: 'Windows: ipconfig. Linux: ip addr. Antiguo: ifconfig.',
    },
    platforms: {
      windows: { en: 'ipconfig', es: 'ipconfig' },
      linux: { en: 'ip addr', es: 'ip addr' },
      termux: { en: 'ifconfig / ip addr depending on packages', es: 'ifconfig / ip addr según paquetes' },
    },
    breakdown: [
      { part: 'ipconfig', meaning: { en: 'Windows network adapter summary', es: 'resumen de adaptadores en Windows' } },
      { part: 'IPv4 Address', meaning: { en: 'your local address on that adapter', es: 'tu dirección local en ese adaptador' } },
    ],
    example: 'ipconfig',
    expectedOutput: 'IPv4 Address. . . . . . . . . . . : 192.168.1.42',
    mistakes: [{ en: 'Sharing public IP screenshots carelessly.', es: 'Compartir capturas de IP pública sin cuidado.' }],
    practice: {
      prompt: { en: 'Show addresses with ipconfig (or ip addr).', es: 'Muestra direcciones con ipconfig (o ip addr).' },
      accept: [
        'ipconfig',
        'ipconfig /all',
        'ip addr',
        'ifconfig',
        { cmd: 'Get-NetIPAddress', note: { en: 'PowerShell address view.', es: 'Vista de direcciones en PowerShell.' } },
      ],
      output: 'IPv4 Address. . . . . . . . . . . : 192.168.1.42',
      hint: { en: 'ipconfig', es: 'ipconfig' },
    },
    check: {
      question: { en: 'ipconfig / ip addr help you find…', es: 'ipconfig / ip addr te ayudan a encontrar…' },
      choices: [
        { en: 'Steam achievements', es: 'Logros de Steam' },
        { en: 'This machine’s network addresses', es: 'Las direcciones de red de esta máquina' },
        { en: 'Font licenses', es: 'Licencias de fuentes' },
      ],
      answer: 1,
    },
  },
  {
    id: 't11-curl',
    track: 11,
    icon: '04',
    minutes: 10,
    xp: 55,
    title: { en: 'HTTP with curl', es: 'HTTP con curl' },
    subtitle: { en: 'curl URL', es: 'curl URL' },
    what: {
      en: 'curl speaks HTTP from the terminal — fetch a page, API, or header without opening a browser.',
      es: 'curl habla HTTP desde la terminal — trae una página, API o cabecera sin abrir el navegador.',
    },
    why: {
      en: 'APIs, health checks, and download scripts all lean on curl/wget.',
      es: 'APIs, health checks y scripts de descarga se apoyan en curl/wget.',
    },
    where: {
      en: 'curl on most platforms; on Windows PowerShell, curl is often an alias — use curl.exe for the real binary. Invoke-WebRequest is the native cmdlet.',
      es: 'curl en casi todas partes; en PowerShell de Windows, curl suele ser un alias — usa curl.exe para el binario real. Invoke-WebRequest es el cmdlet nativo.',
    },
    platforms: {
      windows: { en: 'curl.exe -I https://example.com', es: 'curl.exe -I https://example.com' },
      linux: { en: 'curl -I https://example.com', es: 'curl -I https://example.com' },
      termux: { en: 'pkg install curl ; curl -I https://example.com', es: 'pkg install curl ; curl -I https://example.com' },
    },
    breakdown: [
      { part: 'curl', meaning: { en: 'transfer data from a URL', es: 'transferir datos desde una URL' } },
      { part: '-I', meaning: { en: 'headers only (common check)', es: 'solo cabeceras (comprobación común)' } },
    ],
    example: 'curl -I https://example.com',
    expectedOutput: 'HTTP/2 200',
    mistakes: [{ en: 'Posting secrets in query strings while testing.', es: 'Poner secretos en query strings al probar.' }],
    practice: {
      prompt: { en: 'Fetch headers from https://example.com', es: 'Trae cabeceras de https://example.com' },
      accept: [
        'curl -I https://example.com',
        'curl -I http://example.com',
        {
          cmd: 'curl.exe -I https://example.com',
          note: { en: 'Real curl binary on Windows (bypasses PowerShell curl alias).', es: 'Binario curl real en Windows (evita el alias curl de PowerShell).' },
        },
        { cmd: 'Invoke-WebRequest https://example.com -Method Head', note: { en: 'PowerShell head request.', es: 'Petición Head en PowerShell.' } },
      ],
      output: 'HTTP/2 200',
      hint: { en: 'curl -I https://example.com', es: 'curl -I https://example.com' },
    },
    check: {
      question: { en: 'curl is commonly used for…', es: 'curl se usa comúnmente para…' },
      choices: [
        { en: '3D modeling only', es: 'Solo modelado 3D' },
        { en: 'HTTP requests from the terminal', es: 'Peticiones HTTP desde la terminal' },
        { en: 'Changing BIOS themes', es: 'Cambiar temas del BIOS' },
      ],
      answer: 1,
    },
  },
  {
    id: 't11-ports',
    track: 11,
    icon: '05',
    minutes: 10,
    xp: 55,
    title: { en: 'Ports and listeners', es: 'Puertos y listeners' },
    subtitle: { en: 'netstat / ss / Test-NetConnection', es: 'netstat / ss / Test-NetConnection' },
    what: {
      en: 'Ports are numbered doors on a host. Listeners accept connections; clients connect out.',
      es: 'Los puertos son puertas numeradas en un host. Los listeners aceptan conexiones; los clientes salen.',
    },
    why: {
      en: '“Connection refused” and “port in use” are everyday ops messages.',
      es: '“Connection refused” y “port in use” son mensajes cotidianos de ops.',
    },
    where: {
      en: 'ss/netstat on Linux; netstat/Get-NetTCPConnection on Windows; Test-NetConnection for probes.',
      es: 'ss/netstat en Linux; netstat/Get-NetTCPConnection en Windows; Test-NetConnection para sondas.',
    },
    platforms: {
      windows: { en: 'Test-NetConnection example.com -Port 443', es: 'Test-NetConnection example.com -Port 443' },
      linux: { en: 'ss -tulpn', es: 'ss -tulpn' },
      termux: { en: 'netstat -tulpn if available', es: 'netstat -tulpn si está disponible' },
    },
    breakdown: [
      { part: '443', meaning: { en: 'common HTTPS port', es: 'puerto HTTPS común' } },
      { part: 'listener', meaning: { en: 'process waiting for connections', es: 'proceso esperando conexiones' } },
    ],
    example: 'Test-NetConnection example.com -Port 443',
    expectedOutput: 'TcpTestSucceeded : True',
    mistakes: [{ en: 'Opening ports to the world without a firewall plan.', es: 'Abrir puertos al mundo sin plan de firewall.' }],
    practice: {
      prompt: { en: 'Test port 443 on example.com', es: 'Prueba el puerto 443 en example.com' },
      accept: [
        'Test-NetConnection example.com -Port 443',
        'nc -vz example.com 443',
        'nc -zv example.com 443',
      ],
      output: 'TcpTestSucceeded : True',
      hint: { en: 'Test-NetConnection example.com -Port 443', es: 'Test-NetConnection example.com -Port 443' },
    },
    check: {
      question: { en: 'Port 443 is commonly…', es: 'El puerto 443 suele ser…' },
      choices: [
        { en: 'Only printer ink', es: 'Solo tinta de impresora' },
        { en: 'HTTPS', es: 'HTTPS' },
        { en: 'A font weight', es: 'Un grosor de fuente' },
      ],
      answer: 1,
    },
  },
];
