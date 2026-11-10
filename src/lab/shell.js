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
  moveNode,
  resolvePath,
} from './fsTree.js';

/**
 * Create a mutable lab session from a mission factory.
 */
export function createLabSession(mission) {
  const home = mission.home || '/home/justi';
  return {
    missionId: mission.id,
    home,
    cwd: mission.startCwd || home,
    oldpwd: mission.startCwd || home,
    root: cloneTree(mission.buildTree()),
    history: [],
    flags: {
      oriented: false,
      located: false,
      restored: false,
      verified: false,
    },
    commandCount: 0,
    lastError: null,
  };
}

function tokenize(line) {
  const s = String(line || '').trim();
  if (!s) return [];
  // Simple tokenizer: respect double/single quotes
  const out = [];
  let cur = '';
  let quote = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (ch === quote) quote = null;
      else cur += ch;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (cur) out.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

function markOriented(session) {
  session.flags.oriented = true;
}

function markLocatedIfPath(session, mission, absPath) {
  const target = mission.targetLostPath;
  if (absPath === target || absPath === mission.targetRestoredPath) {
    session.flags.located = true;
  }
  if (absPath.endsWith('/' + mission.targetName) || absPath.endsWith(mission.targetName)) {
    if (getNode(session.root, absPath) && isFile(getNode(session.root, absPath))) {
      session.flags.located = true;
    }
  }
}

function evaluateWin(session, mission) {
  const node = getNode(session.root, mission.targetRestoredPath);
  const restored = !!(node && isFile(node) && String(node.content).includes(mission.contentMustInclude));
  session.flags.restored = restored;
  return (
    restored &&
    session.flags.verified &&
    session.flags.located
  );
}

/**
 * Run one command line against the session.
 * @returns {{ output: string, ok: boolean, won: boolean, prompt: string }}
 */
export function runLabCommand(session, mission, line, lang = 'en') {
  const raw = String(line || '').trim();
  session.commandCount += 1;
  if (!raw) {
    return { output: '', ok: true, won: false, prompt: promptFor(session) };
  }

  const tokens = tokenize(raw);
  let cmd = (tokens[0] || '').toLowerCase();
  let args = tokens.slice(1);

  // PowerShell / cmd aliases
  if (cmd === 'get-childitem' || cmd === 'gci' || cmd === 'dir' || cmd === 'ls') {
    return cmdLs(session, mission, args, lang, cmd);
  }
  if (cmd === 'get-location' || cmd === 'gl' || cmd === 'pwd') {
    markOriented(session);
    return done(session, mission, session.cwd, true);
  }
  if (cmd === 'whoami') {
    return done(session, mission, 'justi', true);
  }
  if (cmd === 'cd' || cmd === 'set-location' || cmd === 'sl' || cmd === 'chdir') {
    return cmdCd(session, mission, args, lang);
  }
  if (cmd === 'cat' || cmd === 'type' || cmd === 'get-content' || cmd === 'gc') {
    return cmdCat(session, mission, args, lang);
  }
  if (cmd === 'mv' || cmd === 'move' || cmd === 'move-item' || cmd === 'ren' || cmd === 'rename-item') {
    return cmdMv(session, mission, args, lang);
  }
  if (cmd === 'find') {
    return cmdFind(session, mission, args, lang);
  }
  if (cmd === 'clear' || cmd === 'cls' || cmd === 'clear-host') {
    return { output: '__CLEAR__', ok: true, won: false, prompt: promptFor(session) };
  }
  if (cmd === 'help' || cmd === '?') {
    return done(
      session,
      mission,
      lang === 'en'
        ? 'Mission shell supports: pwd, ls/dir, cd, cat/type, mv/move, find -name, whoami, clear, help\nNo command is handed to you — solve from the briefing.'
        : 'Este shell admite: pwd, ls/dir, cd, cat/type, mv/move, find -name, whoami, clear, help\nNadie te regala el comando — resuelve con el briefing.',
      true,
    );
  }
  if (cmd === 'tree') {
    return cmdTree(session, mission, args, lang);
  }

  return done(
    session,
    mission,
    lang === 'en'
      ? `${tokens[0]}: command not found in this mission shell. Type help for what works here.`
      : `${tokens[0]}: comando no encontrado en este shell de misión. Escribe help para ver qué funciona.`,
    false,
  );
}

function promptFor(session) {
  const short =
    session.cwd === session.home ? '~' : session.cwd.replace(session.home, '~');
  return `justi@justinlenovo:${short}$`;
}

function done(session, mission, output, ok) {
  const won = evaluateWin(session, mission);
  return { output, ok, won, prompt: promptFor(session) };
}

function cmdCd(session, mission, args, lang) {
  if (!args.length || args[0] === '~') {
    session.oldpwd = session.cwd;
    session.cwd = session.home;
    markOriented(session);
    return done(session, mission, '', true);
  }
  if (args[0] === '-') {
    const next = session.oldpwd;
    session.oldpwd = session.cwd;
    session.cwd = next;
    markOriented(session);
    return done(session, mission, session.cwd, true);
  }
  const target = resolvePath(session.cwd, args[0], session.home);
  const node = getNode(session.root, target);
  if (!node) {
    return done(
      session,
      mission,
      lang === 'en' ? `cd: no such file or directory: ${args[0]}` : `cd: no existe: ${args[0]}`,
      false,
    );
  }
  if (!isDir(node)) {
    return done(
      session,
      mission,
      lang === 'en' ? `cd: not a directory: ${args[0]}` : `cd: no es un directorio: ${args[0]}`,
      false,
    );
  }
  session.oldpwd = session.cwd;
  session.cwd = target;
  markOriented(session);
  return done(session, mission, '', true);
}

function cmdLs(session, mission, args, lang, invoked) {
  const flags = new Set();
  const paths = [];
  for (const a of args) {
    if (a.startsWith('-') && !a.startsWith('--')) {
      for (const ch of a.slice(1)) flags.add(ch);
    } else if (a.startsWith('-')) {
      // ignore long flags except recurse-ish
      if (/recur/i.test(a)) flags.add('R');
    } else paths.push(a);
  }
  const all = flags.has('a') || flags.has('A');
  const targetArg = paths[0] || '.';
  const abs = resolvePath(session.cwd, targetArg, session.home);
  const node = getNode(session.root, abs);
  markOriented(session);
  if (!node) {
    return done(
      session,
      mission,
      lang === 'en'
        ? `${invoked}: cannot access '${targetArg}': No such file or directory`
        : `${invoked}: no se puede acceder a '${targetArg}': No existe`,
      false,
    );
  }
  if (isFile(node)) {
    markLocatedIfPath(session, mission, abs);
    return done(session, mission, abs.split('/').pop(), true);
  }
  const names = listDir(node, { all });
  if (names.some((n) => n === mission.targetName)) {
    session.flags.located = true;
  }
  if (flags.has('l')) {
    const lines = names.map((name) => {
      const child = node[name];
      if (isDir(child)) return `drwxr-xr-x  justi  justi  4096 Aug 6 09:00 ${name}`;
      return `-rw-r--r--  justi  justi   ${String(child.content || '').length} ${child.mtime || 'Aug 5 21:14'} ${name}`;
    });
    return done(session, mission, lines.join('\n') || '(empty)', true);
  }
  return done(session, mission, formatListing(node, names, abs), true);
}

function cmdCat(session, mission, args, lang) {
  if (!args.length) {
    return done(
      session,
      mission,
      lang === 'en' ? 'cat: missing file operand' : 'cat: falta el archivo',
      false,
    );
  }
  const abs = resolvePath(session.cwd, args[0], session.home);
  const node = getNode(session.root, abs);
  if (!node) {
    return done(
      session,
      mission,
      lang === 'en' ? `cat: ${args[0]}: No such file or directory` : `cat: ${args[0]}: No existe`,
      false,
    );
  }
  if (isDir(node)) {
    return done(
      session,
      mission,
      lang === 'en' ? `cat: ${args[0]}: Is a directory` : `cat: ${args[0]}: Es un directorio`,
      false,
    );
  }
  markLocatedIfPath(session, mission, abs);
  if (abs === mission.targetRestoredPath && String(node.content).includes(mission.contentMustInclude)) {
    session.flags.verified = true;
    session.flags.restored = true;
    session.flags.located = true;
  }
  if (abs === mission.targetLostPath) {
    session.flags.located = true;
  }
  return done(session, mission, node.content, true);
}

function cmdMv(session, mission, args, lang) {
  if (args.length < 2) {
    return done(
      session,
      mission,
      lang === 'en' ? 'mv: missing file operand' : 'mv: faltan operandos',
      false,
    );
  }
  const fromAbs = resolvePath(session.cwd, args[0], session.home);
  const toAbs = resolvePath(session.cwd, args[1], session.home);
  const result = moveNode(session.root, fromAbs, toAbs);
  if (!result.ok) {
    return done(
      session,
      mission,
      lang === 'en' ? `mv: ${result.error}` : `mv: ${result.error}`,
      false,
    );
  }
  markLocatedIfPath(session, mission, fromAbs);
  markLocatedIfPath(session, mission, result.path);
  if (result.path === mission.targetRestoredPath || getNode(session.root, mission.targetRestoredPath)) {
    const node = getNode(session.root, mission.targetRestoredPath);
    if (node && isFile(node) && String(node.content).includes(mission.contentMustInclude)) {
      session.flags.restored = true;
      session.flags.located = true;
    }
  }
  return done(session, mission, '', true);
}

function cmdFind(session, mission, args, lang) {
  // Support: find . -name client-brief.txt   OR find ~ -name '*.txt'
  let start = session.cwd;
  let pattern = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '-name' && args[i + 1]) {
      pattern = args[i + 1];
      i += 1;
    } else if (!args[i].startsWith('-') && pattern === null && i === 0) {
      start = resolvePath(session.cwd, args[i], session.home);
    } else if (!args[i].startsWith('-') && !pattern) {
      // bare find name
      pattern = args[i];
    }
  }
  if (!pattern) {
    return done(
      session,
      mission,
      lang === 'en'
        ? 'find: use  find . -name filename   (this mission needs -name)'
        : 'find: usa  find . -name archivo   (esta misión necesita -name)',
      false,
    );
  }
  const startNode = getNode(session.root, start);
  if (!startNode) {
    return done(
      session,
      mission,
      lang === 'en' ? `find: '${start}': No such file or directory` : `find: '${start}': No existe`,
      false,
    );
  }
  markOriented(session);
  const hits = findByName(session.root, start, pattern);
  if (hits.some((h) => h.path.endsWith('/' + mission.targetName) || h.path === mission.targetLostPath)) {
    session.flags.located = true;
  }
  if (!hits.length) {
    return done(session, mission, '', true);
  }
  return done(
    session,
    mission,
    hits.map((h) => h.path).join('\n'),
    true,
  );
}

function cmdTree(session, mission, args, lang) {
  const abs = resolvePath(session.cwd, args[0] || '.', session.home);
  const node = getNode(session.root, abs);
  if (!node || !isDir(node)) {
    return done(
      session,
      mission,
      lang === 'en' ? 'tree: directory not found' : 'tree: directorio no encontrado',
      false,
    );
  }
  markOriented(session);
  const lines = [abs];
  function walk(dir, prefix) {
    const names = listDir(dir, { all: false });
    names.forEach((name, idx) => {
      const last = idx === names.length - 1;
      const branch = last ? '└── ' : '├── ';
      lines.push(prefix + branch + name + (isDir(dir[name]) ? '/' : ''));
      if (isDir(dir[name])) {
        walk(dir[name], prefix + (last ? '    ' : '│   '));
      }
      if (name === mission.targetName) session.flags.located = true;
    });
  }
  walk(node, '');
  return done(session, mission, lines.join('\n'), true);
}

// re-export helpers used by tests
export { file, cloneTree, getNode, isFile };
