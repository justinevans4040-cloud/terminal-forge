import { tokenizeLine, splitStatements, splitPipes } from './lexer.js';
import { expandArgs, expandVars } from './expand.js';
import {
  cloneTree,
  file,
  findByName,
  formatListing,
  getNode,
  isDir,
  isFile,
  joinPath,
  listDir,
  mkdirPath,
  moveNode,
  removePath,
  resolvePath,
  touchFile,
  writeFileContent,
} from './fsTree.js';
import { ensureNodeMeta, formatModeLong } from './fsPermissions.js';
import { createGitContext, runGit } from './gitState.js';

const DEFAULT_ENV = {
  HOME: '/home/justi',
  USER: 'justi',
  SHELL: '/bin/bash',
  PATH: '/usr/local/bin:/usr/bin:/bin',
  PWD: '/home/justi',
  OLDPWD: '/home/justi',
};

export function createShellSession({ root, cwd, home = '/home/justi', env } = {}) {
  const session = {
    home,
    cwd: cwd || home,
    oldpwd: cwd || home,
    root: cloneTree(root || { projects: {} }),
    env: { ...DEFAULT_ENV, HOME: home, PWD: cwd || home, ...(env || {}) },
    lastExit: 0,
    sudoValidUntil: 0,
    history: [],
    git: createGitContext(),
  };
  ensureNodeMeta(session.root, true);
  return session;
}

export function shellPrompt(session) {
  const short = session.cwd === session.home ? '~' : session.cwd.replace(session.home, '~');
  return `justi@justinlenovo:${short}$`;
}

function msg(lang, en, es) {
  return lang === 'es' ? es : en;
}

function runSimple(session, tokens, lang, io) {
  const argv = expandArgs(session.root, session.cwd, session.home, session.env, tokens, session.lastExit ?? 0);
  if (!argv.length) return 0;
  if (argv[0].toLowerCase() === 'sudo') {
    const flag = argv[1];
    if (flag === '-v') {
      session.sudoValidUntil = Date.now() + 5 * 60 * 1000;
      return 0;
    }
    if (flag === '-k') {
      session.sudoValidUntil = 0;
      return 0;
    }
    return runSimple(session, argv.slice(1), lang, io);
  }
  let cmd = argv[0];
  const args = argv.slice(1);
  const low = cmd.toLowerCase();

  const alias = {
    dir: 'ls',
    'get-childitem': 'ls',
    gci: 'ls',
    'get-location': 'pwd',
    gl: 'pwd',
    'set-location': 'cd',
    sl: 'cd',
    chdir: 'cd',
    type: 'cat',
    'get-content': 'cat',
    gc: 'cat',
    move: 'mv',
    'move-item': 'mv',
    ren: 'mv',
    'rename-item': 'mv',
    cls: 'clear',
    'clear-host': 'clear',
  };
  cmd = alias[low] || low;

  if (cmd === 'true') return 0;
  if (cmd === 'false') return 1;
  if (cmd === 'pwd') {
    io.stdout += session.cwd + '\n';
    return 0;
  }
  if (cmd === 'whoami') {
    io.stdout += 'justi\n';
    return 0;
  }
  if (cmd === 'echo') {
    const echoArgs = args[0] === '-e' ? args.slice(1) : args;
    const parts = echoArgs.map((a) => expandVars(a, session.env, session.home, session.lastExit));
    let text = parts.join(' ');
    if (args[0] === '-e') text = text.replace(/\\n/g, '\n');
    io.stdout += `${text}${text.endsWith('\n') ? '' : '\n'}`;
    return 0;
  }
  if (cmd === 'chown' || cmd === 'chgrp') {
    return 0;
  }
  if (cmd === 'apt' || cmd === 'apt-get') {
    io.stdout += msg(lang, 'Reading package lists... Done\n', 'Leyendo listas de paquetes... Listo\n');
    return 0;
  }
  if (cmd === 'sleep') {
    return 0;
  }
  if (cmd === 'exit' || cmd === 'logout') {
    return 0;
  }
  if (cmd === 'history') {
    io.stdout += session.history.map((h, i) => `${i + 1}  ${h}`).join('\n') + '\n';
    return 0;
  }
  if (cmd === 'id') {
    io.stdout += 'uid=1000(justi) gid=1000(justi) groups=1000(justi)\n';
    return 0;
  }
  if (cmd === 'groups') {
    io.stdout += 'justi sudo\n';
    return 0;
  }
  if (cmd === 'getent') {
    io.stdout += 'justi:x:1000:1000:justi,,,:/home/justi:/bin/bash\n';
    return 0;
  }
  if (cmd === 'ps') {
    io.stdout += 'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\njusti        1  0.0  0.1   4000  1000 pts/0    S+   09:00   0:00 bash\n';
    return 0;
  }
  if (cmd === 'df') {
    const human = args.some((a) => a === '-h' || a === '-H' || a === '-hH');
    io.stdout += human
      ? 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/root        20G   8G   11G  43% /\n'
      : 'Filesystem     1K-blocks    Used Available Use% Mounted on\n';
    return 0;
  }
  if (cmd === 'du') {
    io.stdout += `${args.includes('-s') ? '4096' : '4096'}	projects\n`;
    return 0;
  }
  if (cmd === 'lsblk') {
    io.stdout += 'NAME MAJ:MIN RM SIZE RO TYPE MOUNTPOINTS\nsda    8:0    0  20G  0 disk /\n';
    return 0;
  }
  if (cmd === 'free') {
    io.stdout += '              total        used        free\nMem:           7936        2048        5890\n';
    return 0;
  }
  if (cmd === 'uname') {
    io.stdout += 'Linux justinlenovo 6.1.0 x86_64 GNU/Linux\n';
    return 0;
  }
  if (cmd === 'top') {
    io.stdout += 'load average: 0.05, 0.02, 0.01\n';
    return 0;
  }
  if (cmd === 'ss') {
    if (session.ssListen) {
      io.stdout += String(session.ssListen).trimEnd() + '\n';
      return 0;
    }
    const want = args.join(' ').toLowerCase();
    if (want.includes('-t') || want.includes('listen') || want.includes(':')) {
      io.stdout += 'tcp   LISTEN 0 128 *:22 *:* users:(("sshd",pid=10,fd=3))\n';
      return 0;
    }
    io.stdout += 'tcp   LISTEN 0 128 *:22 *:* users:(("sshd",pid=10,fd=3))\n';
    return 0;
  }
  if (cmd === 'lsof') {
    const portArg = args.find((a) => /^-i/.test(a)) || args.find((a) => /:\d+/.test(a));
    if (session.lsofPort && (portArg?.includes(String(session.lsofPort)) || args.some((a) => a.includes(String(session.lsofPort))))) {
      io.stdout += `api-stub ${session.lsofPort}/tcp (LISTEN) justi 4242\n`;
      return 0;
    }
    io.stderr += msg(lang, 'lsof: no matches\n', 'lsof: sin coincidencias\n');
    return 1;
  }
  if (cmd === 'crontab') {
    if (args[0] === '-l') {
      io.stdout +=
        session.cronTabLines?.join('\n') ||
        '# no crontab for justi\n';
      if (!io.stdout.endsWith('\n')) io.stdout += '\n';
      return 0;
    }
    return 0;
  }
  if (cmd === 'jobs') {
    io.stdout += '[1]+  Stopped    sleep 999\n';
    return 0;
  }
  if (cmd === 'tmux') {
    const sub = args[0];
    if (sub === 'list-sessions' || sub === 'ls') {
      io.stdout += 'work: 1 windows (created Thu Aug  7 10:00:00 2025)\n';
      return 0;
    }
    if (sub === 'split-window') {
      io.stdout += msg(lang, '(pane split simulated)\n', '(división de panel simulada)\n');
      return 0;
    }
    if (sub === 'new' || (sub === 'new-session' && args.includes('-s'))) {
      return 0;
    }
    return 0;
  }
  if (cmd === 'screen') {
    if (args[0] === '-ls') {
      io.stdout += 'There is a screen on:\n\t12345.job\t(Detached)\n';
      return 0;
    }
    return 0;
  }
  if (cmd === 'umask') {
    io.stdout += '0022\n';
    return 0;
  }
  if (cmd === 'alias') {
    return 0;
  }
  if (cmd === 'curl') {
    io.stdout += 'HTTP/1.1 200 OK\ncontent-type: text/html\n\n';
    return 0;
  }
  if (cmd === 'tee') {
    const dst = args[args.length - 1];
  const text = io.stdin || `${args.slice(0, -1).join(' ')}\n`;
    if (dst && !dst.startsWith('-')) {
      const abs = resolvePath(session.cwd, dst, session.home);
      writeFileContent(session.root, abs, text.trim() + '\n');
    }
    io.stdout += text.endsWith('\n') ? text : text + '\n';
    return 0;
  }
  if (cmd === 'cut') {
    let delim = ',';
    let field = 1;
    const files = [];
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '-d' && args[i + 1]) {
        delim = args[i + 1].replace(/^['"]|['"]$/g, '');
        i += 1;
      } else if (args[i].startsWith('-f')) field = parseInt(args[i].replace('-f', ''), 10) || 1;
      else if (!args[i].startsWith('-')) files.push(args[i]);
    }
    const text = (files[0] ? fileText(session, files[0]) : '') || io.stdin;
    const lines = text.split('\n').filter(Boolean);
    io.stdout += lines.map((l) => l.split(delim)[field - 1] || l).join('\n') + '\n';
    return 0;
  }
  if (cmd === 'tr') {
    const from = args[0] || 'a-z';
    const to = args[1] || 'A-Z';
    let text = io.stdin;
    if (from === 'a-z' && to === 'A-Z') {
      io.stdout += text.toUpperCase() + (text.endsWith('\n') ? '' : '\n');
      return 0;
    }
    io.stdout += text + '\n';
    return 0;
  }
  if (cmd === 'sed') {
    const expr = args.find((a) => a.startsWith('s/')) || args[0] || '';
    const fileArg = args.filter((a) => !a.startsWith('s/') && !a.startsWith('-')).pop();
    let text = io.stdin || (fileArg ? fileText(session, fileArg) : '') || '';
    const m = expr.match(/^s\/(.+)\/(.+)\//);
    if (m) text = text.split('\n').map((l) => l.replace(new RegExp(m[1], 'g'), m[2])).join('\n');
    io.stdout += text + (text.endsWith('\n') ? '' : '\n');
    return 0;
  }
  if (cmd === 'awk') {
    const file = args[args.length - 1];
    let text = fileText(session, file) || io.stdin;
    const lines = text.split('\n').filter(Boolean);
    io.stdout += lines.map((l) => l.split(/\s+/)[0]).join('\n') + '\n';
    return 0;
  }
  if (cmd === 'tar') {
    const out = args.find((a) => a.endsWith('.tar') || a.endsWith('.tgz'));
    if (out) {
      const abs = resolvePath(session.cwd, out, session.home);
      writeFileContent(session.root, abs, 'tar archive\n');
    }
    return 0;
  }
  if (cmd === 'zip') {
    return 0;
  }
  if (cmd === 'python' || cmd === 'python3') {
    const joined = args.join(' ');
    if (args.includes('--version')) {
      io.stdout += 'Python 3.11.0\n';
      return 0;
    }
    if (args[0] === '-m' && args[1] === 'venv') return 0;
    if (args[0] === '-c') {
      const code = args.slice(1).join(' ');
      if (code.includes('print(2+2)')) io.stdout += '4\n';
      else if (code.includes('pathlib') || code.includes('Path')) io.stdout += `${session.cwd}\n`;
      else io.stdout += '\n';
      return 0;
    }
    const py = args[0];
    const node = getNode(session.root, resolvePath(session.cwd, py, session.home));
    if (node && isFile(node) && node.content.includes('print')) {
      const m = node.content.match(/print\(["'](\w+)["']\)/);
      io.stdout += (m ? m[1] : 'hi') + '\n';
    }
    return 0;
  }
  if (cmd === 'which') {
    const name = args[0];
    const builtins = { grep: '/usr/bin/grep', git: '/usr/bin/git', python: '/usr/bin/python3' };
    if (builtins[name]) {
      io.stdout += `${builtins[name]}\n`;
      return 0;
    }
    return 1;
  }
  if (cmd === 'export') {
    const eq = args.join(' ').indexOf('=');
    if (eq > 0) {
      const key = args.join(' ').slice(0, eq);
      const val = args.join(' ').slice(eq + 1);
      session.env[key] = val;
    }
    return 0;
  }
  if (cmd === 'env' || cmd === 'printenv') {
    io.stdout += Object.entries(session.env).map(([k, v]) => `${k}=${v}`).join('\n') + '\n';
    return 0;
  }
  if (cmd === 'cd') {
    if (!args.length || args[0] === '~') {
      session.oldpwd = session.cwd;
      session.cwd = session.home;
      session.env.PWD = session.cwd;
      session.env.OLDPWD = session.oldpwd;
      return 0;
    }
    if (args[0] === '-') {
      const n = session.oldpwd;
      session.oldpwd = session.cwd;
      session.cwd = n;
      session.env.PWD = session.cwd;
      io.stdout += session.cwd + '\n';
      return 0;
    }
    const target = resolvePath(session.cwd, expandVars(args[0], session.env, session.home), session.home);
    const node = getNode(session.root, target);
    if (!node) {
      io.stderr += msg(lang, `cd: no such file or directory: ${args[0]}\n`, `cd: no existe: ${args[0]}\n`);
      return 1;
    }
    if (!isDir(node)) {
      io.stderr += msg(lang, `cd: not a directory: ${args[0]}\n`, `cd: no es un directorio: ${args[0]}\n`);
      return 1;
    }
    session.oldpwd = session.cwd;
    session.cwd = target;
    session.env.PWD = session.cwd;
    session.env.OLDPWD = session.oldpwd;
    return 0;
  }
  if (cmd === 'clear') {
    io.clear = true;
    return 0;
  }
  if (cmd === 'ls') {
    return cmdLs(session, args, lang, io);
  }
  if (cmd === 'cat') {
    return cmdCat(session, args, lang, io);
  }
  if (cmd === 'mkdir') {
    return cmdMkdir(session, args, lang, io);
  }
  if (cmd === 'touch') {
    return cmdTouch(session, args, lang, io);
  }
  if (cmd === 'rm') {
    return cmdRm(session, args, lang, io);
  }
  if (cmd === 'mv') {
    return cmdMv(session, args, lang, io);
  }
  if (cmd === 'cp') {
    return cmdCp(session, args, lang, io);
  }
  if (cmd === 'find') {
    return cmdFind(session, args, lang, io);
  }
  if (cmd === 'grep') {
    return cmdGrep(session, args, lang, io);
  }
  if (cmd === 'printf') {
    if (args[0] === '%s\\n' || args[0] === '%s\n') {
      io.stdout += args.slice(1).join('\n') + '\n';
      return 0;
    }
    let text = args.join(' ').replace(/\\n/g, '\n');
    io.stdout += text + (text.endsWith('\n') ? '' : '\n');
    return 0;
  }
  if (cmd === 'sort') {
    return cmdSort(session, args, io);
  }
  if (cmd === 'wc') {
    return cmdWc(session, args, io);
  }
  if (cmd === 'head') {
    return cmdHead(session, args, io);
  }
  if (cmd === 'tail') {
    return cmdTail(session, args, io);
  }
  if (cmd === 'git') {
    return runGit(session, args, lang, io);
  }
  if (cmd === 'chown' || cmd === 'chgrp') {
    return 0;
  }
  if (cmd === 'chmod') {
    const modeArg = args.find((a) => /^[0-7]{3,4}$/.test(a) || /^[ugoa+\-=,rwxXst]+$/.test(a) || a === '+x');
    const paths = args.filter((a) => a !== modeArg);
    if (!modeArg || !paths.length) {
      io.stderr += msg(lang, 'chmod: missing operand\n', 'chmod: falta operando\n');
      return 1;
    }
    for (const p of paths) {
      const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
      const node = getNode(session.root, abs);
      if (!node) {
        io.stderr += msg(lang, `chmod: ${p}: No such file\n`, `chmod: ${p}: No existe\n`);
        return 1;
      }
      const isX = /\+x|u\+x|a\+x|ugo\+x/.test(modeArg) || modeArg === '+x';
      if (isX) {
        node.mode = isDir(node) ? '755' : '755';
      } else if (/^644$/.test(modeArg) || modeArg.includes('u+rw') || modeArg === 'u+r' || modeArg === 'ugo+r') {
        node.mode = '644';
      } else if (/^[0-7]{3,4}$/.test(modeArg) && modeArg !== '000') {
        node.mode = modeArg;
      } else if (/\+r/.test(modeArg)) {
        node.mode = '644';
      }
    }
    return 0;
  }
  if (cmd === 'command' && args[0] === '-v') {
    return runSimple(session, ['which', args[1]], lang, io);
  }
  if (cmd === 'get-host' || cmd === 'Get-Host') {
    io.stdout += 'Name: justinlenovo\n';
    return 0;
  }
  if (cmd === 'pkg') {
    io.stdout += msg(lang, 'All packages updated.\n', 'Todos los paquetes actualizados.\n');
    return 0;
  }
  if (cmd === 'ping') {
    io.stdout += msg(
      lang,
      'PING 1.1.1.1 (1.1.1.1): 56 data bytes\n64 bytes from 1.1.1.1: icmp_seq=1 ttl=57 time=12.3 ms\n',
      'PING 1.1.1.1 (1.1.1.1): 56 bytes de datos\n64 bytes desde 1.1.1.1: icmp_seq=1 ttl=57 tiempo=12.3 ms\n',
    );
    return 0;
  }
  if (low === 'apt' || low === 'apt-get') {
    const sub = args[0];
    if (sub === 'update') {
      io.stdout += msg(lang, 'Reading package lists... Done\n', 'Leyendo listas de paquetes... Hecho\n');
      return 0;
    }
    if (sub === 'install' || sub === 'remove' || sub === 'autoremove' || sub === 'upgrade') {
      return 0;
    }
  }
  if (cmd === 'uniq') {
    return cmdUniq(session, args, io);
  }
  if (cmd === 'bash') {
    let script = null;
    let passthru = [];
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '-c' && args[i + 1]) {
        script = args[i + 1];
        i += 1;
        continue;
      }
      if (args[i] === '--') {
        passthru = args.slice(i + 1);
        break;
      }
    }
  if (script) {
      const savedEnv = { ...session.env };
      passthru.forEach((v, idx) => {
        session.env[String(idx + 1)] = v;
      });
      const inner = executeShellLine(session, script, lang);
      session.env = savedEnv;
      io.stdout += inner.stdout;
      io.stderr += inner.stderr;
      if (inner.clear) io.clear = true;
      return inner.exitCode;
    }
    const scriptPath = args[0];
    if (scriptPath) {
      const abs = resolvePath(
        session.cwd,
        expandVars(scriptPath, session.env, session.home, session.lastExit ?? 0),
        session.home,
      );
      const node = getNode(session.root, abs);
      if (node && isFile(node)) {
        const savedEnv = { ...session.env };
        args.slice(1).forEach((v, idx) => {
          session.env[String(idx + 1)] = v;
        });
        const body = node.content.replace(/^\uFEFF?#!.*\n/, '');
        const inner = executeShellLine(session, body, lang);
        session.env = savedEnv;
        io.stdout += inner.stdout;
        io.stderr += inner.stderr;
        if (inner.clear) io.clear = true;
        return inner.exitCode;
      }
    }
    io.stderr += msg(lang, 'bash: missing operand\n', 'bash: falta operando\n');
    return 2;
  }
  if (cmd.startsWith('./') || cmd.startsWith('../')) {
    const abs = resolvePath(
      session.cwd,
      expandVars(cmd, session.env, session.home, session.lastExit ?? 0),
      session.home,
    );
    const node = getNode(session.root, abs);
    if (node && isFile(node)) {
      const savedEnv = { ...session.env };
      args.forEach((v, idx) => {
        session.env[String(idx + 1)] = v;
      });
      const body = node.content.replace(/^\uFEFF?#!.*\n/, '');
      const inner = executeShellLine(session, body, lang);
      session.env = savedEnv;
      io.stdout += inner.stdout;
      io.stderr += inner.stderr;
      if (inner.clear) io.clear = true;
      return inner.exitCode;
    }
  }
  if (cmd === 'help' || cmd === '?') {
    io.stdout += msg(
      lang,
      'Teaching shell: pwd, ls, cd, cat, echo, mkdir, touch, cp, mv, rm, find, grep, sort, wc, head, tail, git, pipes (|), redirection (> >> <), &&, ||, ;, export, env\n',
      'Shell didáctico: pwd, ls, cd, cat, echo, mkdir, touch, cp, mv, rm, find, grep, sort, wc, head, tail, git, tuberías (|), redirección (> >> <), &&, ||, ;, export, env\n',
    );
    return 0;
  }

  io.stderr += msg(
    lang,
    `${argv[0]}: command not found\n`,
    `${argv[0]}: comando no encontrado\n`,
  );
  return 127;
}

function parseFlags(args, flagSpec) {
  const flags = new Set();
  const rest = [];
  for (const a of args) {
    if (a.startsWith('--help')) {
      flags.add('help');
      continue;
    }
    if (a.startsWith('-') && a.length > 1 && !a.startsWith('--')) {
      for (const ch of a.slice(1)) flags.add(ch);
    } else rest.push(a);
  }
  return { flags, rest };
}

function cmdLs(session, args, lang, io) {
  const { flags, rest } = parseFlags(args);
  if (flags.has('help')) {
    io.stdout += 'ls [-laA] [path]\n';
    return 0;
  }
  const all = flags.has('a') || flags.has('A');
  const paths = rest.length ? rest : ['.'];
  const lines = [];
  let code = 0;
  for (const p of paths) {
    const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
    const node = getNode(session.root, abs);
    if (!node) {
      io.stderr += msg(lang, `ls: cannot access '${p}': No such file or directory\n`, `ls: no se puede acceder a '${p}': No existe\n`);
      code = 2;
      continue;
    }
    if (isFile(node)) {
      lines.push(abs.split('/').pop());
      continue;
    }
    let names = listDir(node, { all });
    if (all && flags.has('l')) {
      if (flags.has('a')) {
        names = ['.', '..', ...names.filter((n) => n !== '.' && n !== '..')];
      }
    }
    if (flags.has('R')) {
      lines.push(abs + ':');
      walkLs(session, node, abs, flags, lines, all);
      continue;
    }
    if (flags.has('l')) {
      for (const name of names) {
        const child = name === '.' ? node : name === '..' ? getNode(session.root, joinPath(abs, '..')) : node[name];
        if (!child) continue;
        const isD = isDir(child);
        const sz = isFile(child) ? String(child.content || '').length : 4096;
        lines.push(formatModeLong(child.mode || (isD ? '755' : '644'), isD, 'justi', 'justi', sz, child.mtime || 'Aug 5 21:14', name));
      }
    } else {
      lines.push(formatListing(node, names, abs));
    }
  }
  io.stdout += lines.join('\n') + (lines.length ? '\n' : '');
  return code;
}

function walkLs(session, dirNode, abs, flags, lines, all) {
  const names = listDir(dirNode, { all });
  for (const name of names) {
    const child = dirNode[name];
    if (isDir(child)) {
      const sub = joinPath(abs, name);
      lines.push(sub + ':');
      walkLs(session, child, sub, flags, lines, all);
    }
  }
}

function cmdCat(session, args, lang, io) {
  if (!args.length) {
    if (io.stdin) {
      io.stdout += io.stdin + (io.stdin.endsWith('\n') ? '' : '\n');
      return 0;
    }
    io.stderr += msg(lang, 'cat: missing file operand\n', 'cat: falta el archivo\n');
    return 1;
  }
  for (const p of args) {
    const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
    const node = getNode(session.root, abs);
    if (!node) {
      io.stderr += msg(lang, `cat: ${p}: No such file or directory\n`, `cat: ${p}: No existe\n`);
      return 1;
    }
    if (isDir(node)) {
      io.stderr += msg(lang, `cat: ${p}: Is a directory\n`, `cat: ${p}: Es un directorio\n`);
      return 1;
    }
    if (node.mode === '000') {
      io.stderr += msg(lang, `cat: ${p}: Permission denied\n`, `cat: ${p}: Permiso denegado\n`);
      return 1;
    }
    io.stdout += node.content + (node.content.endsWith('\n') ? '' : '\n');
  }
  return 0;
}

function cmdMkdir(session, args, lang, io) {
  const parents = args.includes('-p');
  const paths = args.filter((a) => !a.startsWith('-'));
  if (!paths.length) {
    io.stderr += msg(lang, 'mkdir: missing operand\n', 'mkdir: falta operando\n');
    return 1;
  }
  for (const p of paths) {
    const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
    const res = mkdirPath(session.root, abs, parents);
    if (!res.ok) {
      io.stderr += msg(lang, `mkdir: ${res.error}\n`, `mkdir: ${res.error}\n`);
      return 1;
    }
  }
  return 0;
}

function cmdTouch(session, args, lang, io) {
  if (!args.length) return 0;
  for (const p of args.filter((a) => !a.startsWith('-'))) {
    const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
    const res = touchFile(session.root, abs);
    if (!res.ok) {
      io.stderr += `touch: ${res.error}\n`;
      return 1;
    }
  }
  return 0;
}

function cmdRm(session, args, lang, io) {
  const recursive = args.some((a) => a === '-r' || a === '-R' || a === '-rf' || a === '-fr');
  const paths = args.filter((a) => !a.startsWith('-'));
  if (!paths.length) {
    io.stderr += msg(lang, 'rm: missing operand\n', 'rm: falta operando\n');
    return 1;
  }
  for (const p of paths) {
    const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
    const res = removePath(session.root, abs, recursive);
    if (!res.ok) {
      io.stderr += msg(lang, `rm: ${res.error}\n`, `rm: ${res.error}\n`);
      return 1;
    }
  }
  return 0;
}

function cmdMv(session, args, lang, io) {
  if (args.length < 2) {
    io.stderr += msg(lang, 'mv: missing file operand\n', 'mv: faltan operandos\n');
    return 1;
  }
  const fromAbs = resolvePath(session.cwd, expandVars(args[0], session.env, session.home), session.home);
  const toAbs = resolvePath(session.cwd, expandVars(args[1], session.env, session.home), session.home);
  const result = moveNode(session.root, fromAbs, toAbs);
  if (!result.ok) {
    io.stderr += msg(lang, `mv: ${result.error}\n`, `mv: ${result.error}\n`);
    return 1;
  }
  return 0;
}

function cmdCp(session, args, lang, io) {
  const recursive = args.some((a) => a === '-r' || a === '-R');
  const paths = args.filter((a) => !a.startsWith('-'));
  if (paths.length < 2) {
    io.stderr += msg(lang, 'cp: missing file operand\n', 'cp: faltan operandos\n');
    return 1;
  }
  const srcAbs = resolvePath(session.cwd, expandVars(paths[0], session.env, session.home), session.home);
  const dstAbs = resolvePath(session.cwd, expandVars(paths[1], session.env, session.home), session.home);
  const src = getNode(session.root, srcAbs);
  if (!src) {
    io.stderr += msg(lang, `cp: cannot stat '${paths[0]}': No such file or directory\n`, `cp: no existe '${paths[0]}'\n`);
    return 1;
  }
  if (isDir(src) && !recursive) {
    io.stderr += msg(lang, `cp: -r not specified; omitting directory '${paths[0]}'\n`, `cp: falta -r para directorio '${paths[0]}'\n`);
    return 1;
  }
  if (isFile(src)) {
    let target = dstAbs;
    const dstNode = getNode(session.root, dstAbs);
    if (paths[1].endsWith('/') || (dstNode && isDir(dstNode))) {
      target = joinPath(dstAbs, paths[0].replace(/^.*\//, ''));
    }
    writeFileContent(session.root, target, src.content);
    return 0;
  }
  io.stderr += msg(lang, 'cp: directory copy not fully simulated\n', 'cp: copia de directorio limitada en simulación\n');
  return 1;
}

function relFromCwd(cwd, abs) {
  if (abs === cwd) return '.';
  const prefix = `${cwd}/`;
  if (abs.startsWith(prefix)) return `./${abs.slice(prefix.length)}`;
  return abs;
}

function walkFindAll(root, abs, cwd, typeFilter, out) {
  const node = getNode(root, abs);
  if (!node) return;
  const isF = isFile(node);
  const isD = isDir(node);
  if (typeFilter === 'f') {
    if (isF) out.push(relFromCwd(cwd, abs));
  } else if (typeFilter === 'd') {
    if (isD) out.push(relFromCwd(cwd, abs));
  } else {
    out.push(relFromCwd(cwd, abs));
  }
  if (isD) {
    for (const key of Object.keys(node).filter((k) => !k.startsWith('__')).sort()) {
      walkFindAll(root, joinPath(abs, key), cwd, typeFilter, out);
    }
  }
}

function cmdFind(session, args, lang, io) {
  let start = session.cwd;
  let pattern = null;
  let ignoreCase = false;
  let typeFilter = null;
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === '-name' && args[i + 1]) {
      pattern = expandVars(args[i + 1], session.env, session.home, session.lastExit).replace(
        /^['"]|['"]$/g,
        '',
      );
      i += 1;
    } else if (a === '-iname' && args[i + 1]) {
      pattern = expandVars(args[i + 1], session.env, session.home, session.lastExit).replace(
        /^['"]|['"]$/g,
        '',
      );
      ignoreCase = true;
      i += 1;
    } else if (a === '-type' && args[i + 1]) {
      typeFilter = args[i + 1] === 'f' ? 'f' : args[i + 1] === 'd' ? 'd' : null;
      i += 1;
    } else if (!a.startsWith('-')) {
      const raw = expandVars(a, session.env, session.home, session.lastExit);
      start = resolvePath(session.cwd, raw, session.home);
    }
  }
  const paths = [];
  if (pattern) {
    const hits = findByName(session.root, start, pattern, { ignoreCase });
    for (const h of hits) {
      if (typeFilter === 'f' && h.type !== 'file') continue;
      if (typeFilter === 'd' && h.type !== 'dir') continue;
      paths.push(relFromCwd(session.cwd, h.path));
    }
  } else {
    walkFindAll(session.root, start, session.cwd, typeFilter, paths);
  }
  io.stdout += paths.join('\n') + (paths.length ? '\n' : '');
  return 0;
}

function fileText(session, rel) {
  const abs = resolvePath(session.cwd, expandVars(rel, session.env, session.home), session.home);
  const node = getNode(session.root, abs);
  return node && isFile(node) ? node.content : null;
}

function cmdGrep(session, args, lang, io) {
  let recursive = false;
  let ignoreCase = false;
  let invert = false;
  let pattern = null;
  const files = [];
  for (const a of args) {
    if (a === '-r' || a === '-R') recursive = true;
    else if (a === '-i') ignoreCase = true;
    else if (a === '-v') invert = true;
    else if (!pattern && !a.startsWith('-')) pattern = a.replace(/^['"]|['"]$/g, '');
    else if (!a.startsWith('-')) files.push(a);
  }
  if (!pattern) {
    io.stderr += msg(lang, 'grep: missing pattern\n', 'grep: falta patrón\n');
    return 2;
  }
  const flags = ignoreCase ? 'i' : '';
  const re = new RegExp(pattern, flags);
  const matchLine = (line) => (invert ? !re.test(line) : re.test(line));
  if (!files.length && io.stdin) {
    let found = false;
    for (const line of io.stdin.split('\n')) {
      if (line && matchLine(line)) {
        io.stdout += `${line}\n`;
        found = true;
      }
    }
    return found ? 0 : 1;
  }
  const targets = files.length ? files : ['.'];
  let found = false;
  for (const f of targets) {
    const abs = resolvePath(session.cwd, f, session.home);
    const node = getNode(session.root, abs);
    if (node && isFile(node)) {
      for (const line of node.content.split('\n')) {
        if (line && matchLine(line)) {
          io.stdout += `${f}:${line}\n`;
          found = true;
        }
      }
    } else if (node && isDir(node) && recursive) {
      walkGrep(session.root, abs, re, (path, line) => {
        io.stdout += `${path}:${line}\n`;
        found = true;
      });
    }
  }
  return found ? 0 : 1;
}

function walkGrep(root, dirPath, re, onHit) {
  const node = getNode(root, dirPath);
  if (!node || !isDir(node)) return;
  for (const key of Object.keys(node)) {
    const child = node[key];
    const p = joinPath(dirPath, key);
    if (isFile(child)) {
      for (const line of child.content.split('\n')) {
        if (re.test(line)) onHit(p, line);
      }
    } else walkGrep(root, p, re, onHit);
  }
}

function cmdSort(session, args, io) {
  const numeric = args.includes('-n');
  const files = args.filter((a) => !a.startsWith('-'));
  let text = io.stdin;
  if (files.length) {
    const chunks = files.map((f) => fileText(session, f)).filter(Boolean);
    text = chunks.join('\n');
  }
  const input = text.trim().split('\n').filter(Boolean);
  input.sort((a, b) => (numeric ? Number(a) - Number(b) : a.localeCompare(b)));
  io.stdout += input.join('\n') + (input.length ? '\n' : '');
  return 0;
}

function cmdUniq(_session, args, io) {
  const count = args.includes('-c');
  const lines = io.stdin.split('\n').filter((l) => l.length > 0);
  const out = [];
  let prev = null;
  let n = 0;
  for (const line of lines) {
    if (line === prev) n += 1;
    else {
      if (prev !== null) out.push(count ? `${String(n).padStart(7)} ${prev}` : prev);
      prev = line;
      n = 1;
    }
  }
  if (prev !== null) out.push(count ? `${String(n).padStart(7)} ${prev}` : prev);
  io.stdout += `${out.join('\n')}\n`;
  return 0;
}

function countLines(text) {
  if (!text) return 0;
  const n = (text.match(/\n/g) || []).length;
  return text.endsWith('\n') ? n : n + 1;
}

function cmdWc(session, args, io) {
  const files = args.filter((a) => !a.startsWith('-'));
  const linesOnly = args.includes('-l');
  let text = io.stdin;
  if (files.length) {
    for (const f of files) {
      const body = fileText(session, f) ?? '';
      if (linesOnly) {
        io.stdout += `${String(countLines(body)).padStart(8)} ${f}\n`;
      } else {
        io.stdout += `${countLines(body)} ${body.split(/\s+/).filter(Boolean).length} ${body.length} ${f}\n`;
      }
    }
    return 0;
  }
  if (linesOnly) {
    io.stdout += `${countLines(text)}\n`;
    return 0;
  }
  io.stdout += `${countLines(text)} ${text.split(/\s+/).filter(Boolean).length} ${text.length}\n`;
  return 0;
}

function cmdHead(session, args, io) {
  let n = 10;
  const rest = [];
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === '-n' && args[i + 1]) {
      n = parseInt(args[i + 1], 10) || 10;
      i += 1;
    } else if (a.startsWith('-n')) n = parseInt(a.slice(2), 10) || 10;
    else if (!a.startsWith('-')) rest.push(a);
  }
  let text = io.stdin;
  if (rest.length) {
    text = rest.map((f) => fileText(session, f)).filter(Boolean).join('\n');
  }
  const lines = text.split('\n');
  io.stdout += lines.slice(0, n).join('\n') + (lines.length ? '\n' : '');
  return 0;
}

function cmdTail(session, args, io) {
  let n = 10;
  const rest = [];
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === '-n' && args[i + 1]) {
      n = parseInt(args[i + 1], 10) || 10;
      i += 1;
    } else if (a.startsWith('-n')) n = parseInt(a.slice(2), 10) || 10;
    else if (/^-\d+$/.test(a)) n = parseInt(a.slice(1), 10) || 10;
    else if (!a.startsWith('-')) rest.push(a);
  }
  let text = io.stdin;
  if (rest.length) {
    text = rest.map((f) => fileText(session, f)).filter(Boolean).join('\n');
  }
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  io.stdout += lines.slice(-n).join('\n') + (lines.length ? '\n' : '');
  return 0;
}

function applyAssignment(session, tokens) {
  if (tokens.length !== 1) return false;
  const m = String(tokens[0]).match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
  if (!m) return false;
  session.env[m[1]] = expandVars(m[2], session.env, session.home, session.lastExit);
  return true;
}

/** Execute one full input line (may include pipes, redirects, chains). */
export function executeShellLine(session, line, lang = 'en') {
  const trimmed = String(line ?? '').trim();
  if (!trimmed) {
    return { stdout: '', stderr: '', exitCode: 0, clear: false, prompt: shellPrompt(session) };
  }
  session.history.push(trimmed);
  const tokens = tokenizeLine(trimmed);
  const statements = splitStatements(tokens);
  let lastExit = 0;
  let stdout = '';
  let stderr = '';
  let clear = false;

  for (let si = 0; si < statements.length; si += 1) {
    const { tokens: stmtTokens, join } = statements[si];
    if (si > 0) {
      const op = statements[si - 1].join;
      if (op === '&&' && lastExit !== 0) break;
      if (op === '||' && lastExit === 0) break;
    }
    const stages = splitPipes(stmtTokens);
    let pipeIn = '';
    for (let stage = 0; stage < stages.length; stage += 1) {
      const stageTokens = [...stages[stage]];
      const redirects = {
        in: null,
        out: null,
        append: false,
        err: null,
        errToOut: false,
        discardOut: false,
        discardErr: false,
      };
      const cmdTokens = [];
      for (let ti = 0; ti < stageTokens.length; ti += 1) {
        const t = stageTokens[ti];
        if (t === '2>&1') {
          redirects.errToOut = true;
        } else if (t === '>&' && stageTokens[ti + 1]) {
          redirects.out = stageTokens[ti + 1];
          redirects.errToOut = true;
          ti += 1;
        } else if (t === '>' && stageTokens[ti + 1]) {
          redirects.out = stageTokens[ti + 1];
          ti += 1;
        } else if (t === '>>' && stageTokens[ti + 1]) {
          redirects.out = stageTokens[ti + 1];
          redirects.append = true;
          ti += 1;
        } else if (t === '<' && stageTokens[ti + 1]) {
          redirects.in = stageTokens[ti + 1];
          ti += 1;
        } else if (t.startsWith('2>') && t.length > 2) {
          const target = t.slice(2);
          if (target === '/dev/null') redirects.discardErr = true;
          else redirects.err = target;
        } else if ((t === '2>' || t === '2>>') && stageTokens[ti + 1]) {
          const target = stageTokens[ti + 1];
          if (target === '/dev/null') redirects.discardErr = true;
          else redirects.err = target;
          ti += 1;
        } else if (t.startsWith('>') && t.length > 1) {
          redirects.out = t.slice(1);
        } else cmdTokens.push(t);
      }
      const io = { stdin: pipeIn, stdout: '', stderr: '', clear: false };
      if (redirects.in) {
        const abs = resolvePath(session.cwd, expandVars(redirects.in, session.env, session.home, session.lastExit), session.home);
        const node = getNode(session.root, abs);
        io.stdin = node && isFile(node) ? node.content : '';
      }
      if (applyAssignment(session, cmdTokens)) {
        lastExit = 0;
      } else {
        lastExit = runSimple(session, cmdTokens, lang, io);
      }
      session.lastExit = lastExit;
      if (redirects.errToOut) {
        io.stdout += io.stderr;
        io.stderr = '';
      }
      if (io.clear) clear = true;
      if (redirects.out) {
        if (redirects.out === '/dev/null') {
          io.stdout = '';
        } else {
          const abs = resolvePath(session.cwd, redirects.out, session.home);
          writeFileContent(session.root, abs, io.stdout, redirects.append);
          io.stdout = '';
        }
      }
      if (redirects.err && !redirects.discardErr) {
        const abs = resolvePath(session.cwd, redirects.err, session.home);
        writeFileContent(session.root, abs, io.stderr, false);
        io.stderr = '';
      } else if (redirects.discardErr) {
        io.stderr = '';
      }
      pipeIn = io.stdout;
      if (stage === stages.length - 1) {
        stdout += io.stdout;
        stderr += io.stderr;
      }
    }
  }
  session.lastExit = lastExit;
  session.env.PWD = session.cwd;
  return {
    stdout: stdout.trimEnd() ? stdout : stdout,
    stderr,
    exitCode: lastExit,
    clear,
    prompt: shellPrompt(session),
  };
}

export { cloneTree, getNode, isFile, file };