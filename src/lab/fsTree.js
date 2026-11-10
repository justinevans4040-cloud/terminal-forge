/**
 * Virtual filesystem for Operator Gym missions.
 * Paths use POSIX form: /home/justi/...
 */

export function cloneTree(node) {
  if (node === null || typeof node !== 'object') return node;
  if (node.__file) {
    return { __file: true, content: node.content, mtime: node.mtime };
  }
  const out = {};
  for (const key of Object.keys(node)) {
    out[key] = cloneTree(node[key]);
  }
  return out;
}

export function file(content, mtime = 'Aug 5 21:14') {
  return { __file: true, content: String(content), mtime };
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
    .sort((a, b) => {
      const ad = isDir(node[a]);
      const bd = isDir(node[b]);
      if (ad !== bd) return ad ? -1 : 1;
      return a.localeCompare(b);
    });
}

export function findByName(root, startPath, namePattern) {
  const hits = [];
  const start = getNode(root, startPath);
  if (!start) return hits;

  const needle = String(namePattern || '').replace(/^\*/, '').replace(/\*$/, '');
  const match = (name) => {
    if (!namePattern || namePattern === '*') return true;
    if (namePattern.includes('*')) {
      const re = new RegExp('^' + namePattern.split('*').map(escapeRe).join('.*') + '$', 'i');
      return re.test(name);
    }
    return name.toLowerCase() === needle.toLowerCase();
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

  if (destName in destParent) return { ok: false, error: 'File exists' };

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
