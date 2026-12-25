import { isFile, isDir } from './fsTree.js';

/** Default mode strings for simulator nodes. */
export function defaultFileMode() {
  return '644';
}

export function defaultDirMode() {
  return '755';
}

export function modeToOctal(modeStr) {
  const s = String(modeStr || '644');
  if (/^[0-7]{3,4}$/.test(s)) return parseInt(s.slice(-3), 8);
  return parseInt('644', 8);
}

export function canRead(modeOct, isOwner = true) {
  const bit = isOwner ? 0o400 : 0o004;
  return (modeOct & bit) !== 0;
}

export function canWrite(modeOct, isOwner = true) {
  const bit = isOwner ? 0o200 : 0o002;
  return (modeOct & bit) !== 0;
}

export function canExec(modeOct, isOwner = true) {
  const bit = isOwner ? 0o100 : 0o001;
  return (modeOct & bit) !== 0;
}

export function formatModeLong(modeStr, isDir, owner = 'justi', group = 'justi', size = 0, mtime = 'Aug 5 21:14', name = '') {
  const oct = modeToOctal(modeStr);
  const types = isDir ? 'd' : '-';
  const rwx = (n) => ((oct & n) ? 'r' : '-') + ((oct & (n >> 1)) ? 'w' : '-') + ((oct & (n >> 2)) ? 'x' : '-');
  const perm = rwx(0o400) + rwx(0o040) + rwx(0o004);
  const sz = String(size).padStart(4);
  return `${types}${perm}  ${owner}  ${group}  ${sz} ${mtime} ${name}`;
}

export function ensureNodeMeta(node, isDirectory) {
  if (!node) return node;
  if (isFile(node)) {
    if (!node.mode) node.mode = defaultFileMode();
    if (!node.owner) node.owner = 'justi';
    if (!node.group) node.group = 'justi';
    return node;
  }
  if (isDirectory && typeof node === 'object' && !node.__file) {
    if (!node.__meta) node.__meta = { mode: defaultDirMode(), owner: 'justi', group: 'justi' };
    for (const key of Object.keys(node)) {
      if (key === '__meta') continue;
      ensureNodeMeta(node[key], isDir(node[key]));
    }
  }
  return node;
}

export function chmodNode(node, modeStr, isDirectory) {
  if (isFile(node)) node.mode = modeStr;
  else if (isDirectory) {
    if (!node.__meta) node.__meta = {};
    node.__meta.mode = modeStr;
  }
}