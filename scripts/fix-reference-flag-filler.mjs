import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/data';
let n = 0;
for (const f of readdirSync(dir)) {
  if (!/^track\d+\.js$/.test(f)) continue;
  const p = join(dir, f);
  let s = readFileSync(p, 'utf8');
  const before = s;
  s = s.replace(
    /See lesson breakdown and practice accepts\./g,
    'Common flags vary by platform; try --help on your system.',
  );
  s = s.replace(
    /Mira el desglose de la lección y los accepts de práctica\./g,
    'Las banderas cambian según la plataforma; prueba --help en tu sistema.',
  );
  if (s !== before) {
    writeFileSync(p, s);
    n += 1;
  }
}
console.log(`Updated reference flags in ${n} track files`);