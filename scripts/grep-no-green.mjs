/**
 * Fail CI on green-dominant color literals in UI code (hex + rgb/rgba).
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['src', 'public'];
const SKIP_DIR = new Set(['data', 'missions']);
const SKIP_GLOBS = [/track.*\.js$/i];

const LEGACY_HEX =
  /#(?:3[bB]6244|4[cC]874[fF]|4[aA]8[aA]52|4[aA]9[eE]1[cC]|2[fF]6[bB]38|[67][fF][dD]428|7[eE][eE][aA]38|67[fF]52[fF]|8[eE][fF]24[aA]|9[fF][dD]98[fF])/;

const HEX_RE = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g;
const RGB_RE = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/g;

function expandHex(raw) {
  if (raw.length === 3) {
    return raw
      .split('')
      .map((c) => c + c)
      .join('');
  }
  return raw;
}

/** True when green channel clearly leads red and blue (ForgeFront uses orange, not green). */
function isGreenDominant(r, g, b) {
  const ri = Math.round(Number(r));
  const gi = Math.round(Number(g));
  const bi = Math.round(Number(b));
  const maxRb = Math.max(ri, bi);
  if (gi <= maxRb) return false;
  const lead = gi - maxRb;
  if (lead < 4) return false;
  // Orange accent literals: red leads green.
  if (ri >= 160 && gi >= 70 && bi <= 120 && ri >= gi + 12) return false;
  if (ri >= 200 && gi >= 130 && bi <= 110) return false;
  return true;
}

function shouldScanFile(rel) {
  const parts = rel.split(path.sep);
  if (parts.some((p) => SKIP_DIR.has(p))) return false;
  const base = parts[parts.length - 1];
  if (SKIP_GLOBS.some((re) => re.test(base))) return false;
  return true;
}

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name);
    const st = fs.statSync(abs);
    if (st.isDirectory()) walk(abs, files);
    else files.push(abs);
  }
  return files;
}

function scanFile(abs) {
  const rel = path.relative(process.cwd(), abs);
  if (!shouldScanFile(rel)) return [];
  const text = fs.readFileSync(abs, 'utf8');
  const hits = [];

  let m;
  HEX_RE.lastIndex = 0;
  while ((m = HEX_RE.exec(text)) !== null) {
    const hex = expandHex(m[1]);
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    if (!isGreenDominant(r, g, b)) continue;
    const line = text.slice(0, m.index).split('\n').length;
    hits.push(`${rel}:${line}: ${m[0]}`);
  }

  RGB_RE.lastIndex = 0;
  while ((m = RGB_RE.exec(text)) !== null) {
    if (!isGreenDominant(m[1], m[2], m[3])) continue;
    const line = text.slice(0, m.index).split('\n').length;
    hits.push(`${rel}:${line}: rgba?(${m[1]}, ${m[2]}, ${m[3]}`);
  }

  return hits;
}

function rgLegacyList() {
  try {
    return execSync(
      `rg -n --pcre2 '${LEGACY_HEX.source}' src public --glob '!data/**' --glob '!**/track*.js' --glob '!**/missions/**'`,
      { encoding: 'utf8' },
    ).trim();
  } catch {
    return '';
  }
}

const allHits = [];
for (const root of ROOTS) {
  if (!fs.existsSync(root)) continue;
  for (const abs of walk(root)) {
    if (!/\.(css|jsx?|tsx?|html|svg|json|cjs|mjs)$/i.test(abs)) continue;
    allHits.push(...scanFile(abs));
  }
}

const deduped = [...new Set(allHits)];
const legacyRg = rgLegacyList();

if (deduped.length || legacyRg) {
  console.error('Green-dominant or legacy green accent colors found (use graphite / ForgeFront orange):');
  if (legacyRg) console.error(legacyRg);
  if (deduped.length) console.error(deduped.join('\n'));
  process.exit(1);
}

console.log('No green-dominant color literals in UI code.');