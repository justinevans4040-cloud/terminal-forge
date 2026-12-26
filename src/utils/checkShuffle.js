/** Deterministic shuffle for lesson knowledge checks (not always index 0). */
function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffledCheck(lessonId, check) {
  if (!check?.choices?.length) return { choices: [], answer: 0, explain: check?.explain };
  const indices = check.choices.map((_, i) => i);
  const seed = hashString(String(lessonId));
  indices.sort((a, b) => hashString(`${seed}-${a}`) - hashString(`${seed}-${b}`));
  const choices = indices.map((i) => check.choices[i]);
  const answer = indices.indexOf(check.answer);
  return { choices, answer, explain: check.explain };
}