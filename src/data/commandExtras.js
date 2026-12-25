/**
 * Command Reference entries for track catalog commands not covered by a live lesson row.
 * @type {Record<string, { purpose: { en: string, es: string }, example: string, lessonId: string, track: number }>}
 */
export const COMMAND_EXTRAS = {
  chown: {
    track: 5,
    lessonId: 't5-chmod',
    example: 'sudo chown justi:justi report.txt',
    purpose: {
      en: 'Changes which user and group own a file. Pair with chmod when permissions look right but access still fails.',
      es: 'Cambia qué usuario y grupo son dueños de un archivo. Úsalo con chmod cuando los permisos parecen bien pero el acceso falla.',
    },
  },
  copy: {
    track: 3,
    lessonId: 't3-cp',
    example: 'copy notes.txt backup\\notes.txt',
    purpose: {
      en: 'Windows Command Prompt copy — duplicates a file to a new path (does not move the original).',
      es: 'copy de Símbolo del sistema — duplica un archivo en otra ruta (no mueve el original).',
    },
  },
  del: {
    track: 3,
    lessonId: 't3-rm-safe',
    example: 'del old-draft.txt',
    purpose: {
      en: 'Deletes a file in Command Prompt. There is no recycle step — double-check the name first.',
      es: 'Borra un archivo en Símbolo del sistema. No hay papelera — revisa el nombre dos veces.',
    },
  },
  dir: {
    track: 2,
    lessonId: 't2-ls',
    example: 'dir',
    purpose: {
      en: 'Lists files and folders in the current directory on Windows Command Prompt (like ls on Linux).',
      es: 'Lista archivos y carpetas en el directorio actual en Símbolo del sistema (como ls en Linux).',
    },
  },
  findstr: {
    track: 4,
    lessonId: 't4-grep',
    example: 'findstr "error" logs\\app.log',
    purpose: {
      en: 'Searches for text inside files on Windows — the cmd cousin of grep / Select-String.',
      es: 'Busca texto dentro de archivos en Windows — el primo cmd de grep / Select-String.',
    },
  },
  'Get-Location': {
    track: 2,
    lessonId: 't1-pwd',
    example: 'Get-Location',
    purpose: {
      en: 'PowerShell: prints your current folder path (same job as pwd or cd with no argument).',
      es: 'PowerShell: imprime la ruta de la carpeta actual (el mismo trabajo que pwd o cd sin argumentos).',
    },
  },
  icacls: {
    track: 5,
    lessonId: 't5-windows-acl',
    example: 'icacls project\\data /grant justi:(R,W)',
    purpose: {
      en: 'Windows command-line tool to view or change ACL permissions on files and folders.',
      es: 'Herramienta de Windows para ver o cambiar permisos ACL en archivos y carpetas.',
    },
  },
  'Select-String': {
    track: 4,
    lessonId: 't4-grep',
    example: 'Select-String -Path .\\logs\\*.log -Pattern "timeout"',
    purpose: {
      en: 'PowerShell search across files — like findstr or grep, with pipeline-friendly output.',
      es: 'Búsqueda en archivos con PowerShell — como findstr o grep, con salida lista para tuberías.',
    },
  },
  'Set-Acl': {
    track: 5,
    lessonId: 't5-windows-acl',
    example: 'Get-Acl .\\share | Set-Acl .\\copy\\share',
    purpose: {
      en: 'PowerShell cmdlet to apply an access control list to a path (often after Get-Acl).',
      es: 'Cmdlet de PowerShell para aplicar una lista de control de acceso a una ruta (a menudo tras Get-Acl).',
    },
  },
  tracert: {
    track: 11,
    lessonId: 't11-ping',
    example: 'tracert example.com',
    purpose: {
      en: 'Shows each hop between your PC and a host — useful when a site loads slowly or not at all.',
      es: 'Muestra cada salto entre tu PC y un host — útil cuando un sitio carga lento o no carga.',
    },
  },
  uniq: {
    track: 4,
    lessonId: 't4-sort-uniq',
    example: 'sort names.txt | uniq',
    purpose: {
      en: 'Filters repeated adjacent lines — usually after sort so duplicates sit together.',
      es: 'Filtra líneas repetidas adyacentes — normalmente después de sort para juntar duplicados.',
    },
  },
  wget: {
    track: 11,
    lessonId: 't11-curl',
    example: 'wget https://example.com/file.zip',
    purpose: {
      en: 'Downloads a file from a URL on Linux/Termux. On Windows, curl -O is the close cousin.',
      es: 'Descarga un archivo desde una URL en Linux/Termux. En Windows, curl -O es el primo cercano.',
    },
  },
};