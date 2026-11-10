/**
 * Prove the lost-brief mission is solvable via real FS state — not string matching.
 */
import { LOST_BRIEF } from '../src/data/missions/lostBrief.js';
import { createLabSession, runLabCommand } from '../src/lab/shell.js';
import { getNode, isFile } from '../src/lab/fsTree.js';

function run(session, line) {
  const r = runLabCommand(session, LOST_BRIEF, line, 'en');
  if (!r.ok && r.output) console.log('!', line, '->', r.output);
  return r;
}

const session = createLabSession(LOST_BRIEF);
const before = getNode(session.root, LOST_BRIEF.targetRestoredPath);
if (before) {
  console.error('FAIL: brief should not start in client folder');
  process.exit(1);
}

run(session, 'pwd');
run(session, 'ls Desktop/client-alpha');
run(session, 'find ~ -name client-brief.txt');
if (!session.flags.located) {
  console.error('FAIL: find should locate the brief');
  process.exit(1);
}

run(session, 'mv Downloads/sort-later/client-brief.txt Desktop/client-alpha/');
const mid = getNode(session.root, LOST_BRIEF.targetRestoredPath);
if (!mid || !isFile(mid)) {
  console.error('FAIL: mv did not restore file');
  process.exit(1);
}

const win = run(session, 'cat Desktop/client-alpha/client-brief.txt');
if (!win.won) {
  console.error('FAIL: expected win after verify', session.flags);
  process.exit(1);
}

// Negative: wrong path should not win early
const s2 = createLabSession(LOST_BRIEF);
run(s2, 'cat Downloads/sort-later/client-brief.txt');
if (s2.flags.verified) {
  console.error('FAIL: reading lost location must not count as verified');
  process.exit(1);
}

console.log('OK lost-brief lab smoke');
