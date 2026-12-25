/** Track mastery gating: unlock track N after prior track assessment ≥ 80% or placement bypass. */
const PASS_PCT = 80;

export function isTrackUnlocked(trackId, { assessmentScores, placementResult } = {}) {
  const id = Number(trackId);
  if (!Number.isFinite(id) || id <= 1) return true;
  const prev = id - 1;
  const prevScore = assessmentScores?.[prev];
  if (prevScore && typeof prevScore.pct === 'number' && prevScore.pct >= PASS_PCT) return true;
  if (placementResult?.pct >= 70 && Number(placementResult.suggestedTrack) >= id) return true;
  return false;
}

export function unlockHint(trackId, lang, { assessmentScores } = {}) {
  const prev = trackId - 1;
  const score = assessmentScores?.[prev];
  if (lang === 'es') {
    return score
      ? `Pasa la evaluación del track ${prev} con ≥${PASS_PCT}% (tienes ${score.pct}%).`
      : `Pasa la evaluación del track ${prev} con ≥${PASS_PCT}% para desbloquear.`;
  }
  return score
    ? `Pass track ${prev} assessment at ≥${PASS_PCT}% (you have ${score.pct}%).`
    : `Pass track ${prev} assessment at ≥${PASS_PCT}% to unlock.`;
}