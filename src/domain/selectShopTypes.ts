// selectShotTypes.ts

import { ShotType, Lie, WindDirection, Slope } from './enums';
import { SHOT_TYPE_RULES } from './shotTypeRules';

// Assumes this shape for shot input
export type ShotInput = {
  distanceYds: number;
  lie: Lie;
  windDir: WindDirection;
  slope: Slope;
};

export function selectValidShotTypes(input: ShotInput): ShotType[] {
  return Object.entries(SHOT_TYPE_RULES)
    .filter(([shotType, rule]) => {
      if (rule.allowedLies && rule.allowedLies !== undefined && !rule.allowedLies.includes(input.lie)) {
        return false;
      }
      if (rule.forbiddenLies && rule.forbiddenLies.includes(input.lie)) {
        return false;
      }
      if (rule.allowedWind && rule.allowedWind !== 'any' && !rule.allowedWind.includes(input.windDir)) {
        return false;
      }
      if (rule.allowedSlope && rule.allowedSlope !== 'any' && !rule.allowedSlope.includes(input.slope)) {
        return false;
      }
      if (typeof rule.minDistance === 'number' && input.distanceYds < rule.minDistance) {
        return false;
      }
      if (typeof rule.maxDistance === 'number' && input.distanceYds > rule.maxDistance) {
        return false;
      }
      return true;
    })
    .map(([shotType]) => shotType as ShotType);
}
