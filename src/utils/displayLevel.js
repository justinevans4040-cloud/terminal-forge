/** Presentation-only operator rank from total XP earned (no persistence). */

const THRESHOLDS = [0, 180, 450, 900, 1600, 2800, 4500, 7000, 10000];

const NAMES = {
  en: ['Recruit', 'Shell Scout', 'Path Walker', 'File Runner', 'Pipeline Pilot', 'Root Cadet', 'Ops Veteran', 'Forge Captain', 'Titan'],
  es: ['Recluta', 'Explorador', 'Caminante', 'Corredor', 'Piloto', 'Cadete', 'Veterano', 'Capitán', 'Titán'],
};

export function displayOperatorLevel(xpEarned, lang = 'en') {
  const x = Math.max(0, xpEarned || 0);
  let level = 0;
  for (let i = THRESHOLDS.length - 1; i >= 0; i -= 1) {
    if (x >= THRESHOLDS[i]) {
      level = i;
      break;
    }
  }
  const names = NAMES[lang] || NAMES.en;
  const name = names[level] || names[0];
  const cur = THRESHOLDS[level];
  const next = THRESHOLDS[level + 1];
  const pct = next ? Math.round(((x - cur) / (next - cur)) * 100) : 100;
  const nextName = next ? names[level + 1] : name;
  const toNext = next ? next - x : 0;
  return { level: level + 1, name, pct, nextName, toNext, cur, next };
}