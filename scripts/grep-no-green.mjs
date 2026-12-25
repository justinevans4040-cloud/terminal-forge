/**
 * Fail CI if legacy green accent literals appear in UI code.
 */
import { execSync } from 'node:child_process';

const ROOT = 'src public';
const HEX =
  /#(?:3[bB]6244|4[cC]874[fF]|4[aA]8[aA]52|4[aA]9[eE]1[cC]|2[fF]6[bB]38|[67][fF][dD]428|7[eE][eE][aA]38|67[fF]52[fF]|8[eE][fF]24[aA]|9[fF][dD]98[fF])/;
const RGBA_GREEN =
  /rgba?\(\s*103\s*,\s*245\s*,\s*47|rgba?\(\s*111\s*,\s*212\s*,\s*40|rgba?\(\s*74\s*,\s*138\s*,\s*82/;

function rg(pattern) {
  try {
    return execSync(
      `rg -n --pcre2 '${pattern.source}' ${ROOT} --glob '!data/**' --glob '!**/track*.js' --glob '!**/missions/**'`,
      { encoding: 'utf8' },
    ).trim();
  } catch {
    return '';
  }
}

const hexHits = rg(HEX);
const rgbaHits = rg(RGBA_GREEN);

if (hexHits || rgbaHits) {
  console.error('Legacy green accent colors found (use ForgeFront orange / graphite):');
  if (hexHits) console.error(hexHits);
  if (rgbaHits) console.error(rgbaHits);
  process.exit(1);
}

console.log('No legacy green accent literals in UI code.');