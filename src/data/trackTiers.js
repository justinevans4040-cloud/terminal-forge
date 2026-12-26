/** Curriculum tiers for mission-board grouping (track ids from tracksCatalog). */
export const TRACK_TIER_DEFS = [
  {
    id: 'foundations',
    label: { en: 'Foundations', es: 'Fundamentos' },
    trackIds: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'operator',
    label: { en: 'Operator', es: 'Operador' },
    trackIds: [7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: 'admin',
    label: { en: 'Admin', es: 'Admin' },
    trackIds: [14, 15, 16, 17, 18, 19, 20],
  },
  {
    id: 'elite',
    label: { en: 'Elite', es: 'Élite' },
    trackIds: [21, 22, 23, 24, 25, 26, 27],
  },
];

export function tierForTrack(trackId) {
  return TRACK_TIER_DEFS.find((t) => t.trackIds.includes(trackId)) || TRACK_TIER_DEFS[0];
}