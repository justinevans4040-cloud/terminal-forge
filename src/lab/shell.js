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
import { createShellSession, executeShellLine, shellPrompt } from './teachingShell.js';
import { seedGitRepo } from './gitState.js';

/**
 * Create a mutable lab session from a mission factory.
 */
export function createLabSession(mission) {
  const home = mission.home || '/home/justi';
  const start = mission.startCwd || home;
  const inner = createShellSession({
    root: mission.buildTree(),
    cwd: start,
    home,
    env: mission.startEnv,
  });
  if (mission.gitSeed) {
    seedGitRepo(inner, mission.gitSeed.repoRoot, mission.gitSeed);
  }
  if (mission.ssListen) {
    inner.ssListen = mission.ssListen;
  }
  if (mission.lsofPort) {
    inner.lsofPort = mission.lsofPort;
  }
  if (mission.cronTabLines) {
    inner.cronTabLines = mission.cronTabLines;
  }
  return {
    missionId: mission.id,
    home,
    cwd: start,
    oldpwd: start,
    root: inner.root,
    history: inner.history,
    env: inner.env,
    lastExit: 0,
    _shell: inner,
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

function syncSession(session) {
  session.cwd = session._shell.cwd;
  session.oldpwd = session._shell.oldpwd;
  session.root = session._shell.root;
  session.lastExit = session._shell.lastExit;
}

function markOriented(session) {
  session.flags.oriented = true;
}

function markLocatedIfPath(session, mission, absPath) {
  const target = mission.targetLostPath;
  if (absPath === target || absPath === mission.targetRestoredPath) {
    session.flags.located = true;
  }
  if (absPath?.endsWith('/' + mission.targetName) || absPath?.endsWith(mission.targetName)) {
    if (getNode(session.root, absPath) && isFile(getNode(session.root, absPath))) {
      session.flags.located = true;
    }
  }
}

function evaluateWin(session, mission) {
  if (typeof mission.customWin === 'function') {
    const won = mission.customWin(session, mission);
    if (won) {
      session.flags.oriented = true;
      session.flags.located = true;
      session.flags.restored = true;
      session.flags.verified = true;
    }
    return won;
  }
  const node = getNode(session.root, mission.targetRestoredPath);
  const restored = !!(node && isFile(node) && String(node.content).includes(mission.contentMustInclude));
  session.flags.restored = restored;
  return restored && session.flags.verified && session.flags.located;
}

function afterCommand(session, mission, lang) {
  syncSession(session);
  markOriented(session);
  if (mission?.targetRestoredPath) {
    const node = getNode(session.root, mission.targetRestoredPath);
    if (node && isFile(node) && String(node.content).includes(mission.contentMustInclude || '')) {
      session.flags.verified = true;
      session.flags.restored = true;
    }
  }
  const won = evaluateWin(session, mission);
  return won;
}

/**
 * Run one command line against the session.
 * @returns {{ output: string, ok: boolean, won: boolean, prompt: string, exitCode?: number }}
 */
export function runLabCommand(session, mission, line, lang = 'en') {
  const raw = String(line || '').trim();
  session.commandCount += 1;
  if (!raw) {
    return { output: '', ok: true, won: false, prompt: shellPrompt(session._shell) };
  }

  const result = executeShellLine(session._shell, raw, lang);
  syncSession(session);

  if (result.clear) {
    return { output: '__CLEAR__', ok: true, won: afterCommand(session, mission, lang), prompt: result.prompt, exitCode: result.exitCode };
  }

  const out = [result.stdout, result.stderr].filter(Boolean).join(result.stdout && result.stderr ? '\n' : '');
  const ok = result.exitCode === 0;
  if (mission) {
    markLocatedIfPath(session, mission, session.cwd);
    if (mission.targetName && out.includes(mission.targetName)) {
      session.flags.located = true;
    }
    if (mission.targetLostPath && out.includes(mission.targetLostPath)) {
      session.flags.located = true;
    }
    const parts = raw.split(/\s+/);
    const verb = (parts[0] || '').toLowerCase();
    if (['cat', 'type', 'get-content', 'gc'].includes(verb) && parts[1]) {
      const abs = resolvePath(session.cwd, parts[1], session.home);
      markLocatedIfPath(session, mission, abs);
      if (abs === mission.targetRestoredPath) {
        const node = getNode(session.root, abs);
        if (node && isFile(node) && String(node.content).includes(mission.contentMustInclude || '')) {
          session.flags.verified = true;
          session.flags.located = true;
        }
      }
      if (abs === mission.targetLostPath) {
        session.flags.located = true;
      }
    }
    if (mission.targetRestoredPath && getNode(session.root, mission.targetRestoredPath)) {
      const node = getNode(session.root, mission.targetRestoredPath);
      if (node && isFile(node) && String(node.content).includes(mission.contentMustInclude || '')) {
        session.flags.restored = true;
      }
    }
  }
  const won = mission ? afterCommand(session, mission, lang) : false;
  return { output: out, ok, won, prompt: result.prompt, exitCode: result.exitCode };
}

/** Lesson / sandbox session without mission hooks. */
export function createLessonLabSession(lab) {
  const home = lab.home || '/home/justi';
  const shell = createShellSession({
    root: lab.fs || {},
    cwd: lab.cwd || home,
    home,
    env: lab.env,
  });
  if (lab.gitSeed) {
    seedGitRepo(shell, lab.gitSeed.repoRoot, lab.gitSeed);
  }
  return {
    home,
    cwd: shell.cwd,
    root: shell.root,
    _shell: shell,
    history: shell.history,
  };
}

export function runLessonLabCommand(session, line, lang = 'en') {
  return executeShellLine(session._shell, line, lang);
}

// re-export helpers used by tests
export { file, cloneTree, getNode, isFile, executeShellLine, createShellSession };
export { findByName, formatListing, listDir, joinPath, resolvePath, isDir, moveNode };