import type { Club, Bag, ShotType, ShotInput, ShotOption } from './enums';
import { SHOT_TYPE_RULES } from './shotTypeRules';
import { getSetupPreset} from './setupPresets';
import { adjustSetupPreset } from './adjustSetupPreset';

// Example adjustment multipliers per shot type
const SHOT_TYPE_DISTANCE_FACTOR: Record<ShotType, number> = {
  Stock: 1,
  ClubUpSmooth: 1.07, // e.g., a smooth swing with more club
  Flighted: 0.92,
  Punch: 0.8,
  Knockdown: 0.85,
  Draw: 1,
  Fade: 1,
  Layup: 0.6,
  Recovery: 0.7,
  BumpAndRun: 0.4,
  Flop: 0.7,
  Stinger: 0.9,
};

// Simple wind adjustment per mph (tweak as needed)
function windAdjustment(windMph: number, windDir: ShotInput['windDir']): number {
  if (!windDir || !windMph) return 0;
  if (windDir === 'helping') return -windMph * 1; // -1 yard per mph helping
  if (windDir === 'into') return windMph * 1.5;   // +1.5 yard per mph into
  return 0; // ignore crosswind for now
}

// Elevation adjustment: +1 yard per foot up, -1 per foot down
function elevationAdjustment(elevationFt: number | null): number {
  if (!elevationFt) return 0;
  return elevationFt * 1;
}

// Compute adjusted target for a given shot type
function adjustedCarryTarget(
  input: ShotInput,
  shotType: ShotType
): number | null {
  if (typeof input.distanceYds !== 'number') return null;
  const base = input.distanceYds;
  const elevAdj = elevationAdjustment(input.elevationFt);
  const windAdj = windAdjustment(input.windMph ?? 0, input.windDir);
  const shotTypeAdj = SHOT_TYPE_DISTANCE_FACTOR[shotType] ?? 1;
  return (base + elevAdj + windAdj) / shotTypeAdj;
}

// Find the best matching club in the user's bag for a given target
function findBestClub(bag: Bag, target: number, validClubs?: Club[]): Club | null {
  let bestClub: Club | null = null;
  let smallestDiff = Infinity;
  for (const club in bag) {
    if (validClubs && !validClubs.includes(club as Club)) continue;
    const carry = bag[club as Club];
    if (typeof carry === 'number' && carry > 0) {
      const diff = Math.abs(carry - target);
      if (diff < smallestDiff) {
        bestClub = club as Club;
        smallestDiff = diff;
      }
    }
  }
  return bestClub;
}

// Main engine function: returns ranked, reasonable shot options
export function selectShotOptions(
  bag: Bag,
  input: ShotInput,
  candidateShotTypes: ShotType[]
): ShotOption[] {
  // Step 1: Compute targets & best club for each shot type
  const options = candidateShotTypes
    .map((shotType) => {
      const target = adjustedCarryTarget(input, shotType);
      if (!target) return null;
      const rule = SHOT_TYPE_RULES[shotType];
      const validClubs = Array.isArray(rule.validClubs) ? rule.validClubs : undefined;
      const club = findBestClub(bag, target, validClubs);
      if (!club) return null;
      const clubCarry = bag[club];
      return {
        shotType,
        club,
        clubCarry,
        target,
        diff: Math.abs((clubCarry ?? 0) - target),
      };
    })
    .filter(Boolean) as Array<{ shotType: ShotType; club: Club; clubCarry: number; target: number; diff: number }>;

  // Step 2: Filter out unreasonable options (e.g., >10 yards diff)
  const filtered = options.filter((opt) => opt.diff <= 10);

  // Step 3: Sort by best fit (smallest diff)
  filtered.sort((a, b) => a.diff - b.diff);


  // Step 4: Return in your ShotOption shape (omit clubCarry, target, diff if you want)
  return filtered.map(({ shotType, club }) => { 
    const baseSetup = getSetupPreset(shotType, club);
    if (baseSetup) {
      return {
        shotType,
        club,
        setup: adjustSetupPreset(baseSetup, input),
      }
    }
    
    return {
      shotType,
      club
    }
   
  });
}
