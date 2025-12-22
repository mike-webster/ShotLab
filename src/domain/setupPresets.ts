import type { Club, ShotType } from './enums';

// 1. Map each club to a general category for setup purposes.
export type ClubCategory = 'wood' | 'hybrid' | 'longIron' | 'midIron' | 'shortIron' | 'wedge';

export const CLUB_CATEGORY: Record<Club, ClubCategory> = {
  'DR': 'wood',
  '3W': 'wood',
  '5W': 'wood',
  '3H': 'hybrid',
  '4H': 'hybrid',
  '5H': 'hybrid',
  '4i': 'longIron',
  '5i': 'longIron',
  '6i': 'midIron',
  '7i': 'midIron',
  '8i': 'shortIron',
  '9i': 'shortIron',
  'PW': 'wedge',
  'GW': 'wedge',
  'SW': 'wedge',
  'LW': 'wedge',
};

// 2. Setup fields for each shot (expand as needed)
export type BallPosition =
  | 'lead heel'
  | 'lead instep'
  | 'lead toe'
  | 'center'
  | 'trail instep'
  | 'stock'
  | 'slightly back of stock'
  | 'slightly forward of stock'
  | 'forward'
  | 'back';
export type StanceWidth =
  | 'stock'
  | 'normal'
  | 'wide'
  | 'narrow'
  | 'slightly wider'
  | 'slightly narrower'
  | 'very wide'
  | 'very narrow';
export type ShoulderTilt =
  | 'stock'
  | 'normal'
  | 'slightly more'
  | 'slightly less'
  | 'more'
  | 'less'
  | 'none'
  | 'neutral';
export type WeightDistribution =
  | 'stock'
  | 'even'
  | 'forward'
  | 'back'
  | 'slightly forward'
  | 'slightly back'
  | 'on lead foot'
  | 'on trail foot'
  | 'mostly forward'
  | 'mostly back';
export type HandPosition =
  | 'stock'
  | 'normal'
  | 'ahead of ball'
  | 'slightly ahead'
  | 'even with ball'
  | 'slightly back'
  | 'lower'
  | 'higher';
export type ShaftLean =
  | 'stock'
  | 'neutral'
  | 'forward'
  | 'slightly forward'
  | 'back'
  | 'slightly back';
export type FaceAngle = 'square' | 'open' | 'closed';

export type SetupPreset = {
  ballPosition: BallPosition;
  stanceWidth: StanceWidth;
  shaftLean?: ShaftLean;
  weightDistribution?: WeightDistribution;
  faceAngle?: FaceAngle;
  shoulderTilt?: ShoulderTilt;
  notes?: string;
};

// 3. Main preset matrix: ShotType × ClubCategory
export const SETUP_PRESETS: Record<ShotType, Partial<Record<ClubCategory, SetupPreset>>> = {
  Stock: {
    wood:      { ballPosition: 'forward', stanceWidth: 'wide',   shaftLean: 'neutral', weightDistribution: 'even' },
    hybrid:    { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    longIron:  { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    midIron:   { ballPosition: 'center',     stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    shortIron: { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
    wedge:     { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
  },
  ClubUpSmooth: {
    wood:      { ballPosition: 'forward', stanceWidth: 'wide',   shaftLean: 'neutral', weightDistribution: 'even', notes: 'Smooth tempo, relaxed hands' },
    hybrid:    { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even', notes: 'Smooth tempo, relaxed hands' },
    longIron:  { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even', notes: 'Smooth tempo' },
    midIron:   { ballPosition: 'center',     stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even', notes: 'Smooth tempo' },
    shortIron: { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
    wedge:     { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
  },
  Flighted: {
    wood:      { ballPosition: 'center', stanceWidth: 'wide',   shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
    hybrid:    { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
    longIron:  { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
    midIron:   { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
    shortIron: { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
    wedge:     { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Choke down, 3/4 swing' },
  },
  Punch: {
    longIron:  { ballPosition: 'back', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Hands ahead, abbreviated finish' },
    midIron:   { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Hands ahead, abbreviated finish' },
    hybrid:    { ballPosition: 'back', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Keep ball low' },
  },
  Knockdown: {
    longIron:  { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Three-quarter finish' },
    midIron:   { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Three-quarter finish' },
    shortIron: { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Three-quarter finish' },
  },
  Draw: {
    wood:      { ballPosition: 'forward', stanceWidth: 'wide',   faceAngle: 'closed', weightDistribution: 'even', notes: 'Aim right, release hands' },
    hybrid:    { ballPosition: 'forward', stanceWidth: 'normal', faceAngle: 'closed', weightDistribution: 'even' },
    longIron:  { ballPosition: 'forward', stanceWidth: 'normal', faceAngle: 'closed', weightDistribution: 'even' },
    midIron:   { ballPosition: 'center',     stanceWidth: 'normal', faceAngle: 'closed', weightDistribution: 'even' },
    shortIron: { ballPosition: 'center',     stanceWidth: 'narrow', faceAngle: 'closed', weightDistribution: 'even' },
  },
  Fade: {
    wood:      { ballPosition: 'forward', stanceWidth: 'wide',   faceAngle: 'open', weightDistribution: 'even', notes: 'Aim left, hold face open' },
    hybrid:    { ballPosition: 'forward', stanceWidth: 'normal', faceAngle: 'open', weightDistribution: 'even' },
    longIron:  { ballPosition: 'forward', stanceWidth: 'normal', faceAngle: 'open', weightDistribution: 'even' },
    midIron:   { ballPosition: 'center',     stanceWidth: 'normal', faceAngle: 'open', weightDistribution: 'even' },
    shortIron: { ballPosition: 'center',     stanceWidth: 'narrow', faceAngle: 'open', weightDistribution: 'even' },
  },
  Layup: {
    wood:      { ballPosition: 'forward', stanceWidth: 'wide',   shaftLean: 'neutral', weightDistribution: 'even', notes: 'Conservative swing, avoid hazards' },
    hybrid:    { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    longIron:  { ballPosition: 'forward', stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    midIron:   { ballPosition: 'center',     stanceWidth: 'normal', shaftLean: 'neutral', weightDistribution: 'even' },
    shortIron: { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
    wedge:     { ballPosition: 'center',     stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
  },
  Recovery: {
    longIron:  { ballPosition: 'back', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Keep low, avoid trees' },
    midIron:   { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Keep low, avoid trees' },
    hybrid:    { ballPosition: 'back', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward' },
    wedge:     { ballPosition: 'center',  stanceWidth: 'narrow', shaftLean: 'neutral', weightDistribution: 'even' },
  },
  BumpAndRun: {
    midIron:   { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward' },
    shortIron: { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward' },
    wedge:     { ballPosition: 'back', stanceWidth: 'narrow', shaftLean: 'forward', weightDistribution: 'forward' },
  },
  Flop: {
    wedge:     { ballPosition: 'forward', stanceWidth: 'wide', shaftLean: 'back', weightDistribution: 'back', faceAngle: 'open', notes: 'Open face, use bounce' },
  },
  Stinger: {
    wood:      { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Low, penetrating, abbreviated finish' },
    longIron:  { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward', notes: 'Low, penetrating, abbreviated finish' },
    hybrid:    { ballPosition: 'center', stanceWidth: 'normal', shaftLean: 'forward', weightDistribution: 'forward' },
  },
};

// Helper: Get the setup preset for a given shot and club
export function getSetupPreset(shotType: ShotType, club: Club): SetupPreset | undefined {
  const cat = CLUB_CATEGORY[club];
  return SETUP_PRESETS[shotType][cat];
}
