/**
 * Virtual filesystem for Operator Gym missions.
 * Paths use POSIX form: /home/justi/...
 */

export function cloneTree(node) {
  if (node === null || typeof node !== 'object') return node;
  if (node.__file) {
    const out = { __file: true, content: node.content, mtime: node.mtime };
    if (node.mode != null) out.mode = node.mode;
    return out;
  }
  const out = {};
  for (const key of Object.keys(node)) {
    out[key] = cloneTree(node[key]);
  }
  return out;
}

export function file(content, mtime = 'Aug 5 21:14', mode = null) {
  const node = { __file: true, content: String(content), mtime };
  if (mode != null) node.mode = String(mode);
  return node;
}

export function isFile(node) {
  return !!(node && node.__file);
}

export function isDir(node) {
  return !!(node && typeof node === 'object' && !node.__file);
}

/** Split absolute path into parts (no empty except root). */
export function splitPath(path) {
  const clean = String(path || '/')
    .replace(/\\/g, '/')
    .replace(/\/+/g, '/');
  if (clean === '/') return [];
  return clean.replace(/^\//, '').replace(/\/$/, '').split('/').filter(Boolean);
}

export function joinPath(...parts) {
  const raw = parts
    .flatMap((p) => String(p || '').split('/'))
    .filter((p) => p && p !== '.');
  const stack = [];
  for (const part of raw) {
    if (part === '..') stack.pop();
    else stack.push(part);
  }
  return '/' + stack.join('/');
}

/**
 * Resolve user path against cwd and home.
 * Supports ~, absolute /, relative, ..
 */
export function resolvePath(cwd, input, home = '/home/justi') {
  let raw = String(input || '').trim().replace(/\\/g, '/');
  if (!raw || raw === '~') return home;
  if (raw.startsWith('~/')) raw = joinPath(home, raw.slice(2));
  else if (raw === '-') return null; // caller handles OLDPWD
  else if (!raw.startsWith('/')) raw = joinPath(cwd, raw);
  else raw = joinPath(raw);
  return raw;
}

export function getNode(root, absPath) {
  const parts = splitPath(absPath);
  let node = root;
  for (const part of parts) {
    if (!isDir(node) || !(part in node)) return null;
    node = node[part];
  }
  return node;
}

export function ensureParent(root, absPath) {
  const parts = splitPath(absPath);
  if (!parts.length) return { parent: root, name: null };
  let node = root;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!(part in node) || !isDir(node[part])) return null;
    node = node[part];
  }
  return { parent: node, name: parts[parts.length - 1] };
}

export function listDir(node, { all = false } = {}) {
  if (!isDir(node)) return null;
  return Object.keys(node)
    .filter((k) => all || !k.startsWith('.'))
    .sort((a, b) => a.localeCompare(b));
}

export function findByName(root, startPath, namePattern, { ignoreCase = false } = {}) {
  const hits = [];
  const start = getNode(root, startPath);
  if (!start) return hits;

  const raw = String(namePattern || '').replace(/^['"]|['"]$/g, '');
  const needle = raw.replace(/^\*/, '').replace(/\*$/, '');
  const match = (name) => {
    if (!raw || raw === '*') return true;
    if (raw.includes('*') || raw.includes('?')) {
      const reSrc = raw
        .split('*')
        .map(escapeRe)
        .join('.*')
        .replace(/\?/g, '.');
      const re = new RegExp(`^${reSrc}$`, ignoreCase ? 'i' : '');
      return re.test(name);
    }
    if (ignoreCase) return name.toLowerCase() === needle.toLowerCase();
    return name === raw || name === needle;
  };

  function walk(node, path) {
    if (isFile(node)) return;
    for (const key of Object.keys(node)) {
      const childPath = joinPath(path, key);
      if (match(key)) hits.push({ path: childPath, type: isFile(node[key]) ? 'file' : 'dir' });
      if (isDir(node[key])) walk(node[key], childPath);
    }
  }
  walk(start, startPath === '/' ? '' : startPath);
  return hits;
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function moveNode(root, fromAbs, toAbs) {
  const fromParts = splitPath(fromAbs);
  const toParts = splitPath(toAbs);
  if (!fromParts.length) return { ok: false, error: 'cannot move root' };

  const srcParentParts = fromParts.slice(0, -1);
  const srcName = fromParts[fromParts.length - 1];
  let srcParent = root;
  for (const p of srcParentParts) {
    if (!isDir(srcParent) || !(p in srcParent)) return { ok: false, error: 'No such file or directory' };
    srcParent = srcParent[p];
  }
  if (!(srcName in srcParent)) return { ok: false, error: 'No such file or directory' };
  const moving = srcParent[srcName];

  let destParent = root;
  let destName = toParts[toParts.length - 1];
  const destParentParts = toParts.slice(0, -1);

  // If destination is an existing directory, move into it keeping name
  const destNode = getNode(root, toAbs);
  if (destNode && isDir(destNode)) {
    destParent = destNode;
    destName = srcName;
  } else {
    for (const p of destParentParts) {
      if (!isDir(destParent) || !(p in destParent)) return { ok: false, error: 'No such file or directory' };
      destParent = destParent[p];
    }
  }

  const force = arguments[4]?.force;
  if (destName in destParent && !force) return { ok: false, error: 'File exists' };
  if (destName in destParent && force) delete destParent[destName];

  delete srcParent[srcName];
  destParent[destName] = moving;
  const finalPath = destNode && isDir(destNode) ? joinPath(toAbs, srcName) : toAbs;
  return { ok: true, path: finalPath };
}

export function formatListing(node, names, cwdLabel) {
  if (!names.length) return `(empty) ${cwdLabel}`;
  return names
    .map((name) => {
      const child = node[name];
      if (isDir(child)) return `${name}/`;
      return name;
    })
    .join('\n');
}

export function mkdirPath(root, absPath, parents = false) {
  const parts = splitPath(absPath);
  if (!parts.length) return { ok: true };
  let node = root;
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (!(part in node)) {
      if (!parents && i < parts.length - 1) return { ok: false, error: 'No such file or directory' };
      node[part] = {};
    } else if (isFile(node[part])) {
      return { ok: false, error: 'File exists' };
    }
    node = node[part];
  }
  return { ok: true };
}

export function touchFile(root, absPath) {
  const info = ensureParent(root, absPath);
  if (!info?.parent) return { ok: false, error: 'No such file or directory' };
  if (!(info.name in info.parent)) info.parent[info.name] = file('');
  return { ok: true };
}

export function writeFileContent(root, absPath, content, append = false) {
  const info = ensureParent(root, absPath);
  if (!info?.parent) return { ok: false, error: 'No such file or directory' };
  const existing = info.parent[info.name];
  if (existing && isDir(existing)) return { ok: false, error: 'Is a directory' };
  const prev = existing && isFile(existing) ? existing.content : '';
  info.parent[info.name] = file(append ? prev + content : content);
  return { ok: true };
}

export function removePath(root, absPath, recursive = false) {
  const node = getNode(root, absPath);
  if (!node) return { ok: false, error: 'No such file or directory' };
  if (isDir(node) && !recursive) return { ok: false, error: 'Is a directory' };
  const info = ensureParent(root, absPath);
  if (!info?.parent) return { ok: false, error: 'No such file or directory' };
  delete info.parent[info.name];
  return { ok: true };
}
