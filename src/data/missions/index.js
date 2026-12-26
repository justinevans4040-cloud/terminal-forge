import { LOST_BRIEF } from './lostBrief.js';
import {
  TROUBLESHOOT_MISSIONS,
  WRONG_CWD,
  LOG_ROTATION,
  DISK_FULL,
  PERMISSION_DENIED,
  LOG_SPIKE,
  BROKEN_PATH,
  PORT_CONFLICT,
  BAD_REDIRECT,
  MERGE_CONFLICT,
} from './troubleshootPack.js';

export { LOST_BRIEF } from './lostBrief.js';
export {
  TROUBLESHOOT_MISSIONS,
  WRONG_CWD,
  LOG_ROTATION,
  DISK_FULL,
  PERMISSION_DENIED,
  LOG_SPIKE,
  BROKEN_PATH,
  PORT_CONFLICT,
  BAD_REDIRECT,
  MERGE_CONFLICT,
} from './troubleshootPack.js';

/** Flagship Operator Gym mission (product bible). */
export const OPERATOR_GYM_MISSIONS = [LOST_BRIEF];

/** Troubleshooting mode cards — file/ops scenarios with customWin where needed. */
export const TROUBLESHOOT_SCENARIO_MISSIONS = TROUBLESHOOT_MISSIONS;

export const ALL_MISSIONS = [
  LOST_BRIEF,
  ...TROUBLESHOOT_MISSIONS,
];

/** @param {string} id */
export function getMissionById(id) {
  return ALL_MISSIONS.find((m) => m.id === id) || null;
}