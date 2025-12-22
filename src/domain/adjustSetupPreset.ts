import type { SetupPreset } from './setupPresets';
import type { ShotInput } from '@/domain/types';

export function adjustSetupPreset(
  base: SetupPreset,
  shotInput: ShotInput
): SetupPreset {
  const out: SetupPreset = { ...base };
  let notes: string[] = [];

  // --- Lie ---
  switch (shotInput.lie) {
    case 'rough':
      out.ballPosition = 'slightly back of stock';
      out.stanceWidth = 'slightly wider';
      notes.push('Account for thicker grass.');
      break;
    case 'sand':
      out.stanceWidth = 'wide';
      out.ballPosition = 'slightly forward of stock';
      out.shaftLean = 'slightly forward';
      notes.push('Prioritize steep attack.');
      break;
    case 'tee':
      out.ballPosition = 'forward';
      notes.push('Ball teed up—focus on upward strike.');
      break;
    case 'recovery':
      out.stanceWidth = 'narrow';
      out.ballPosition = 'back';
      out.shaftLean = 'forward';
      notes.push('Recovery: clubface more square, prioritize contact.');
      break;
    // fairway: no adjustment needed
  }

  // --- Slope ---
  switch (shotInput.slope) {
    case 'uphill':
      out.shoulderTilt = 'slightly more';
      out.weightDistribution = 'slightly back';
      notes.push('Expect higher launch, less distance.');
      break;
    case 'downhill':
      out.shoulderTilt = 'slightly less';
      out.weightDistribution = 'slightly forward';
      notes.push('Expect lower launch, more roll.');
      break;
    // level: no adjustment needed
  }

  // --- Feet position ---
  switch (shotInput.feet) {
    case 'above':
      out.stanceWidth = 'slightly wider';
      out.ballPosition = 'back';
      notes.push('Ball above feet: expect draw/hook, swing more upright.');
      break;
    case 'below':
      out.stanceWidth = 'slightly wider';
      out.ballPosition = 'forward';
      notes.push('Ball below feet: expect fade/slice, maintain balance.');
      break;
    // level: no adjustment needed
  }

  // --- Wind direction ---
  switch (shotInput.windDir) {
    case 'helping':
      notes.push('Downwind: may need less club, lower ball flight helps.');
      break;
    case 'into':
      out.shaftLean = 'slightly forward';
      out.ballPosition = 'slightly back of stock';
      notes.push('Into wind: take more club, keep ball down.');
      break;
    case 'crossLtoR':
      notes.push('Wind left-to-right: aim left, expect fade/slice.');
      break;
    case 'crossRtoL':
      notes.push('Wind right-to-left: aim right, expect draw/hook.');
      break;
  }

  // --- Combine notes ---
  if (notes.length > 0) {
    out.notes = ((out.notes ?? '') + ' ' + notes.join(' ')).trim();
  }

  return out;
}
