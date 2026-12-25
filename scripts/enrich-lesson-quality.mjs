/**
 * DEPRECATED bulk track rewriter — corrupted track*.js in Dec 2025.
 * Pedagogy defaults live in src/data/curriculum.js (enrichPractice).
 *
 * This script only validates syntax when asked; it does not mutate tracks.
 *   node scripts/enrich-lesson-quality.mjs --validate-only
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src/data');

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (!isMain) {
  console.warn('enrich-lesson-quality.mjs: deprecated — use curriculum.js defaults, not import.');
} else if (process.argv.includes('--validate-only')) {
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
} else {
  console.error(
    'Refusing to mutate track*.js. Pedagogy is applied in curriculum.js. Run with --validate-only to syntax-check tracks.',
  );
  process.exit(1);
}