/** Tokenize a shell line respecting quotes and escapes (bash-like). */
export function tokenizeLine(line) {
  const s = String(line ?? '');
  const tokens = [];
  let cur = '';
  let quote = null;
  let escaped = false;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (escaped) {
      cur += ch;
      escaped = false;
      continue;
    }
    if (quote === "'") {
      if (ch === "'") {
        quote = null;
        if (cur) tokens.push(`\uE000${cur}\uE001`);
        cur = '';
        continue;
      }
      cur += ch;
      continue;
    }
    if (quote === '"') {
      if (ch === '\\') {
        escaped = true;
        continue;
      }
      if (ch === '"') {
        quote = null;
        continue;
      }
      if (ch === '$') {
        const rest = s.slice(i);
        const m = rest.match(/^\$([A-Za-z_][A-Za-z0-9_]*|\{[^}]+\})/);
        if (m) {
          cur += m[0];
          i += m[0].length - 1;
          continue;
        }
      }
      cur += ch;
      continue;
    }
    if (ch === '\\' && quote === null) {
      escaped = true;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (cur) tokens.push(cur);
      cur = '';
      continue;
    }
    if ((ch === '|' || ch === '&' || ch === ';') && quote === null) {
      if (cur) tokens.push(cur);
      cur = '';
      if (ch === '|') tokens.push('|');
      else if (ch === ';') tokens.push(';');
      else if (s[i + 1] === '&') {
        tokens.push('&&');
        i += 1;
      } else {
        tokens.push('&');
      }
      continue;
    }
    cur += ch;
  }
  if (cur) tokens.push(cur);
  return tokens;
}

/** Split into statements by ; && || */
export function splitStatements(tokens) {
  const out = [];
  let cur = [];
  for (const t of tokens) {
    if (t === ';' || t === '&&' || t === '||') {
      if (cur.length) out.push({ tokens: cur, join: t });
      cur = [];
    } else cur.push(t);
  }
  if (cur.length) out.push({ tokens: cur, join: null });
  return out;
}

/** Split pipe stages within one statement. */
export function splitPipes(tokens) {
  const stages = [];
  let cur = [];
  for (const t of tokens) {
    if (t === '|') {
      stages.push(cur);
      cur = [];
    } else cur.push(t);
  }
  stages.push(cur);
  return stages.filter((s) => s.length);
}