import { primaryTaughtCommand } from './taughtCommand.js';

const HOME = '/home/justi';

function baseTree() {
  return {
    home: {
      justi: {
        projects: {
          notes: { __file: true, content: 'draft\n', mtime: 'Aug 5 21:14' },
          'notes.txt': { __file: true, content: 'alpha\nbeta\n', mtime: 'Aug 5 21:14' },
          'app.log': { __file: true, content: 'error: disk\nerror: auth\nok line\n', mtime: 'Aug 6 09:00' },
          'draft.txt': { __file: true, content: 'wip\n', mtime: 'Aug 5 21:14' },
          'old.txt': { __file: true, content: 'delete me\n', mtime: 'Aug 5 21:14' },
        },
        Documents: {
          'My Notes': { __dir: true, __meta: { mode: '755' } },
        },
        backup: { project: { README: { __file: true, content: '# site\n', mtime: 'Aug 1 08:00' } } },
      },
    },
  };
}

const STRING_PREFIX =
  /^(Get-|Set-|Select-|Invoke-|Test-|Format-|Out-|Compress-|Expand-|Stop-Process|Write-Output|New-Item\b|param\s*\(|try\s*\{|winget |npm |pip |python -m pip |Install-Module |journalctl |systemctl |ssh |scp |ping |tracert |nslookup |pkg |crontab |termux-setup-storage|wsl |ipconfig|ip\s|ssh-keygen|sftp |docker |nano |vim |wget )/i;

function wantsStringShell(taught, lesson) {
  if (lesson.practice?.mode === 'string') return true;
  if (!taught) return false;
  if (STRING_PREFIX.test(taught)) return true;
  if (/^(if |for |while |case )/.test(taught)) return true;
  if (/Get-Item|ErrorAction/.test(taught)) return true;
  return false;
}

/** Default lab when no explicit LESSON_LAB_BY_ID entry exists. */
export function inferLessonLab(lesson) {
  if (!lesson?.practice?.accept?.length) return null;
  if (lesson.practice.mode === 'string') return { mode: 'string' };
  let taught;
  try {
    taught = primaryTaughtCommand(lesson);
  } catch {
    return { mode: 'string' };
  }
  if (wantsStringShell(taught, lesson)) {
    return {
      mode: 'string',
      label: { en: 'Real-world exercise (simulated check)', es: 'Ejercicio real (comprobación simulada)' },
    };
  }
  return {
    mode: 'shell',
    fs: baseTree(),
    cwd: HOME,
    home: HOME,
    goal: { taughtMatchesAccept: true, exitCode: 0 },
  };
}