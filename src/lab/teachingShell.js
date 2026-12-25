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
  let cmd = argv[0];
  const low = cmd.toLowerCase();
  const args = argv.slice(1);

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
    io.stdout += `${args.join(' ')}\n`;
    return 0;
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
  if (cmd === 'chmod') {
    const modeArg = args.find((a) => /^[0-7]{3,4}$/.test(a) || /^[ugoa+\-=,rwxXst]+$/.test(a));
    const paths = args.filter((a) => a !== modeArg);
    if (!modeArg || !paths.length) {
      io.stderr += msg(lang, 'chmod: missing operand\n', 'chmod: falta operando\n');
      return 1;
    }
    for (const p of paths) {
      const abs = resolvePath(session.cwd, expandVars(p, session.env, session.home), session.home);
      const node = getNode(session.root, abs);
      if (!node || !isFile(node)) {
        io.stderr += msg(lang, `chmod: ${p}: No such file\n`, `chmod: ${p}: No existe\n`);
        return 1;
      }
      if (/^644$/.test(modeArg) || modeArg.includes('u+rw') || modeArg === 'u+r' || modeArg === 'ugo+r') {
        node.mode = '644';
      } else if (/^[0-7]{3,4}$/.test(modeArg) && modeArg !== '000') {
        node.mode = modeArg;
      } else if (/\+r/.test(modeArg)) {
        node.mode = '644';
      }
    }
    return 0;
  }
  if (cmd === 'which' || (cmd === 'command' && args[0] === '-v')) {
    const name = cmd === 'command' ? args[1] : args[0];
    if (!name) {
      io.stderr += msg(lang, 'which: missing argument\n', 'which: falta argumento\n');
      return 1;
    }
    const pathKey = session.env.PATH || '/usr/bin:/bin';
    for (const dir of pathKey.split(':').filter(Boolean)) {
      const base = dir.startsWith('~') ? joinPath(session.home, dir.slice(1)) : dir;
      const abs = joinPath(base, name);
      const node = getNode(session.root, abs);
      if (node && isFile(node)) {
        io.stdout += `${abs}\n`;
        return 0;
      }
    }
    return 1;
  }
  if (cmd === 'get-host' || cmd === 'Get-Host') {
    io.stdout += 'Name: justinlenovo\n';
    return 0;
  }
  if (cmd === 'pkg') {
    io.stdout += msg(lang, 'All packages updated.\n', 'Todos los paquetes actualizados.\n');
    return 0;
  }
  if (cmd === 'uniq') {
    return cmdUniq(session, args, io);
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
    writeFileContent(session.root, dstAbs, src.content);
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
      const redirects = { in: null, out: null, append: false, err: null };
      const cmdTokens = [];
      for (let ti = 0; ti < stageTokens.length; ti += 1) {
        const t = stageTokens[ti];
        if (t === '>' && stageTokens[ti + 1]) {
          redirects.out = stageTokens[ti + 1];
          ti += 1;
        } else if (t === '>>' && stageTokens[ti + 1]) {
          redirects.out = stageTokens[ti + 1];
          redirects.append = true;
          ti += 1;
        } else if (t === '<' && stageTokens[ti + 1]) {
          redirects.in = stageTokens[ti + 1];
          ti += 1;
        } else if ((t === '2>' || t === '2>>') && stageTokens[ti + 1]) {
          redirects.err = stageTokens[ti + 1];
          ti += 1;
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
      if (io.clear) clear = true;
      if (redirects.out) {
        const abs = resolvePath(session.cwd, redirects.out, session.home);
        writeFileContent(session.root, abs, io.stdout, redirects.append);
        io.stdout = '';
      }
      if (redirects.err) {
        const abs = resolvePath(session.cwd, redirects.err, session.home);
        writeFileContent(session.root, abs, io.stderr, false);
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