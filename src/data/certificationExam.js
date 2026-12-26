/**
 * Final certification exam — scenario questions drawn from assessment banks (not duplicate lesson checks).
 */
import { ASSESSMENT_BANKS } from './assessmentBanks.js';

function pickScenarioQuestions() {
  const out = [];
  for (const [trackKey, rows] of Object.entries(ASSESSMENT_BANKS)) {
    const track = Number(trackKey);
    if (!rows?.length) continue;
    const slice = rows.slice(0, 6);
    for (const q of slice) {
      out.push({ ...q, track, certId: `cert-${q.id}` });
    }
  }
  return out;
}

export const CERTIFICATION_EXAM = pickScenarioQuestions();
export const CERTIFICATION_PASS_PCT = 85;