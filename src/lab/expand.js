import { joinPath, listDir, getNode, isDir, isFile, resolvePath } from './fsTree.js';

export function expandVars(token, env, home, lastExit) {
  let out = String(token);
  if (out.includes('\uE000')) {
    return out.replace(/\uE000|\uE001/g, '');
  }
  out = out.replace(/\$\?/g, () => String(lastExit ?? 0));
  out = out.replace(/\$\{([^}]+)\}/g, (_, name) => env[name] ?? '');
  out = out.replace(/\$([A-Za-z_][A-Za-z0-9_]*)/g, (_, name) => env[name] ?? '');
  out = out.replace(/\$([0-9]+)/g, (_, n) => env[n] ?? '');
  out = out.replace(/^~(?=\/|$)/, home);
  return out;
}

function globToRegExp(pattern) {
  const parts = pattern.split('*').map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`^${parts.join('.*')}$`);
}

/** Expand globs in one argument against cwd. */
export function expandGlob(root, cwd, home, arg) {
  if (String(arg).includes('\uE000')) {
    return [String(arg).replace(/\uE000|\uE001/g, '')];
  }
  const raw = expandVars(arg, {}, home);
  if (!raw.includes('*') && !raw.includes('?') && !raw.includes('[')) return [raw];
  const slash = raw.lastIndexOf('/');
  const dirPart = slash >= 0 ? raw.slice(0, slash + 1) : '';
  const base = slash >= 0 ? raw.slice(slash + 1) : raw;
  const dirAbs = dirPart ? resolvePath(cwd, dirPart.replace(/\/$/, '') || '.', home) : cwd;
  const dirNode = getNode(root, dirAbs);
  if (!dirNode || !isDir(dirNode)) return [raw];
  const re = globToRegExp(base);
  const names = listDir(dirNode, { all: true }) || [];
  const hits = names.filter((n) => re.test(n));
  if (!hits.length) return [raw];
  return hits.map((n) => (dirPart ? joinPath(dirAbs, n) : n));
}

export function expandArgs(root, cwd, home, env, args, lastExit = 0) {
  const expanded = [];
  for (const a of args) {
    const withEnv = expandVars(a, env, home, lastExit);
    for (const g of expandGlob(root, cwd, home, a.includes('\uE000') ? a : withEnv)) {
      expanded.push(expandVars(g, env, home, lastExit));
    }
  }
  return expanded;
}