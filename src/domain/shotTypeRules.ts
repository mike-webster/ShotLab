// shotTypeRules.ts

import type { ShotType, Lie, WindDirection, Slope, Club } from './enums';

// Define allowed conditions for each shot type.
type ShotTypeRule = {
  allowedLies?: Lie[];
  forbiddenLies?: Lie[];
  allowedWind?: WindDirection[] | 'any';
  allowedSlope?: Slope[] | 'any';
  minDistance?: number;
  maxDistance?: number;
  validClubs?: Club[] | 'any';
  // add other rules as needed
};

const LONG_IRONS: Club[] = ['3i', '4i', '5i'];
const MID_IRONS: Club[]  = ['6i', '7i', '8i'];
const SHORT_IRONS: Club[] = ['9i', 'PW', 'GW'];
const WEDGES: Club[] = ['PW', 'GW', 'SW', 'LW'];
const HYBRIDS: Club[] = ['3H', '4H', '5H'];
const WOODS: Club[] = ['DR', '3W', '5W'];

export const SHOT_TYPE_RULES: Record<ShotType, ShotTypeRule> = {
  ['Stock']: {
    allowedLies: ['tee', 'fairway', 'rough'],
    allowedWind: 'any',
    allowedSlope: 'any',
    // All clubs except putter
    validClubs: [...WOODS, ...HYBRIDS, ...LONG_IRONS, ...MID_IRONS, ...SHORT_IRONS, ...WEDGES],
  },
  ['ClubUpSmooth']: {
    allowedLies: ['fairway', 'rough'],
    allowedWind: 'any',
    allowedSlope: 'any',
    // Same as stock
    validClubs: [...WOODS, ...HYBRIDS, ...LONG_IRONS, ...MID_IRONS, ...SHORT_IRONS, ...WEDGES],
  },
  ['Flighted']: {
    allowedLies: ['fairway', 'rough'],
    allowedWind: ['into', 'crossLtoR', 'crossRtoL'],
    allowedSlope: 'any',
    // Generally irons, some hybrids
    validClubs: [...LONG_IRONS, ...MID_IRONS, ...SHORT_IRONS, ...HYBRIDS],
  },
  ['Punch']: {
    allowedLies: ['rough', 'recovery', 'fairway'],
    allowedWind: ['into', 'crossLtoR', 'crossRtoL'],
    maxDistance: 170,
    // Only mid-long irons and hybrids
    validClubs: [...LONG_IRONS, ...MID_IRONS, ...HYBRIDS],
  },
  ['Knockdown']: {
    allowedLies: ['fairway', 'rough'],
    allowedWind: ['into', 'crossLtoR', 'crossRtoL'],
    allowedSlope: ['level', 'downhill'],
    // 6-9 iron, PW; no woods or hybrids
    validClubs: ['6i', '7i', '8i', '9i', 'PW'],
  },
  ['Draw']: {
    allowedLies: ['fairway', 'rough'],
    allowedWind: 'any',
    allowedSlope: 'any',
    // All except wedges (draws not common with SW/LW/GW)
    validClubs: [...WOODS, ...HYBRIDS, ...LONG_IRONS, ...MID_IRONS, '9i', 'PW'],
  },
  ['Fade']: {
    allowedLies: ['fairway', 'rough'],
    allowedWind: 'any',
    allowedSlope: 'any',
    // Same as draw
    validClubs: [...WOODS, ...HYBRIDS, ...LONG_IRONS, ...MID_IRONS, '9i', 'PW'],
  },
  ['Layup']: {
    allowedLies: undefined,
    allowedWind: 'any',
    maxDistance: 210,
    // Any club, but typically woods, hybrids, long/mid irons
    validClubs: [...WOODS, ...HYBRIDS, ...LONG_IRONS, ...MID_IRONS, '9i', 'PW'],
  },
  ['Recovery']: {
    allowedLies: ['recovery', 'rough', 'sand'],
    allowedWind: 'any',
    allowedSlope: 'any',
    maxDistance: 130,
    // Mid-short irons, wedges, hybrids
    validClubs: [...MID_IRONS, ...SHORT_IRONS, ...WEDGES, ...HYBRIDS],
  },
  ['BumpAndRun']: {
    allowedLies: ['fairway', 'rough'],
    allowedSlope: ['level', 'downhill'],
    maxDistance: 50,
    // 7i-9i, PW, GW, SW (no LW, no woods, no hybrids)
    validClubs: ['7i', '8i', '9i', 'PW', 'GW', 'SW'],
  },
  ['Flop']: {
    allowedLies: ['fairway', 'rough', 'sand'],
    allowedSlope: ['level', 'uphill'],
    maxDistance: 40,
    // SW, LW only (sometimes GW)
    validClubs: ['SW', 'LW'],
  },
  ['Stinger']: {
    allowedLies: ['tee', 'fairway'],
    allowedWind: ['into', 'crossLtoR', 'crossRtoL'],
    allowedSlope: ['level'],
    maxDistance: 230,
    minDistance: 140,
    // Woods, long irons, hybrids
    validClubs: ['DR', '3W', '5W', '3H', '4H', '2i', '3i', '4i'],
  },
};