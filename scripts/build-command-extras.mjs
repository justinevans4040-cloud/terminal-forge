/**
 * Regenerates src/data/commandExtras.js (150+ catalog entries).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LESSONS } from '../src/data/curriculum.js';
import { TRACKS } from '../src/data/tracksCatalog.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(root, 'src/data/commandExtras.js');

/** @type {Array<{ name: string, track: number, lessonId?: string, example: string, purpose: {en:string,es:string}, syntax: {en:string,es:string}, flags: {en:string,es:string} }>} */
const seeds = [
  ['clear', 1, 't1-clear', 'clear', 'Clear the terminal screen.', 'Limpia la pantalla de la terminal.', 'clear', '—'],
  ['history', 1, 't1-history', 'history', 'List recent commands in this shell session.', 'Lista comandos recientes en esta sesión.', 'history [n]', '-c clear history'],
  ['exit', 1, 't1-exit', 'exit', 'End the shell session cleanly.', 'Cierra la sesión del shell limpiamente.', 'exit [code]', 'exit 0 success'],
  ['whoami', 1, 't1-prompt', 'whoami', 'Print the current username.', 'Imprime el nombre de usuario actual.', 'whoami', '—'],
  ['Get-ChildItem', 2, 't2-ls', 'Get-ChildItem', 'PowerShell: list files and folders.', 'PowerShell: lista archivos y carpetas.', 'Get-ChildItem [path]', '-Recurse -File'],
  ['Set-Location', 2, 't2-cd', 'Set-Location Projects', 'PowerShell: change directory.', 'PowerShell: cambia de directorio.', 'Set-Location path', '-LiteralPath'],
  ['cd ..', 2, 't2-cd-up', 'cd ..', 'Move to the parent directory.', 'Sube al directorio padre.', 'cd ..', '—'],
  ['pushd', 2, null, 'pushd ~/work', 'Push directory onto stack (bash).', 'Apila directorio (bash).', 'pushd [dir]', 'popd returns'],
  ['popd', 2, null, 'popd', 'Pop directory from stack.', 'Saca directorio de la pila.', 'popd', '—'],
  ['tree', 2, null, 'tree -L 2', 'Show folder tree (if installed).', 'Muestra árbol de carpetas (si está instalado).', 'tree [options]', '-L depth'],
  ['realpath', 2, null, 'realpath file.txt', 'Print resolved absolute path.', 'Imprime ruta absoluta resuelta.', 'realpath path', '—'],
  ['readlink', 2, null, 'readlink -f link', 'Follow symlinks to target.', 'Sigue enlaces al destino.', 'readlink [-f] path', '-f canonical'],
  ['ln', 3, null, 'ln -s target link', 'Create hard or symbolic links.', 'Crea enlaces duros o simbólicos.', 'ln [-s] target link', '-s symbolic'],
  ['rmdir', 3, null, 'rmdir emptydir', 'Remove empty directories.', 'Borra directorios vacíos.', 'rmdir dir', '-p parents'],
  ['install', 3, null, 'install -m 755 script.sh bin/', 'Copy files and set modes.', 'Copia archivos y fija modos.', 'install [options] src dest', '-m mode'],
  ['rsync', 3, null, 'rsync -av src/ dest/', 'Sync files over local or SSH.', 'Sincroniza archivos local o SSH.', 'rsync [options] src dest', '-a archive -v verbose'],
  ['xargs', 4, 't19-logic-xargs', 'find . -name "*.log" | xargs wc -l', 'Build argument lists from stdin.', 'Construye listas de argumentos desde stdin.', 'cmd | xargs command', '-0 -n1'],
  ['less', 4, null, 'less big.log', 'Page through text interactively.', 'Pagina texto de forma interactiva.', 'less [file]', '/ search q quit'],
  ['more', 4, null, 'more big.log', 'Page forward through text.', 'Avanza página a página.', 'more [file]', 'space next'],
  ['nl', 4, null, 'nl app.log', 'Number lines in a file.', 'Numera líneas de un archivo.', 'nl [file]', '-ba all lines'],
  ['diff', 4, null, 'diff a.txt b.txt', 'Compare two files line by line.', 'Compara dos archivos línea a línea.', 'diff file1 file2', '-u unified'],
  ['comm', 4, null, 'comm a b', 'Compare two sorted files.', 'Compara dos archivos ordenados.', 'comm file1 file2', '-12 suppress cols'],
  ['locate', 4, null, 'locate nginx.conf', 'Find paths by name index.', 'Encuentra rutas por índice de nombres.', 'locate pattern', 'updatedb refreshes'],
  ['whereis', 4, null, 'whereis python', 'Locate binary, source, man.', 'Ubica binario, fuente, man.', 'whereis name', '—'],
  ['strings', 4, null, 'strings bin/app', 'Print printable strings in binary.', 'Imprime cadenas legibles en binario.', 'strings file', '—'],
  ['file', 4, null, 'file data.bin', 'Guess file type.', 'Adivina tipo de archivo.', 'file path', '—'],
  ['stat', 5, null, 'stat script.sh', 'Show inode and mode details.', 'Muestra inode y modo.', 'stat path', '-c format'],
  ['chgrp', 5, 't5-chown-chgrp', 'chgrp developers share/', 'Change group ownership.', 'Cambia grupo propietario.', 'chgrp group path', '-R recursive'],
  ['id', 5, null, 'id', 'Print user and group ids.', 'Imprime ids de usuario y grupo.', 'id [user]', '-Gn groups'],
  ['groups', 5, null, 'groups', 'Print group memberships.', 'Imprime membresías de grupo.', 'groups [user]', '—'],
  ['passwd', 5, null, 'passwd', 'Change password (interactive).', 'Cambia contraseña (interactivo).', 'passwd', '—'],
  ['visudo', 5, null, 'sudo visudo', 'Edit sudoers safely.', 'Edita sudoers con seguridad.', 'visudo', '—'],
  ['apt', 6, 't6-apt', 'sudo apt update', 'Debian package index refresh.', 'Actualiza índice de paquetes Debian.', 'apt [options] command', 'update upgrade install'],
  ['apt-get', 6, null, 'sudo apt-get install curl', 'Classic Debian package tool.', 'Herramienta clásica de paquetes Debian.', 'apt-get install pkg', '-y assume yes'],
  ['dnf', 6, null, 'sudo dnf install git', 'Fedora/RHEL package manager.', 'Gestor de paquetes Fedora/RHEL.', 'dnf install pkg', '-y'],
  ['yum', 6, null, 'sudo yum install git', 'Older RHEL package manager.', 'Gestor de paquetes RHEL antiguo.', 'yum install pkg', '-y'],
  ['brew', 6, null, 'brew install jq', 'macOS Homebrew packages.', 'Paquetes Homebrew en macOS.', 'brew install formula', 'update upgrade'],
  ['winget', 6, 't6-winget', 'winget install Git.Git', 'Windows package installer.', 'Instalador de paquetes Windows.', 'winget install id', 'search list'],
  ['pip', 6, 't6-pip-npm', 'pip install requests', 'Python package installer.', 'Instalador de paquetes Python.', 'pip install pkg', '-r requirements'],
  ['pip3', 6, null, 'pip3 install -U pip', 'Python 3 pip.', 'pip de Python 3.', 'pip3 install pkg', 'list freeze'],
  ['npm', 6, null, 'npm install', 'Node.js package installer.', 'Instalador de paquetes Node.', 'npm install [pkg]', '-g global'],
  ['npx', 6, null, 'npx cowsay hi', 'Run npm package binaries once.', 'Ejecuta binarios npm una vez.', 'npx pkg', '—'],
  ['pkg', 9, 't9-pkg', 'pkg upgrade', 'Termux package manager.', 'Gestor de paquetes Termux.', 'pkg install name', 'upgrade update'],
  ['Get-Help', 7, 't1-help', 'Get-Help Get-ChildItem', 'PowerShell cmdlet help.', 'Ayuda de cmdlet PowerShell.', 'Get-Help name', '-Full -Examples'],
  ['Get-Command', 7, null, 'Get-Command *-Service', 'Discover PowerShell commands.', 'Descubre comandos PowerShell.', 'Get-Command pattern', '-CommandType'],
  ['Select-Object', 7, 't7-select', 'Get-ChildItem | Select-Object Name', 'Pick properties from objects.', 'Elige propiedades de objetos.', 'Select-Object props', '-First -Last'],
  ['Where-Object', 7, null, 'Get-Process | Where-Object CPU -gt 10', 'Filter pipeline objects.', 'Filtra objetos en pipeline.', 'Where-Object scriptblock', '-Filter'],
  ['ForEach-Object', 7, null, '1..3 | ForEach-Object { $_ }', 'Run script per pipeline item.', 'Ejecuta script por elemento.', 'ForEach-Object { }', '% alias'],
  ['ConvertTo-Json', 7, 't7-csv-json', 'Get-Date | ConvertTo-Json', 'Serialize objects to JSON.', 'Serializa objetos a JSON.', 'ConvertTo-Json', '-Depth'],
  ['ConvertFrom-Json', 7, null, "cat data.json | ConvertFrom-Json", 'Parse JSON to objects.', 'Parsea JSON a objetos.', 'ConvertFrom-Json', '—'],
  ['Import-Csv', 7, null, 'Import-Csv data.csv', 'Load CSV as objects.', 'Carga CSV como objetos.', 'Import-Csv path', '-Delimiter'],
  ['Export-Csv', 7, null, 'Get-Process | Export-Csv out.csv', 'Save objects as CSV.', 'Guarda objetos como CSV.', 'Export-Csv path', '-NoTypeInformation'],
  ['ps', 8, 't8-ps', 'ps aux', 'List running processes.', 'Lista procesos en ejecución.', 'ps [options]', 'aux ww'],
  ['top', 8, null, 'top', 'Interactive process monitor.', 'Monitor interactivo de procesos.', 'top', 'q quit'],
  ['htop', 8, null, 'htop', 'Friendly process viewer.', 'Visor de procesos amigable.', 'htop', 'F10 quit'],
  ['kill', 8, 't8-kill', 'kill 1234', 'Send signal to process.', 'Envía señal a proceso.', 'kill [-signal] pid', '-9 force'],
  ['killall', 8, null, 'killall nginx', 'Kill processes by name.', 'Mata procesos por nombre.', 'killall name', '—'],
  ['df', 8, null, 'df -h', 'Disk space usage.', 'Uso de espacio en disco.', 'df [path]', '-h human'],
  ['du', 8, null, 'du -sh *', 'Directory size usage.', 'Tamaño de directorios.', 'du [path]', '-s summary -h'],
  ['free', 8, null, 'free -h', 'Memory usage snapshot.', 'Instantánea de memoria.', 'free', '-h human'],
  ['uptime', 8, null, 'uptime', 'How long system has been up.', 'Tiempo que lleva encendido el sistema.', 'uptime', '—'],
  ['uname', 8, null, 'uname -a', 'Kernel and architecture info.', 'Info de kernel y arquitectura.', 'uname [options]', '-a all'],
  ['journalctl', 8, 't8-logs', 'journalctl -u nginx -n 50', 'Systemd journal logs.', 'Logs del journal de systemd.', 'journalctl', '-u unit -f follow'],
  ['dmesg', 8, null, 'dmesg | tail', 'Kernel ring buffer messages.', 'Mensajes del buffer del kernel.', 'dmesg', '-T timestamps'],
  ['systemctl', 8, 't8-systemctl', 'systemctl status nginx', 'Control systemd services.', 'Controla servicios systemd.', 'systemctl cmd service', 'start stop restart'],
  ['service', 8, null, 'sudo service nginx status', 'SysV service control.', 'Control de servicios SysV.', 'service name cmd', '—'],
  ['ss', 13, 't13-ports-listen', 'ss -lntp', 'Show sockets and listeners.', 'Muestra sockets y listeners.', 'ss [options]', '-l listen -p processes'],
  ['netstat', 13, null, 'netstat -lntp', 'Legacy socket listing.', 'Listado de sockets legado.', 'netstat', '-l -p'],
  ['lsof', 13, null, 'lsof -i :8080', 'List open files and ports.', 'Lista archivos y puertos abiertos.', 'lsof [options]', '-i internet'],
  ['git init', 10, 't10-init', 'git init', 'Create a new Git repository.', 'Crea un repositorio Git nuevo.', 'git init [dir]', '—'],
  ['git clone', 10, 't10-clone', 'git clone url', 'Copy remote repository.', 'Copia repositorio remoto.', 'git clone url [dir]', '--depth shallow'],
  ['git status', 10, 't10-status', 'git status', 'Show working tree status.', 'Muestra estado del árbol de trabajo.', 'git status', '-sb short'],
  ['git add', 10, 't10-add', 'git add .', 'Stage changes for commit.', 'Prepara cambios para commit.', 'git add paths', '-p patch'],
  ['git commit', 10, 't10-commit', 'git commit -m "msg"', 'Record staged snapshot.', 'Registra snapshot preparado.', 'git commit', '-m message -a'],
  ['git log', 10, 't10-log', 'git log --oneline -5', 'Show commit history.', 'Muestra historial de commits.', 'git log', '--oneline --graph'],
  ['git diff', 10, 't10-diff', 'git diff', 'Show unstaged changes.', 'Muestra cambios sin stage.', 'git diff', '--staged'],
  ['git branch', 10, 't10-branch', 'git branch feature', 'List or create branches.', 'Lista o crea ramas.', 'git branch [name]', '-d delete'],
  ['git checkout', 10, 't10-checkout', 'git checkout main', 'Switch branches or restore files.', 'Cambia ramas o restaura archivos.', 'git checkout target', '-b new branch'],
  ['git merge', 10, 't10-merge', 'git merge feature', 'Integrate branch history.', 'Integra historial de rama.', 'git merge branch', '--no-ff'],
  ['git pull', 10, 't10-pull', 'git pull origin main', 'Fetch and merge remote.', 'Trae y fusiona remoto.', 'git pull remote branch', '--rebase'],
  ['git push', 10, 't10-push', 'git push origin main', 'Upload commits to remote.', 'Sube commits al remoto.', 'git push remote branch', '-u set upstream'],
  ['git remote', 10, 't10-remote', 'git remote -v', 'Manage remote URLs.', 'Gestiona URLs remotas.', 'git remote', 'add remove -v'],
  ['git stash', 10, null, 'git stash push', 'Temporarily shelve changes.', 'Guarda cambios temporalmente.', 'git stash', 'pop list'],
  ['git fetch', 10, null, 'git fetch origin', 'Download objects without merge.', 'Descarga objetos sin fusionar.', 'git fetch remote', '--prune'],
  ['git reset', 10, null, 'git reset --hard HEAD~1', 'Move branch pointer (dangerous).', 'Mueve puntero de rama (peligroso).', 'git reset target', '--soft --mixed --hard'],
  ['git restore', 10, null, 'git restore file.txt', 'Restore working tree files.', 'Restaura archivos del árbol.', 'git restore paths', '--staged'],
  ['host', 11, 't11-dns', 'host example.com', 'DNS lookup utility.', 'Utilidad de consulta DNS.', 'host name', '-t type'],
  ['dig', 11, null, 'dig example.com', 'Detailed DNS query.', 'Consulta DNS detallada.', 'dig name', '+short'],
  ['traceroute', 11, 't11-traceroute', 'traceroute example.com', 'Trace network hops.', 'Traza saltos de red.', 'traceroute host', '-n numeric'],
  ['nc', 11, 't11-ports', 'nc -zv host 443', 'Netcat connect/scan helper.', 'Ayuda de conexión/escaneo netcat.', 'nc [options] host port', '-zv scan'],
  ['curl -I', 11, 't11-curl', 'curl -I https://example.com', 'Fetch HTTP headers only.', 'Obtiene solo cabeceras HTTP.', 'curl -I url', '-L follow'],
  ['curl -O', 11, null, 'curl -O https://example.com/f.zip', 'Download file keeping name.', 'Descarga archivo conservando nombre.', 'curl -O url', '-o rename'],
  ['ifconfig', 11, null, 'ifconfig', 'Legacy interface addresses.', 'Direcciones de interfaz legado.', 'ifconfig', 'ip addr modern'],
  ['ip', 11, null, 'ip addr show', 'Modern network config tool.', 'Herramienta moderna de red.', 'ip [options] object', 'addr route link'],
  ['route', 11, null, 'route -n', 'Kernel routing table.', 'Tabla de rutas del kernel.', 'route', '-n numeric'],
  ['Test-NetConnection', 11, null, 'Test-NetConnection example.com -Port 443', 'PowerShell connectivity test.', 'Prueba de conectividad PowerShell.', 'Test-NetConnection host', '-Port'],
  ['ssh', 12, 't12-ssh', 'ssh user@host', 'Secure remote shell login.', 'Inicio de sesión remota segura.', 'ssh [user@]host [cmd]', '-i identity -p port'],
  ['scp', 12, 't12-scp', 'scp file user@host:~/', 'Copy files over SSH.', 'Copia archivos por SSH.', 'scp src dest', '-r recursive'],
  ['sftp', 12, null, 'sftp user@host', 'Interactive SFTP file transfer.', 'Transferencia SFTP interactiva.', 'sftp user@host', 'put get'],
  ['ssh-keygen', 12, 't12-keys', 'ssh-keygen -t ed25519', 'Generate SSH key pair.', 'Genera par de claves SSH.', 'ssh-keygen', '-t type -f file'],
  ['ssh-copy-id', 12, null, 'ssh-copy-id user@host', 'Install public key on server.', 'Instala clave pública en servidor.', 'ssh-copy-id user@host', '—'],
  ['bash', 14, 't14-bash', 'bash script.sh', 'Run Bash interpreter on script.', 'Ejecuta intérprete Bash en script.', 'bash script [args]', '-x trace'],
  ['sh', 14, null, 'sh script.sh', 'POSIX shell interpreter.', 'Intérprete shell POSIX.', 'sh script', '—'],
  ['source', 14, null, 'source ./env.sh', 'Run script in current shell.', 'Ejecuta script en shell actual.', 'source file', '. file alias'],
  ['set', 14, null, 'set -euo pipefail', 'Change shell options.', 'Cambia opciones del shell.', 'set [options]', '-e exit on error'],
  ['read', 14, null, 'read -p "name? " n', 'Read line into variable.', 'Lee línea en variable.', 'read [options] var', '-p prompt'],
  ['printf', 14, null, 'printf "%s\\n" hi', 'Formatted print (portable).', 'Impresión formateada (portable).', 'printf format args', '—'],
  ['test', 14, null, 'test -f file.txt', 'Evaluate file/string tests.', 'Evalúa pruebas de archivo/cadena.', 'test expr', '[ expr ]'],
  ['[', 14, null, '[ -d dir ]', 'test builtin synonym.', 'Sinónimo del builtin test.', '[ expression ]', '—'],
  ['python3', 16, 't16-python', 'python3 script.py', 'Run Python 3 interpreter.', 'Ejecuta intérprete Python 3.', 'python3 [script] [args]', '-m module'],
  ['python', 16, null, 'python --version', 'Run default Python.', 'Ejecuta Python por defecto.', 'python [options]', '-V version'],
  ['py', 16, null, 'py -3 script.py', 'Windows Python launcher.', 'Lanzador Python en Windows.', 'py [options]', '-3 -2'],
  ['virtualenv', 16, null, 'python3 -m venv .venv', 'Create virtual environment.', 'Crea entorno virtual.', 'python -m venv dir', '—'],
  ['tar -czf', 22, 't22-tar', 'tar -czf bundle.tar.gz dir/', 'Create gzip-compressed tar.', 'Crea tar comprimido con gzip.', 'tar -czf archive path', '-xzf extract'],
  ['tar -xzf', 22, null, 'tar -xzf bundle.tar.gz', 'Extract tar.gz archive.', 'Extrae archivo tar.gz.', 'tar -xzf file', '-C dir'],
  ['gunzip', 22, 't22-gzip', 'gunzip file.gz', 'Decompress .gz file.', 'Descomprime archivo .gz.', 'gunzip file.gz', '-k keep'],
  ['zcat', 22, null, 'zcat file.gz', 'View gzipped file to stdout.', 'Muestra archivo gz a stdout.', 'zcat file.gz', '—'],
  ['unzip', 22, 't22-zip', 'unzip archive.zip', 'Extract zip archive.', 'Extrae archivo zip.', 'unzip file [paths]', '-l list'],
  ['Expand-Archive', 22, 't22-compress-archive', 'Expand-Archive -Path a.zip -DestinationPath out', 'PowerShell unzip.', 'Descomprime zip en PowerShell.', 'Expand-Archive', '-Force'],
  ['sed -i', 20, 't20-sed', "sed -i 's/foo/bar/' file", 'In-place stream edit.', 'Edición en flujo in-place.', 'sed script file', '-i inplace -n'],
  ['awk', 20, 't20-awk', "awk '{print $1}' file", 'Pattern scanning and fields.', 'Escaneo por patrones y campos.', 'awk program file', '-F separator'],
  ['cut', 20, 't20-cut', 'cut -d, -f1 data.csv', 'Extract columns.', 'Extrae columnas.', 'cut -d delim -f fields', '-f fields'],
  ['tr', 20, 't20-tr', 'tr a-z A-Z', 'Translate/delete characters.', 'Traduce/borra caracteres.', 'tr set1 set2', '-d delete'],
  ['tee -a', 19, 't19-tee', 'echo hi | tee -a log.txt', 'Append stdout to file and screen.', 'Añade stdout a archivo y pantalla.', 'tee [-a] file', '-a append'],
  ['2>&1', 19, 't19-stderr-redirect', 'cmd 2>&1', 'Merge stderr into stdout.', 'Fusiona stderr en stdout.', 'cmd 2>&1', '—'],
  ['/dev/null', 19, 't19-dev-null', 'cmd 2>/dev/null', 'Discard stderr.', 'Descarta stderr.', '> /dev/null', '—'],
  ['command -v', 21, 't21-which', 'command -v python3', 'POSIX command lookup.', 'Búsqueda POSIX de comando.', 'command -v name', '—'],
  ['printenv', 21, 't21-env', 'printenv PATH', 'Print environment variables.', 'Imprime variables de entorno.', 'printenv [name]', '—'],
  ['source ~/.bashrc', 21, 't21-profile', 'source ~/.bashrc', 'Reload shell startup file.', 'Recarga archivo de inicio del shell.', 'source file', '—'],
  ['crontab', 18, null, 'crontab -e', 'Edit user cron schedule.', 'Edita cron del usuario.', 'crontab -e', '-l list'],
  ['screen', 12, null, 'screen -S work', 'Terminal multiplexer session.', 'Sesión multiplexor de terminal.', 'screen', '-S name -r attach'],
  ['tmux', 12, null, 'tmux new -s work', 'Terminal multiplexer.', 'Multiplexor de terminal.', 'tmux', 'new attach kill'],
  ['watch', 13, null, 'watch -n2 df -h', 'Repeat command periodically.', 'Repite comando periódicamente.', 'watch cmd', '-n interval'],
  ['sleep', 14, null, 'sleep 2', 'Pause for seconds.', 'Pausa por segundos.', 'sleep seconds', '—'],
  ['date', 1, null, 'date -Iseconds', 'Print or set system date.', 'Imprime o fija fecha del sistema.', 'date [options]', '-u UTC'],
  ['cal', 1, null, 'cal', 'Print calendar.', 'Imprime calendario.', 'cal [month year]', '—'],
  ['bc', 14, null, 'echo "1+1" | bc', 'Arbitrary precision calculator.', 'Calculadora de precisión arbitraria.', 'bc', '—'],
  ['openssl', 17, null, 'openssl rand -hex 16', 'Crypto toolkit CLI.', 'CLI de herramientas cripto.', 'openssl command', 'rand s_client'],
  ['gpg', 17, null, 'gpg --list-keys', 'OpenPGP encryption tool.', 'Herramienta OpenPGP.', 'gpg command', '--encrypt --decrypt'],
  ['sha256sum', 17, null, 'sha256sum file', 'Compute SHA-256 checksum.', 'Calcula suma SHA-256.', 'sha256sum files', '-c check'],
  ['base64', 4, null, 'base64 file.bin', 'Encode/decode base64.', 'Codifica/decodifica base64.', 'base64 [file]', '-d decode'],
  ['tar', 22, 't22-tar', 'tar -cf arc.tar dir/', 'Create tar archive.', 'Crea archivo tar.', 'tar -cf out dir', '-xf extract'],
  ['gzip', 22, 't22-gzip', 'gzip big.log', 'Compress with gzip.', 'Comprime con gzip.', 'gzip file', '-d decompress'],
  ['zip', 22, 't22-zip', 'zip -r out.zip dir/', 'Create zip archive.', 'Crea archivo zip.', 'zip archive paths', '-r recursive'],
  ['Compress-Archive', 22, 't22-compress-archive', 'Compress-Archive -Path x -DestinationPath a.zip', 'PowerShell zip create.', 'Crea zip en PowerShell.', 'Compress-Archive', '—'],
];

// From lessons (reference or example)
const fromLessons = [];
for (const lesson of LESSONS) {
  const refs = lesson.reference?.length
    ? lesson.reference
    : [
        {
          name: (lesson.example || '').trim().split(/\s+/)[0]?.replace(/^["']|["']$/g, ''),
          example: lesson.example,
          purpose: lesson.what,
        },
      ];
  for (const r of refs) {
    if (!r?.name) continue;
    fromLessons.push({
      name: r.name,
      track: lesson.track,
      lessonId: lesson.id,
      example: r.example || r.name,
      purpose: r.purpose || lesson.what,
      syntax: r.syntax || { en: `${r.name} [options] [args]`, es: `${r.name} [opciones] [args]` },
      flags: r.flags || { en: 'See lesson for flags.', es: 'Mira la lección para flags.' },
    });
  }
}

// Track catalog commands
const fromTracks = [];
for (const t of TRACKS) {
  for (const cmd of t.commands || []) {
    fromTracks.push({
      name: cmd,
      track: t.id,
      example: cmd,
      purpose: {
        en: `Representative command for track ${t.id}: ${t.title.en}`,
        es: `Comando representativo del track ${t.id}: ${t.title.es}`,
      },
      syntax: { en: `${cmd} — see lesson reference`, es: `${cmd} — ver referencia de lección` },
      flags: { en: 'Track-specific; open linked lesson.', es: 'Depende del track; abre la lección.' },
    });
  }
}

function toEntry(row) {
  const [name, track, lessonId, example, en, es, syntax, flagsEn] = row;
  return {
    name,
    track,
    lessonId: lessonId || undefined,
    example,
    purpose: { en, es: es || en },
    syntax: {
      en: syntax || `${name} [options] [arguments]`,
      es: syntax || `${name} [opciones] [argumentos]`,
    },
    flags: {
      en: flagsEn || 'See --help or man.',
      es: 'Ver --help o man.',
    },
  };
}

const map = new Map();

function merge(entry) {
  if (!entry?.name) return;
  const key = entry.name;
  const prev = map.get(key);
  if (!prev || (entry.lessonId && !prev.lessonId)) {
    map.set(key, {
      track: entry.track,
      lessonId: entry.lessonId || prev?.lessonId,
      example: entry.example || key,
      purpose: entry.purpose,
      syntax: entry.syntax,
      flags: entry.flags,
    });
  }
}

for (const row of seeds) merge(toEntry(row));
for (const e of fromLessons) merge(e);
for (const e of fromTracks) merge(e);

if (map.size < 150) {
  console.error(`Only ${map.size} commands — expected 150+`);
  process.exit(1);
}

const lines = [
  '/**',
  ' * Command Reference entries for track catalog commands not covered by a live lesson row.',
  ' * Generated + curated — purpose/syntax/flags in EN/ES.',
  ' * @type {Record<string, { purpose: { en: string, es: string }, syntax: { en: string, es: string }, flags: { en: string, es: string }, example: string, lessonId?: string, track: number }>}',
  ' */',
  'export const COMMAND_EXTRAS = {',
];

for (const name of [...map.keys()].sort()) {
  const e = map.get(name);
  const safeName = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name) ? name : `'${name.replace(/'/g, "\\'")}'`;
  const lit = (s) => JSON.stringify(s);
  lines.push(`  ${safeName}: {`);
  lines.push(`    track: ${e.track},`);
  if (e.lessonId) lines.push(`    lessonId: ${lit(e.lessonId)},`);
  lines.push(`    example: ${lit(e.example)},`);
  lines.push(`    purpose: { en: ${lit(e.purpose.en)}, es: ${lit(e.purpose.es)} },`);
  lines.push(`    syntax: { en: ${lit(e.syntax.en)}, es: ${lit(e.syntax.es)} },`);
  lines.push(`    flags: { en: ${lit(e.flags.en)}, es: ${lit(e.flags.es)} },`);
  lines.push('  },');
}
lines.push('};');
lines.push('');

fs.writeFileSync(outPath, lines.join('\n'));
console.log(`Wrote ${map.size} commands to ${outPath}`);