/**
 * Minimal Git simulator for teachingShell labs (not a full Git implementation).
 */
import {
  getNode,
  isDir,
  isFile,
  joinPath,
  resolvePath,
  splitPath,
  mkdirPath,
  writeFileContent,
} from './fsTree.js';

export function createGitContext() {
  return { repos: Object.create(null), counter: 0, version: '2.45.0' };
}

function shortHash(ctx) {
  ctx.counter += 1;
  return (`0000000${ctx.counter.toString(16)}`).slice(-7);
}

function msg(lang, en, es) {
  return lang === 'es' ? es : en;
}

/** Walk cwd upward for a .git directory in the virtual fs. */
export function findRepoRoot(root, cwd, home) {
  let cur = cwd;
  for (let depth = 0; depth < 64; depth += 1) {
    const gitPath = joinPath(cur, '.git');
    const gitNode = getNode(root, gitPath);
    if (gitNode && isDir(gitNode)) return cur;
    if (cur === '/' || cur === home) break;
    const parts = splitPath(cur);
    if (!parts.length) break;
    parts.pop();
    cur = '/' + parts.join('/');
  }
  return null;
}

function relFromRepo(repoRoot, absPath) {
  if (absPath === repoRoot) return '';
  const prefix = repoRoot.endsWith('/') ? repoRoot : `${repoRoot}/`;
  if (!absPath.startsWith(prefix)) return null;
  return absPath.slice(prefix.length);
}

function readGitignore(root, repoRoot) {
  const node = getNode(root, joinPath(repoRoot, '.gitignore'));
  if (!node || !isFile(node)) return [];
  return String(node.content || '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

function pathIgnored(rel, patterns) {
  if (!rel || rel === '.git' || rel.startsWith('.git/')) return true;
  for (const pat of patterns) {
    if (!pat) continue;
    if (pat.endsWith('/')) {
      const dir = pat.slice(0, -1);
      if (rel === dir || rel.startsWith(`${dir}/`) || rel.endsWith(`/${dir}`)) return true;
    } else if (pat.startsWith('*.')) {
      const ext = pat.slice(1);
      if (rel.endsWith(ext)) return true;
    } else if (pat === rel || rel.endsWith(`/${pat}`)) return true;
  }
  return false;
}

function walkFiles(root, dirAbs, onFile) {
  const node = getNode(root, dirAbs);
  if (!node || !isDir(node)) return;
  for (const name of Object.keys(node)) {
    const child = node[name];
    const abs = joinPath(dirAbs, name);
    if (name === '.git') continue;
    if (isFile(child)) onFile(abs);
    else if (isDir(child)) walkFiles(root, abs, onFile);
  }
}

function snapshotTree(root, repoRoot, patterns) {
  const snap = Object.create(null);
  walkFiles(root, repoRoot, (abs) => {
    const rel = relFromRepo(repoRoot, abs);
    if (rel == null || pathIgnored(rel, patterns)) return;
    const n = getNode(root, abs);
    if (n && isFile(n)) snap[rel] = String(n.content || '');
  });
  return snap;
}

function applySnapshot(root, repoRoot, snap) {
  for (const [rel, content] of Object.entries(snap)) {
    writeFileContent(root, joinPath(repoRoot, rel), content);
  }
}

function ensureRepo(session, repoRoot) {
  const ctx = session.git;
  if (!ctx.repos[repoRoot]) {
    ctx.repos[repoRoot] = {
      branch: 'main',
      branches: { main: null },
      commits: Object.create(null),
      head: null,
      index: Object.create(null),
      remotes: Object.create(null),
      mergeState: null,
    };
  }
  return ctx.repos[repoRoot];
}

function commitAt(repo, id) {
  return repo.commits[id] || null;
}

function headCommit(repo) {
  const id = repo.branches[repo.branch];
  return id ? commitAt(repo, id) : null;
}

function fileInSnapshot(snap, rel) {
  return Object.prototype.hasOwnProperty.call(snap || {}, rel);
}

function diffText(a, b, labelA = '---', labelB = '+++') {
  const left = String(a ?? '');
  const right = String(b ?? '');
  if (left === right) return '';
  return `${labelA}\n${labelB}\n@@\n-${left.trimEnd()}\n+${right.trimEnd()}\n`;
}

function parseGitArgs(args) {
  const flags = new Set();
  const rest = [];
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === '--oneline') flags.add('oneline');
    else if (a === '--verbose' || a === '-v') flags.add('verbose');
    else if (a === '--cached' || a === '--staged') flags.add('cached');
    else if (a === '-c' && args[i + 1]) {
      flags.add('switch-create');
      rest.push(args[i + 1]);
      i += 1;
    } else if (a === '-m' && args[i + 1]) {
      flags.add('message');
      rest.push(args[i + 1]);
      i += 1;
    } else if (a === '-u' && args[i + 1]) {
      flags.add('set-upstream');
      rest.push(args[i + 1]);
      i += 1;
    } else if (a === '-b' && args[i + 1]) {
      flags.add('checkout-b');
      rest.push(args[i + 1]);
      i += 1;
    } else if (a.startsWith('-') && a.length > 1 && a !== '--') {
      for (const ch of a.slice(1)) {
        if (ch === 'm') flags.add('needs-message');
      }
    } else rest.push(a);
  }
  return { flags, rest };
}

function requireRepo(session, root, cwd, home, lang, io) {
  const repoRoot = findRepoRoot(root, cwd, home);
  if (!repoRoot) {
    io.stderr += msg(
      lang,
      'fatal: not a git repository (or any of the parent directories): .git\n',
      'fatal: no es un repositorio git (ni directorios padre): .git\n',
    );
    return null;
  }
  return { repoRoot, repo: ensureRepo(session, repoRoot) };
}

export function seedGitRepo(session, repoRoot, seed = {}) {
  mkdirPath(session.root, joinPath(repoRoot, '.git'), true);
  writeFileContent(session.root, joinPath(repoRoot, '.git', 'HEAD'), 'ref: refs/heads/main\n');
  const repo = ensureRepo(session, repoRoot);
  const { branch = 'main', commits = [], remotes = {}, mergeState = null, branches = null } = seed;
  repo.branch = branch;
  repo.branches = branches ? { ...branches } : { [branch]: null };
  repo.index = Object.create(null);
  repo.mergeState = mergeState;
  repo.remotes = { ...remotes };
  let lastId = null;
  for (const c of commits) {
    const id = c.id || shortHash(session.git);
    repo.commits[id] = {
      id,
      short: c.short || id.slice(0, 7),
      message: c.message || 'commit',
      parent: c.parent ?? null,
      tree: { ...(c.tree || {}) },
    };
    lastId = id;
    repo.head = id;
  }
  if (!branches && lastId) repo.branches[branch] = lastId;
  if (seed.index) repo.index = { ...seed.index };
  if (seed.tree) {
    applySnapshot(session.root, repoRoot, seed.tree);
  }
  return repo;
}

export function runGit(session, argv, lang, io) {
  if (!session.git) session.git = createGitContext();
  const args = argv.slice();
  if (!args.length) {
    io.stderr += msg(lang, 'usage: git <command>\n', 'uso: git <comando>\n');
    return 1;
  }
  const sub = args[0];
  const rest = args.slice(1);
  const { root, cwd, home } = session;

  if (sub === '--version' || sub === '-v' || (sub === 'version' && !rest.length)) {
    io.stdout += `git version ${session.git.version}\n`;
    return 0;
  }

  if (sub === 'init') {
    const target = rest[0]
      ? resolvePath(cwd, rest[0], home)
      : cwd;
    const gitDir = joinPath(target, '.git');
    if (!getNode(root, target) || !isDir(getNode(root, target))) {
      io.stderr += msg(lang, `fatal: '${rest[0] || '.'}' is not a directory\n`, `fatal: '${rest[0] || '.'}' no es un directorio\n`);
      return 128;
    }
    if (!getNode(root, gitDir)) {
      mkdirPath(root, gitDir, true);
      writeFileContent(root, joinPath(gitDir, 'HEAD'), 'ref: refs/heads/main\n');
    }
    ensureRepo(session, target);
    io.stdout += msg(
      lang,
      `Initialized empty Git repository in ${gitDir}/\n`,
      `Repositorio Git vacío inicializado en ${gitDir}/\n`,
    );
    return 0;
  }

  if (sub === 'clone') {
    const url = rest[0];
    const destName = rest[1] || 'repo';
    if (!url) {
      io.stderr += msg(lang, 'fatal: repository path/url is required\n', 'fatal: falta URL/ruta del repositorio\n');
      return 128;
    }
    const dest = resolvePath(cwd, destName, home);
    mkdirPath(root, joinPath(dest, '.git'), true);
    writeFileContent(root, joinPath(dest, 'README.md'), `# Cloned from ${url}\n`);
    writeFileContent(root, joinPath(dest, '.git', 'HEAD'), 'ref: refs/heads/main\n');
    const repo = ensureRepo(session, dest);
    const id = shortHash(session.git);
    repo.commits[id] = {
      id,
      short: id.slice(0, 7),
      message: 'Initial commit',
      parent: null,
      tree: { 'README.md': `# Cloned from ${url}\n` },
    };
    repo.branches.main = id;
    repo.branch = 'main';
    repo.head = id;
    if (/github\.com|\.git$/i.test(url)) {
      repo.remotes.origin = url;
    }
    io.stdout += msg(
      lang,
      `Cloning into '${destName}'...\n done.\n`,
      `Clonando en '${destName}'...\n listo.\n`,
    );
    return 0;
  }

  if (sub === 'status') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const patterns = readGitignore(root, repoRoot);
    const head = headCommit(repo);
    const headTree = head?.tree || Object.create(null);
    const staged = [];
    const unstaged = [];
    const untracked = [];

    walkFiles(root, repoRoot, (abs) => {
      const rel = relFromRepo(repoRoot, abs);
      if (!rel || pathIgnored(rel, patterns)) return;
      const n = getNode(root, abs);
      const working = String(n.content || '');
      const inIndex = Object.prototype.hasOwnProperty.call(repo.index, rel);
      const indexed = inIndex ? repo.index[rel] : headTree[rel];
      const inHead = fileInSnapshot(headTree, rel);

      if (!inHead && !inIndex) {
        untracked.push(rel);
        return;
      }
      if (inIndex && repo.index[rel] !== working) {
        if (indexed !== repo.index[rel]) staged.push(rel);
        else unstaged.push(rel);
      } else if (inIndex && indexed !== working) {
        staged.push(rel);
      } else if (inHead && headTree[rel] !== working) {
        unstaged.push(rel);
      }
    });

    io.stdout += `On branch ${repo.branch}\n`;
    if (repo.mergeState) {
      io.stdout += msg(
        lang,
        'You have unmerged paths.\n  (fix conflicts and run "git commit")\n',
        'Tienes rutas sin fusionar.\n  (resuelve conflictos y ejecuta "git commit")\n',
      );
    } else if (!staged.length && !unstaged.length && !untracked.length) {
      io.stdout += msg(
        lang,
        'nothing to commit, working tree clean\n',
        'nada para commitear, working tree limpio\n',
      );
      return 0;
    }
    if (staged.length) {
      io.stdout += msg(lang, 'Changes to be committed:\n', 'Cambios a ser confirmados:\n');
      for (const f of staged) io.stdout += `\tmodified:   ${f}\n`;
    }
    if (unstaged.length) {
      io.stdout += msg(
        lang,
        'Changes not staged for commit:\n',
        'Cambios sin stage para commit:\n',
      );
      for (const f of unstaged) io.stdout += `\tmodified:   ${f}\n`;
    }
    if (untracked.length) {
      io.stdout += msg(lang, 'Untracked files:\n', 'Archivos sin rastrear:\n');
      for (const f of untracked) io.stdout += `\t${f}\n`;
    }
    return 0;
  }

  if (sub === 'add') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const patterns = readGitignore(root, repoRoot);
    const paths = rest.length ? rest : ['.'];
    for (const p of paths) {
      const abs = resolvePath(cwd, p.replace(/^['"]|['"]$/g, ''), home);
      const node = getNode(root, abs);
      if (!node) {
        io.stderr += msg(lang, `fatal: pathspec '${p}' did not match any files\n`, `fatal: '${p}' no coincide con archivos\n`);
        return 128;
      }
      if (isFile(node)) {
        const rel = relFromRepo(repoRoot, abs);
        if (rel && !pathIgnored(rel, patterns)) repo.index[rel] = String(node.content || '');
      } else if (isDir(node)) {
        walkFiles(root, abs, (fAbs) => {
          const rel = relFromRepo(repoRoot, fAbs);
          if (rel && !pathIgnored(rel, patterns)) {
            const fn = getNode(root, fAbs);
            if (fn && isFile(fn)) repo.index[rel] = String(fn.content || '');
          }
        });
      }
    }
    return 0;
  }

  if (sub === 'commit') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const { flags, rest: commitRest } = parseGitArgs(rest);
    let message = '';
    if (flags.has('message') && commitRest.length) {
      message = commitRest[0].replace(/^['"]|['"]$/g, '');
    } else {
      const mIdx = rest.indexOf('-m');
      if (mIdx >= 0 && rest[mIdx + 1]) message = rest[mIdx + 1].replace(/^['"]|['"]$/g, '');
    }
    if (!message) {
      io.stderr += msg(lang, 'error: must specify -m message\n', 'error: debes usar -m con un mensaje\n');
      return 1;
    }
    if (!Object.keys(repo.index).length) {
      io.stderr += msg(
        lang,
        'nothing to commit, working tree clean\n',
        'nada para commitear, working tree limpio\n',
      );
      return 1;
    }
    const parent = repo.branches[repo.branch];
    const id = shortHash(session.git);
    const tree = { ...repo.index };
    repo.commits[id] = {
      id,
      short: id.slice(0, 7),
      message,
      parent,
      tree,
    };
    repo.branches[repo.branch] = id;
    repo.head = id;
    repo.index = Object.create(null);
    if (repo.mergeState) repo.mergeState = null;
    const fileCount = Object.keys(tree).length;
    io.stdout += `[${repo.branch} ${id.slice(0, 7)}] ${message}\n ${fileCount} file${fileCount === 1 ? '' : 's'} changed\n`;
    return 0;
  }

  if (sub === 'log') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repo } = ctx;
    const oneline = rest.includes('--oneline');
    const chain = [];
    let cur = repo.branches[repo.branch];
    while (cur) {
      chain.push(repo.commits[cur]);
      cur = repo.commits[cur]?.parent || null;
    }
    for (const c of chain) {
      if (oneline) io.stdout += `${c.short} ${c.message}\n`;
      else io.stdout += `commit ${c.id}\nAuthor: justi <justi@example.com>\n\n    ${c.message}\n\n`;
    }
    return 0;
  }

  if (sub === 'branch') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repo } = ctx;
    if (rest.length) {
      const name = rest[0];
      if (repo.branches[name]) {
        io.stderr += msg(lang, `fatal: branch '${name}' already exists\n`, `fatal: la rama '${name}' ya existe\n`);
        return 128;
      }
      repo.branches[name] = repo.branches[repo.branch];
      return 0;
    }
    for (const name of Object.keys(repo.branches).sort()) {
      const mark = name === repo.branch ? '*' : ' ';
      io.stdout += `${mark} ${name}\n`;
    }
    return 0;
  }

  if (sub === 'switch' || sub === 'checkout') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const create = rest[0] === '-c' || rest.includes('-b');
    let name = rest[rest.length - 1];
    if (create) name = rest[rest.length - 1];
    if (!name || name.startsWith('-')) {
      io.stderr += msg(lang, 'fatal: branch name required\n', 'fatal: falta nombre de rama\n');
      return 128;
    }
    if (create) {
      if (repo.branches[name]) {
        io.stderr += msg(lang, `fatal: branch '${name}' already exists\n`, `fatal: la rama '${name}' ya existe\n`);
        return 128;
      }
      repo.branches[name] = repo.branches[repo.branch];
    } else if (!repo.branches[name]) {
      io.stderr += msg(lang, `fatal: invalid reference: ${name}\n`, `fatal: referencia inválida: ${name}\n`);
      return 128;
    }
    repo.branch = name;
    const head = headCommit(repo);
    if (head) applySnapshot(session.root, repoRoot, head.tree);
    repo.index = Object.create(null);
    io.stdout += msg(
      lang,
      create ? `Switched to a new branch '${name}'\n` : `Switched to branch '${name}'\n`,
      create ? `Cambiado a nueva rama '${name}'\n` : `Cambiado a rama '${name}'\n`,
    );
    return 0;
  }

  if (sub === 'diff') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const cached = rest.includes('--cached') || rest.includes('--staged');
    const head = headCommit(repo);
    const headTree = head?.tree || Object.create(null);
    const paths = rest.filter((p) => !p.startsWith('-'));
    const check = (rel, from, to) => {
      if (paths.length && !paths.some((p) => rel === p || rel.endsWith(`/${p}`))) return;
      const d = diffText(from, to);
      if (d) io.stdout += `diff --git a/${rel} b/${rel}\n${d}`;
    };
    walkFiles(root, repoRoot, (abs) => {
      const rel = relFromRepo(repoRoot, abs);
      if (!rel) return;
      const work = String(getNode(root, abs)?.content || '');
      if (cached) {
        if (Object.prototype.hasOwnProperty.call(repo.index, rel)) {
          check(rel, headTree[rel] ?? '', repo.index[rel]);
        }
      } else {
        const base = Object.prototype.hasOwnProperty.call(repo.index, rel)
          ? repo.index[rel]
          : headTree[rel];
        if (base !== undefined && base !== work) check(rel, base, work);
      }
    });
    return 0;
  }

  if (sub === 'restore') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const staged = rest.includes('--staged');
    const paths = rest.filter((p) => !p.startsWith('-'));
    if (!paths.length) {
      io.stderr += msg(lang, 'fatal: path required\n', 'fatal: falta ruta\n');
      return 128;
    }
    const head = headCommit(repo);
    for (const p of paths) {
      const rel = p.replace(/^['"]|['"]$/g, '');
      if (staged) {
        delete repo.index[rel];
      } else {
        const src = Object.prototype.hasOwnProperty.call(repo.index, rel)
          ? repo.index[rel]
          : head?.tree?.[rel];
        if (src !== undefined) writeFileContent(root, joinPath(repoRoot, rel), src);
      }
    }
    return 0;
  }

  if (sub === 'remote') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repo } = ctx;
    if (rest[0] === '-v' || rest.includes('--verbose')) {
      const names = Object.keys(repo.remotes);
      if (!names.length) return 0;
      for (const name of names.sort()) {
        const url = repo.remotes[name];
        io.stdout += `${name}\t${url} (fetch)\n${name}\t${url} (push)\n`;
      }
      return 0;
    }
    if (rest[0] === 'add' && rest[1] && rest[2]) {
      repo.remotes[rest[1]] = rest[2];
      return 0;
    }
    io.stdout += msg(lang, 'usage: git remote -v\n', 'uso: git remote -v\n');
    return 0;
  }

  if (sub === 'push') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repo } = ctx;
    if (!Object.keys(repo.remotes).length) {
      io.stderr += msg(lang, 'fatal: no remote configured\n', 'fatal: no hay remoto configurado\n');
      return 128;
    }
    io.stdout += msg(
      lang,
      `(simulated) Pushed ${repo.branch} to origin\n`,
      `(simulado) Push de ${repo.branch} a origin\n`,
    );
    return 0;
  }

  if (sub === 'pull') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    io.stdout += msg(
      lang,
      '(simulated) Already up to date.\n',
      '(simulado) Ya está actualizado.\n',
    );
    return 0;
  }

  if (sub === 'merge') {
    const ctx = requireRepo(session, root, cwd, home, lang, io);
    if (!ctx) return 128;
    const { repoRoot, repo } = ctx;
    const branchName = rest[0];
    if (!branchName || branchName.startsWith('-')) {
      io.stderr += msg(lang, 'usage: git merge <branch>\n', 'uso: git merge <rama>\n');
      return 1;
    }
    if (!repo.branches[branchName]) {
      io.stderr += msg(lang, `merge: ${branchName} - not something we can merge\n`, `merge: ${branchName} - no se puede fusionar\n`);
      return 1;
    }
    if (branchName === repo.branch) {
      io.stderr += msg(lang, 'Already up to date.\n', 'Ya está actualizado.\n');
      return 0;
    }
    const theirsId = repo.branches[branchName];
    const theirs = theirsId ? commitAt(repo, theirsId) : null;
    const ours = headCommit(repo);
    const conflicts = Object.create(null);
    const allKeys = new Set([
      ...Object.keys(ours?.tree || {}),
      ...Object.keys(theirs?.tree || {}),
    ]);
    for (const key of allKeys) {
      const o = ours?.tree?.[key];
      const t = theirs?.tree?.[key];
      if (o !== undefined && t !== undefined && o !== t) {
        conflicts[key] = { ours: o, theirs: t };
        writeFileContent(
          root,
          joinPath(repoRoot, key),
          `<<<<<<< ${repo.branch}\n${o}=======\n${t}>>>>>>> ${branchName}\n`,
        );
      }
    }
    if (Object.keys(conflicts).length) {
      repo.mergeState = {
        from: branchName,
        conflicts,
        message: 'Automatic merge failed; fix conflicts and then commit the result.',
      };
      io.stderr += msg(
        lang,
        'Automatic merge failed; fix conflicts and then commit the result.\n',
        'Fusión automática falló; resuelve conflictos y haz commit del resultado.\n',
      );
      return 1;
    }
    io.stdout += msg(lang, 'Already up to date.\n', 'Ya está actualizado.\n');
    return 0;
  }

  if (sub === 'revert') {
    io.stdout += msg(
      lang,
      '(simulated) revert creates a new commit that undoes a prior commit — use git log to pick an id in real Git.\n',
      '(simulado) revert crea un commit nuevo que deshace uno anterior — en Git real usa git log para elegir un id.\n',
    );
    return 0;
  }

  io.stderr += msg(lang, `git: '${sub}' is not simulated yet\n`, `git: '${sub}' aún no está simulado\n`);
  return 1;
}