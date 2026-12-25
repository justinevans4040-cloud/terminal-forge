import { getNode, resolvePath } from '../lab/fsTree.js';
import { matchCommand } from './commands.js';

export function gradeLessonPractice(session, line, shellResult, lesson, lab, lang) {
  const goal = lab?.goal;
  const mode = lab?.mode || lesson.practice?.mode || 'string';

  if (mode === 'string' || !lab) {
    return matchCommand(line, lesson.practice.accept, lang, { lesson });
  }

  const home = session.home || '/home/justi';
  const cwd = session._shell?.cwd || session.cwd;
  const exitCode = shellResult.exitCode ?? 1;
  const stdout = shellResult.stdout || '';
  const stderr = shellResult.stderr || '';

  if (goal?.exitCode !== undefined && exitCode !== goal.exitCode) {
    return fail(lang, stderr || stdout || `exit ${exitCode}`);
  }
  if (goal?.stdoutIncludes && !stdout.includes(goal.stdoutIncludes)) {
    return fail(lang, stdout || stderr);
  }
  if (goal?.clearScreen && !shellResult.clear) {
    return fail(lang, lang === 'en' ? 'Expected clear.' : 'Se esperaba clear.');
  }
  if (goal?.cwdEquals && cwd !== goal.cwdEquals) {
    return fail(lang, lang === 'en' ? `Wrong folder: ${cwd}` : `Carpeta incorrecta: ${cwd}`);
  }
  if (goal?.cwdEndsWith && !cwd.endsWith(goal.cwdEndsWith)) {
    return fail(lang, lang === 'en' ? `Wrong folder: ${cwd}` : `Carpeta incorrecta: ${cwd}`);
  }
  if (goal?.pathExists) {
    const abs = resolvePath(cwd, goal.pathExists, home);
    if (!getNode(session._shell.root, abs)) {
      return fail(lang, lang === 'en' ? 'Expected file or folder not created yet.' : 'Aún falta el archivo o carpeta esperada.');
    }
  }
  if (goal?.pathMissing) {
    const abs = resolvePath(cwd, goal.pathMissing, home);
    if (getNode(session._shell.root, abs)) {
      return fail(lang, lang === 'en' ? 'File should be removed.' : 'El archivo debería eliminarse.');
    }
  }
  if (goal?.commandOneOf?.length) {
    const norm = line.trim().toLowerCase().split(/\s+/)[0];
    if (!goal.commandOneOf.some((c) => norm === c.toLowerCase() || line.trim().toLowerCase().startsWith(c.toLowerCase()))) {
      return fail(lang, stdout || stderr);
    }
  }
  if (goal?.commandIncludes && !line.toLowerCase().includes(goal.commandIncludes.toLowerCase())) {
    return fail(lang, stdout || stderr);
  }

  const stringFallback = matchCommand(line, lesson.practice.accept, lang, { lesson });
  if (!stringFallback.ok && !goal) return stringFallback;

  return {
    ok: true,
    exact: true,
    matched: line.trim(),
    note: '',
    output: [stdout, stderr].filter(Boolean).join('\n') || lesson.practice.output || '',
  };
}

function fail(lang, detail) {
  return {
    ok: false,
    exact: false,
    matched: null,
    note:
      lang === 'en'
        ? `Not quite yet.${detail ? ` ${detail}` : ''} Compare with the lesson example.`
        : `Todavía no.${detail ? ` ${detail}` : ''} Compara con el ejemplo de la lección.`,
    output: detail || '',
  };
}