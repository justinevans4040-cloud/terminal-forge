/** Where the lesson / tool back affordance returns after leaving a track lesson. */
export const TOOL_SURFACE_MODES = new Set([
  'reference',
  'symbols',
  'challenges',
  'troubleshoot',
  'projects',
  'assessments',
  'recovery',
]);

export function normalizeToolReturn(value) {
  if (value === 'track' || value === 'hub') return value;
  if (TOOL_SURFACE_MODES.has(value)) return value;
  return 'hub';
}