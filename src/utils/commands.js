/** Normalize user terminal input for comparison. */
export function normalizeCmd(s, opts = {}) {
  let v = String(s || '')
    .trim()
    .replace(/\s+/g, ' ');
  if (opts.stripSudo !== false) {
    const acc = opts.lesson?.practice?.accept || [];
    const acceptHasSudo = acc.some((a) => {
      const cmd = typeof a === 'string' ? a : a.cmd;
      return typeof cmd === 'string' && /^sudo\s+/i.test(cmd.trim());
    });
    const allowSudo = opts.allowSudo || opts.lesson?.practice?.allowSudo || acceptHasSudo;
    if (!allowSudo) v = v.replace(/^sudo\s+/i, '');
  }
  return v;
}

/**
 * Match practice input against accepted commands.
 * Returns { ok, exact, matched, note } where note explains alternatives (bilingual key).
 */
export function matchCommand(input, accept, lang = 'en', opts = {}) {
  const v = normalizeCmd(input, opts);
  if (!v) {
    return {
      ok: false,
      exact: false,
      matched: null,
      note: lang === 'en' ? 'Enter a command first.' : 'Escribe un comando primero.',
    };
  }

  const list = (accept || []).map((a) => ({
    raw: a.cmd || a,
    note: a.note || null,
  }));

  for (const item of list) {
    const target = normalizeCmd(typeof item.raw === 'string' ? item.raw : item.raw, opts);
    if (v === target) {
      const isPrimary = normalizeCmd(list[0].raw) === v;
      let note = '';
      if (!isPrimary && item.note) {
        note = item.note[lang] || item.note.en || '';
      } else if (!isPrimary) {
        note =
          lang === 'en'
            ? `Accepted alternative to \`${list[0].raw}\`. Platforms often ship more than one name for the same job.`
            : `Alternativa aceptada a \`${list[0].raw}\`. En distintas plataformas el mismo trabajo puede tener otro nombre.`;
      }
      return { ok: true, exact: isPrimary, matched: target, note };
    }
  }

  return {
    ok: false,
    exact: false,
    matched: null,
    note:
      lang === 'en'
        ? 'Not quite. Compare your command with the lesson target — spacing and spelling matter.'
        : 'Casi. Compara tu comando con el objetivo — importan espacios y ortografía.',
  };
}
