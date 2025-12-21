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

export const SHOT_TYPES = [
  'stock',
  'clubUpSmooth',
  'flighted',
  'punch',
  'highSoft',
] as const;

export type ShotType = typeof SHOT_TYPES[number];

export const SHOT_TYPE_LABELS: Record<ShotType, string> = {
  stock: 'Stock',
  clubUpSmooth: 'Club‑Up Smooth',
  flighted: 'Flighted',
  punch: 'Punch',
  highSoft: 'High / Soft',
};

/* =========================
 * Lie
 * ========================= */

export const LIES = [
  'tee',
  'fairway',
  'rough',
  'sand',
  'recovery',
] as const;

export type Lie = typeof LIES[number];

export const LIE_LABELS: Record<Lie, string> = {
  tee: 'Tee',
  fairway: 'Fairway',
  rough: 'Rough',
  sand: 'Sand',
  recovery: 'Recovery',
};

/* =========================
 * Wind
 * ========================= */

export const WIND_DIRECTIONS = [
  'helping',
  'into',
  'crossLtoR',
  'crossRtoL',
] as const;

export type WindDirection = typeof WIND_DIRECTIONS[number];

export const WIND_DIRECTION_LABELS: Record<WindDirection, string> = {
  helping: 'Helping',
  into: 'Into',
  crossLtoR: 'Cross L → R',
  crossRtoL: 'Cross R → L',
};

/* =========================
 * Slope
 * ========================= */

export const SLOPES = [
  'uphill',
  'level',
  'downhill',
] as const;

export type Slope = typeof SLOPES[number];

export const SLOPE_LABELS: Record<Slope, string> = {
  uphill: 'Uphill',
  level: 'Level',
  downhill: 'Downhill',
};

/* =========================
 * Feet Position
 * ========================= */

export const FEET_POSITIONS = [
  'above',
  'level',
  'below',
] as const;

export type FeetPosition = typeof FEET_POSITIONS[number];

export const FEET_POSITION_LABELS: Record<FeetPosition, string> = {
  above: 'Ball Above Feet',
  level: 'Feet Level',
  below: 'Ball Below Feet',
};
