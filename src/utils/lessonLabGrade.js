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
  if (goal?.stdoutIncludesAny?.length) {
    if (!goal.stdoutIncludesAny.some((needle) => stdout.includes(needle))) {
      return fail(lang, stdout || stderr);
    }
  } else if (goal?.stdoutIncludes && !stdout.includes(goal.stdoutIncludes)) {
    return fail(lang, stdout || stderr);
  }
  if (goal?.stdoutEmpty && stdout.trim().length > 0) {
    return fail(lang, lang === 'en' ? 'Output should be empty — check redirection.' : 'La salida debería estar vacía — revisa la redirección.');
  }
  if (goal?.sudoTimestampValid) {
    const until = session._shell?.sudoValidUntil || 0;
    if (until <= Date.now()) {
      return fail(
        lang,
        lang === 'en' ? 'sudo timestamp not refreshed (run sudo -v).' : 'Marca de sudo no actualizada (usa sudo -v).',
      );
    }
  }
  if (goal?.stdoutExcludes && stdout.includes(goal.stdoutExcludes)) {
    return fail(lang, lang === 'en' ? 'Output should be empty or redirected.' : 'La salida debería estar vacía o redirigida.');
  }
  if (goal?.stdoutNotIncludes && stdout.includes(goal.stdoutNotIncludes)) {
    return fail(lang, stdout || stderr);
  }
  if (goal?.fileContentIncludes) {
    const abs = resolvePath(cwd, goal.fileContentIncludes.path, home);
    const node = getNode(session._shell.root, abs);
    const body = node && node.content ? node.content : '';
    if (!body.includes(goal.fileContentIncludes.text)) {
      return fail(lang, lang === 'en' ? 'File content does not match yet.' : 'El contenido del archivo aún no coincide.');
    }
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
  if (goal?.taughtMatchesAccept) {
    const m = matchCommand(line, lesson.practice.accept, lang, { lesson });
    if (!m.ok) return fail(lang, m.note || '');
    if (goal.exitCode !== undefined && exitCode !== goal.exitCode) {
      return fail(lang, stderr || stdout || `exit ${exitCode}`);
    }
    return {
      ok: true,
      exact: m.exact,
      matched: m.matched,
      note: m.note,
      output: [stdout, stderr].filter(Boolean).join('\n') || lesson.practice.output || '',
    };
  }

  if (goal) {
    const capstoneSteps = lab?.steps?.length > 1;
    if (!goal.allowAnyCommand && !capstoneSteps) {
      const m = matchCommand(line, lesson.practice.accept, lang, { lesson });
      if (!m.ok) return fail(lang, m.note || '');
      return {
        ok: true,
        exact: m.exact,
        matched: m.matched,
        note: m.note,
        output: [stdout, stderr].filter(Boolean).join('\n') || lesson.practice.output || '',
      };
    }
    return {
      ok: true,
      exact: true,
      matched: line.trim(),
      note: '',
      output: [stdout, stderr].filter(Boolean).join('\n') || lesson.practice.output || '',
    };
  }

  const stringFallback = matchCommand(line, lesson.practice.accept, lang, { lesson });
  if (!stringFallback.ok) return stringFallback;

  return {
    ok: true,
    exact: stringFallback.exact,
    matched: stringFallback.matched,
    note: stringFallback.note || '',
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