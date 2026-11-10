/**
 * Fails the build/smoke if any definition term jumps to a missing or
 * obviously mismatched Symbol Index card.
 */
import { SYMBOLS, TERM_LINKS } from '../src/data/symbols.js';

const byId = new Map(SYMBOLS.map((s) => [s.id, s]));
const errors = [];

for (const link of TERM_LINKS) {
  if (!link.symbolId) {
    errors.push(`${link.id}: missing symbolId`);
    continue;
  }
  const symbol = byId.get(link.symbolId);
  if (!symbol) {
    errors.push(`${link.id}: symbolId "${link.symbolId}" does not exist in SYMBOLS`);
    continue;
  }
  for (const lang of ['en', 'es']) {
    if (!link.short?.[lang]) errors.push(`${link.id}: missing short.${lang}`);
    if (!Array.isArray(link.terms?.[lang]) || link.terms[lang].length === 0) {
      errors.push(`${link.id}: missing terms.${lang}`);
    }
    if (!symbol.plain?.[lang]) errors.push(`${link.symbolId}: missing plain.${lang}`);
    if (!symbol.name?.[lang]) errors.push(`${link.symbolId}: missing name.${lang}`);
  }
}

// Known correct destinations — catch regressions like PowerShell → backslash.
const mustMap = {
  'term-powershell': 'powershell-word',
  'term-git': 'git-word',
  'term-directory-folder': 'folder-word',
  'term-cmdlet': 'cmdlet-word',
  'term-path': 'path-word',
  'term-repo': 'repo-word',
  'term-branch': 'branch-word',
  'term-commit': 'commit-word',
  'term-ssh': 'ssh-word',
  'term-profile': 'profile-word',
  'term-script': 'script-word',
  'term-alias': 'alias-word',
  'term-argument': 'argument-word',
  'term-syntax': 'syntax-word',
  'term-man': 'man-word',
  'term-absolute': 'absolute-path-word',
};

for (const [termId, symbolId] of Object.entries(mustMap)) {
  const link = TERM_LINKS.find((t) => t.id === termId);
  if (!link) {
    errors.push(`missing required TERM_LINK ${termId}`);
    continue;
  }
  if (link.symbolId !== symbolId) {
    errors.push(`${termId} must point to ${symbolId}, got ${link.symbolId}`);
  }
}

// Duplicate term keys across links = unpredictable destinations.
for (const lang of ['en', 'es']) {
  const seen = new Map();
  for (const link of TERM_LINKS) {
    for (const term of link.terms[lang] || []) {
      const key = term.toLowerCase();
      if (seen.has(key)) {
        errors.push(`duplicate term "${term}" (${lang}): ${seen.get(key)} and ${link.id}`);
      } else {
        seen.set(key, link.id);
      }
    }
  }
}

if (errors.length) {
  console.error('TERM LINK INTEGRITY FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log(
  `Term link integrity OK: ${TERM_LINKS.length} links → ${SYMBOLS.length} symbols.`,
);
