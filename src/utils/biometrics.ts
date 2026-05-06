import type { BiometricData } from '../services/googleFit';

/**
 * Calculates a caloric adjustment based on recent biometric data.
 *
 * @remarks
 * This function uses a simple heuristic:
 * - High steps increase the base calories.
 * - Poor sleep reduces recommended heavy meals.
 * - Low HRV indicates stress, favoring lighter meals.
 *
 * @param biometrics - The user's biometric data from Google Fit.
 * @returns An integer representing the caloric adjustment delta.
 */
export function calculateCaloricAdjustment(biometrics: BiometricData): number {
  let adjustment = 0;

  // Active lifestyle adjustment
  if (biometrics.steps > 10000) {
    adjustment += 300;
  } else if (biometrics.steps > 5000) {
    adjustment += 100;
  }

  // Sleep debt recovery
  if (biometrics.sleepHours < 6) {
    // Recommend slightly fewer calories to avoid heavy digestion
    adjustment -= 100;
  }

  // Stress indicator
  if (biometrics.hrv < 40) {
    adjustment -= 50;
  }

  return adjustment;
}
