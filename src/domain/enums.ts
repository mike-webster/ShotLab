// src/domain/enums.ts

/* =========================
 * Clubs
 * ========================= */

export const CLUBS = [
  'DR',
  '3W',
  '5W',
  '3H',
  '4H',
  '5H',
  '4i',
  '5i',
  '6i',
  '7i',
  '8i',
  '9i',
  'PW',
  'GW',
  'SW',
  'LW',
] as const;

export type Club = typeof CLUBS[number];

export const CLUB_LABELS: Record<Club, string> = {
  'DR': 'Driver',
  '3W': '3 Wood',
  '5W': '5 Wood',
  '3H': '3 Hybrid',
  '4H': '4 Hybrid',
  '5H': '5 Hybrid',
  '4i': '4 Iron',
  '5i': '5 Iron',
  '6i': '6 Iron',
  '7i': '7 Iron',
  '8i': '8 Iron',
  '9i': '9 Iron',
  'PW': 'Pitching Wedge',
  'GW': 'Gap Wedge',
  'SW': 'Sand Wedge',
  'LW': 'Lob Wedge',
};

/* =========================
 * Shot Types
 * ========================= */

export type ShotType =
  | 'ClubUpSmooth'
  | 'Stock'
  | 'Flighted'
  | 'Punch'
  | 'Knockdown'
  | 'Draw'
  | 'Fade'
  | 'Layup'
  | 'Recovery'
  | 'BumpAndRun'
  | 'Flop'
  | 'Stinger';

export const SHOT_TYPES: ShotType[] = [
  'ClubUpSmooth',
  'Stock',
  'Flighted',
  'Punch',
  'Knockdown',
  'Draw',
  'Fade',
  'Layup',
  'Recovery',
  'BumpAndRun',
  'Flop',
  'Stinger',
];

export const LIES = ['tee', 'fairway', 'rough', 'sand', 'recovery'] as const;
export type Lie = typeof LIES[number];
export const WIND_DIRECTIONS = ['helping', 'into', 'crossLtoR', 'crossRtoL'] as const;
export type WindDirection = typeof WIND_DIRECTIONS[number];
export const SLOPES = ['uphill','level','downhill'] as const;
export type Slope = typeof SLOPES[number];
export const FEET_POSITIONS = ['above', 'level', 'below'] as const;
export type FeetPosition = typeof FEET_POSITIONS[number];

