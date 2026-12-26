/** Regenerate src/data/banditLadder.js — stories without spoiler commands. */
import { writeFileSync } from 'node:fs';

const STORIES = [
  { en: 'The password is in a hidden file in your home directory.', es: 'La contraseña está en un archivo oculto en tu directorio home.' },
  { en: 'The password is in a file named - in home (not a flag).', es: 'La contraseña está en un archivo llamado - en home (no es una bandera).' },
  { en: 'Look under inhere/ — filenames may include spaces.', es: 'Mira en inhere/ — los nombres pueden tener espacios.' },
  { en: 'A dotfile inside inhere/ holds the next password.', es: 'Un archivo punto dentro de inhere/ guarda la siguiente contraseña.' },
  { en: 'Several decoys live in inhere/; only one file has the real token.', es: 'Hay señuelos en inhere/; solo un archivo tiene el token real.' },
  { en: 'Grep the word PASSWORD in data — the line after the marker matters.', es: 'Busca PASSWORD en data con grep — importa la línea después del marcador.' },
  { en: 'Find the human-looking token in data (mixed case, digits).', es: 'Encuentra el token con forma legible en data (mayúsculas, dígitos).' },
  { en: 'The password line appears only once after sort and uniq -u on data.', es: 'La línea de contraseña aparece solo una vez tras sort y uniq -u en data.' },
  { en: 'Strings in backups/rotated reveal the password.', es: 'strings en backups/rotated revela la contraseña.' },
  { en: 'Find files in home you can read; one dotfile is special.', es: 'Encuentra archivos legibles en home; un archivo punto es especial.' },
  { en: 'Decode is not needed yet — search vault/ for a .dat file.', es: 'Aún no hace falta decodificar — busca en vault/ un .dat.' },
  { en: 'Level 12: the password hides in vault/level12.dat among decoy lines.', es: 'Nivel 12: la contraseña está en vault/level12.dat entre líneas señuelo.' },
  { en: 'Level 13: same vault pattern — read the dat file for level 13.', es: 'Nivel 13: mismo patrón vault — lee el dat del nivel 13.' },
  { en: 'Level 14: use find and cat on vault/.', es: 'Nivel 14: usa find y cat en vault/.' },
  { en: 'Level 15: permissions block most files; you own vault/.', es: 'Nivel 15: permisos bloquean muchos archivos; vault/ es tuyo.' },
  { en: 'Level 16: grep for long tokens inside vault/.', es: 'Nivel 16: grep de tokens largos dentro de vault/.' },
  { en: 'Level 17: sort vault files by name, then inspect the highest.', es: 'Nivel 17: ordena archivos vault por nombre e inspecciona el último.' },
  { en: 'Level 18: pipeline head/tail on a large dat file.', es: 'Nivel 18: tubería head/tail en un dat grande.' },
  { en: 'Level 19: environment variable SECRET is not set — read files.', es: 'Nivel 19: la variable SECRET no está — lee archivos.' },
  { en: 'Level 20: tar not required; plain cat still works.', es: 'Nivel 20: no hace falta tar; cat sigue funcionando.' },
  { en: 'Level 21: combine find -name and cat.', es: 'Nivel 21: combina find -name y cat.' },
  { en: 'Level 22: check hidden paths with ls -a.', es: 'Nivel 22: revisa rutas ocultas con ls -a.' },
  { en: 'Level 23: use wc -l to spot the fat file.', es: 'Nivel 23: usa wc -l para ver el archivo más largo.' },
  { en: 'Level 24: awk or cut may help split fields.', es: 'Nivel 24: awk o cut pueden separar campos.' },
  { en: 'Level 25: final vault — display the password to finish the ladder.', es: 'Nivel 25: vault final — muestra la contraseña para terminar la escalera.' },
];

const levels = STORIES.map((story, i) => {
  const level = i + 1;
  return {
    level,
    title: { en: `Bandit ${level}`, es: `Bandit ${level}` },
    story,
    check: {
      question: {
        en: 'When you find a level password in Bandit, you should…',
        es: 'Cuando encuentras una contraseña de nivel en Bandit, debes…',
      },
      choices: [
        { en: 'Post it in a public chat', es: 'Publicarla en un chat' },
        { en: 'Use it only inside the lab and never commit it to Git', es: 'Usarla solo en el lab y no subirla a Git' },
        { en: 'Email it to strangers', es: 'Enviarla a desconocidos' },
      ],
      answer: 1,
    },
  };
});

const out = `/** OverTheWire-style Bandit ladder (${levels.length} levels) — graded in simulator by password in stdout. */
export const BANDIT_LADDER = ${JSON.stringify(levels, null, 2)};
`;
writeFileSync('src/data/banditLadder.js', out);
console.log(`Wrote ${levels.length} bandit levels`);