/**
 * DEPRECATED — mutating track*.js corrupted files. See tf-content branch:
 * pedagogy defaults in src/data/curriculum.js. Validate only:
 *   node scripts/enrich-lesson-quality.mjs --validate-only
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src/data');

if (!process.argv.includes('--validate-only')) {
  console.error('Refusing to mutate track files. Use --validate-only or edit curriculum.js defaults.');
  process.exit(1);
}

const tracks = fs.readdirSync(dataDir).filter((f) => /^track\d+\.js$/.test(f));
let failed = false;
for (const f of tracks) {
  const res = spawnSync(process.execPath, ['--check', path.join(dataDir, f)], { encoding: 'utf8' });
  if (res.status !== 0) {
    failed = true;
    console.error(`Syntax check failed: ${f}\n${res.stderr}`);
  }
}
if (failed) process.exit(1);
console.log(`All ${tracks.length} track files pass node --check.`);