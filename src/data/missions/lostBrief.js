import { file } from '../../lab/fsTree.js';

const BRIEF_CONTENT = `CLIENT ALPHA — BRIEF
Scope: Operator path for Terminal Forge + handoff notes for Python Pal customers
Deadline: before the call
Owner: justi@justinlenovo
Do not lose this file. The client opens Desktop/client-alpha/client-brief.txt
`;

/**
 * Flagship Operator Gym mission — Lost File (product bible).
 * Skills exercised from existing TF spine: pwd, ls/dir, cd, find, cat/type, mv.
 */
export const LOST_BRIEF = {
  id: 'lost-brief',
  home: '/home/justi',
  startCwd: '/home/justi',
  targetName: 'client-brief.txt',
  targetLostPath: '/home/justi/Downloads/sort-later/client-brief.txt',
  targetRestoredPath: '/home/justi/Desktop/client-alpha/client-brief.txt',
  contentMustInclude: 'CLIENT ALPHA — BRIEF',
  skillsFromTracks: [1, 2, 3, 4],

  title: {
    en: 'Lost brief',
    es: 'Brief perdido',
  },
  stakes: {
    en: 'Client Alpha opens the folder in five minutes. If the brief is missing, you look unserious — and the call dies.',
    es: 'Client Alpha abre la carpeta en cinco minutos. Si falta el brief, pareces poco serio — y la llamada muere.',
  },
  briefing: {
    en: `A cleanup script ran last night on this machine.

The file still exists. It is still named client-brief.txt.
It is no longer where the client expects it:

  Desktop/client-alpha/client-brief.txt

Your job:
1. Orient — know where you are.
2. Find the file without being handed the path.
3. Move it back to Desktop/client-alpha/
4. Read it there and prove the content is intact.

This is not a vocabulary quiz. The shell will not accept "the right phrase" unless the machine state is fixed.`,
    es: `Anoche corrió un script de limpieza en esta máquina.

El archivo todavía existe. Sigue llamándose client-brief.txt.
Ya no está donde el cliente lo espera:

  Desktop/client-alpha/client-brief.txt

Tu trabajo:
1. Oriéntate — sabe dónde estás.
2. Encuentra el archivo sin que te regalen la ruta.
3. Muévelo de vuelta a Desktop/client-alpha/
4. Léelo ahí y prueba que el contenido está intacto.

Esto no es un quiz de vocabulario. El shell no acepta “la frase correcta” si el estado de la máquina no está arreglado.`,
  },
  success: {
    en: 'Brief restored and verified. That is operator work — locate, move, prove.',
    es: 'Brief restaurado y verificado. Eso es trabajo de operador — localizar, mover, probar.',
  },
  objectives: [
    {
      id: 'orient',
      flag: 'oriented',
      en: 'Orient (pwd / ls / cd)',
      es: 'Orientarte (pwd / ls / cd)',
    },
    {
      id: 'locate',
      flag: 'located',
      en: 'Locate client-brief.txt',
      es: 'Localizar client-brief.txt',
    },
    {
      id: 'restore',
      flag: 'restored',
      en: 'Restore to Desktop/client-alpha/',
      es: 'Restaurar en Desktop/client-alpha/',
    },
    {
      id: 'verify',
      flag: 'verified',
      en: 'Verify by reading it in the client folder',
      es: 'Verificar leyéndolo en la carpeta del cliente',
    },
  ],
  hints: [
    {
      en: 'Start cold: pwd, then ls. Read Desktop/client-alpha/ so you see what the client expects.',
      es: 'Empieza en frío: pwd, luego ls. Mira Desktop/client-alpha/ para ver qué espera el cliente.',
    },
    {
      en: 'Search by name from home: find ~ -name client-brief.txt',
      es: 'Busca por nombre desde home: find ~ -name client-brief.txt',
    },
    {
      en: 'Downloads is where messy scripts often dump files. Check sort-later.',
      es: 'Downloads es donde los scripts desordenados suelen tirar archivos. Revisa sort-later.',
    },
    {
      en: 'mv <where-it-is> Desktop/client-alpha/   then: cat Desktop/client-alpha/client-brief.txt',
      es: 'mv <dónde-está> Desktop/client-alpha/   luego: cat Desktop/client-alpha/client-brief.txt',
    },
  ],

  buildTree() {
    return {
      home: {
        justi: {
          Desktop: {
            'client-alpha': {
              'README.txt': file(
                'Put the client brief here.\nRequired filename: client-brief.txt\n',
                'Aug 6 08:02',
              ),
              'notes-old.txt': file('Old scratch. Not the brief.\n', 'Jul 12 11:00'),
            },
            archive: {
              '2024': {
                'todo.txt': file('ignore\n', 'Jan 2 10:00'),
              },
            },
          },
          Documents: {
            drafts: {
              'meeting-scribble.txt': file('call notes — not the brief\n', 'Aug 4 16:40'),
            },
          },
          Downloads: {
            'sort-later': {
              'client-brief.txt': file(BRIEF_CONTENT, 'Aug 5 21:14'),
              'random-download.txt': file('noise\n', 'Aug 5 19:01'),
            },
            'installer.log': file('ok\n', 'Aug 3 09:00'),
          },
          '.cache': {
            'trash-sim': {
              'client-brief.bak': file('STALE COPY — wrong file\n', 'Aug 5 21:10'),
            },
          },
        },
      },
    };
  },
};

export const MISSIONS = [LOST_BRIEF];
