import type { Club, ShotType } from './enums';
import type { SetupPreset } from './setupPresets';

// Bag type: record of club to carry distance
export type Bag = Record<Club, number | null>;

export type ShotInput = {
  distanceYds: number | null;
  elevationFt: number | null;
  windMph: number | null;
  windDir: import('./enums').WindDirection | null;
  lie: import('./enums').Lie | null;
  slope: import('./enums').Slope | null;
  feet: import('./enums').FeetPosition | null;
};

export type ShotOption = {
  shotType: ShotType;
  club: Club;
  setup: SetupPreset
};
