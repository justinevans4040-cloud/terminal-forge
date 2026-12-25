/**
 * Prove the lost-brief mission is solvable via real FS state — not string matching.
 */
import { LOST_BRIEF } from '../src/data/missions/lostBrief.js';
import {
  WRONG_CWD,
  BAD_REDIRECT,
  PORT_CONFLICT,
  MERGE_CONFLICT,
} from '../src/data/missions/troubleshootPack.js';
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

const wc = createLabSession(WRONG_CWD);
runLabCommand(wc, WRONG_CWD, 'pwd', 'en');
runLabCommand(wc, WRONG_CWD, 'cd ~/projects/alpha', 'en');
const wcWin = runLabCommand(wc, WRONG_CWD, 'cat config.env', 'en');
if (!wcWin.won) {
  console.error('FAIL: wrong-cwd should win after cat from projects/alpha', wc.cwd, wc.flags);
  process.exit(1);
}
const wcEarly = createLabSession(WRONG_CWD);
const wcEarlyRes = runLabCommand(wcEarly, WRONG_CWD, 'cat ~/projects/alpha/config.env', 'en');
if (wcEarlyRes.won) {
  console.error('FAIL: wrong-cwd must not win from scratch without cd');
  process.exit(1);
}

console.log('OK wrong-cwd lab smoke');

const cron = createLabSession(BAD_REDIRECT);
runLabCommand(cron, BAD_REDIRECT, 'crontab -l', 'en');
runLabCommand(cron, BAD_REDIRECT, 'cp inventory.json.bak inventory.json', 'en');
if (!runLabCommand(cron, BAD_REDIRECT, 'cat inventory.json', 'en').won) {
  console.error('FAIL: bad-redirect cron mission');
  process.exit(1);
}

const port = createLabSession(PORT_CONFLICT);
runLabCommand(port, PORT_CONFLICT, 'ss -tlnp', 'en');
runLabCommand(port, PORT_CONFLICT, 'echo PORT=3000 > service.env', 'en');
if (!runLabCommand(port, PORT_CONFLICT, 'cat service.env', 'en').won) {
  console.error('FAIL: port-conflict mission');
  process.exit(1);
}

const merge = createLabSession(MERGE_CONFLICT);
runLabCommand(merge, MERGE_CONFLICT, 'printf "CLIENT_OK\\n" > README.md', 'en');
if (!runLabCommand(merge, MERGE_CONFLICT, 'git commit -m "Resolve README"', 'en').won) {
  console.error('FAIL: merge-conflict mission');
  process.exit(1);
}

console.log('OK cron, port, merge mission smoke');
