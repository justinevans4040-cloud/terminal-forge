import { matchCommand } from './commands.js';

/** Primary practice command learners are taught (first string accept). */
export function primaryTaughtCommand(lesson) {
  const acc = lesson.practice?.accept || [];

  const pickFromAccept = () => {
    const posix = acc.find(
      (a) =>
        typeof a === 'string' &&
        !/^[A-Z][a-z]+-/.test(a) &&
        !a.includes('Get-') &&
        !a.includes('Set-') &&
        !a.startsWith('Stop-') &&
        !a.startsWith('param('),
    );
    if (typeof posix === 'string') return posix.trim();
    const first = acc.find((a) => (typeof a === 'string' ? a.trim() : a.cmd?.trim()));
    if (!first) throw new Error(`No practice accept for ${lesson.id}`);
    return typeof first === 'string' ? first.trim() : first.cmd.trim();
  };

  const example = lesson.example?.trim();
  if (example && acc.length) {
    const matched = matchCommand(example, acc, 'en', { lesson });
    if (matched.ok) return example;
    if (lesson.practice?.mode === 'string') return pickFromAccept();
    if (/^ctrl\+c$/i.test(pickFromAccept()) || acc.some((a) => typeof a === 'string' && /^ctrl\+c$/i.test(a.trim()))) {
      return pickFromAccept();
    }
    if (acc.some((a) => {
      const cmd = typeof a === 'string' ? a : a.cmd;
      return typeof cmd === 'string' && (cmd.includes(';') || cmd.includes('&&')) && !example.includes(';');
    })) {
      return pickFromAccept();
    }
  } else if (example) {
    return example;
  }

  return pickFromAccept();
}