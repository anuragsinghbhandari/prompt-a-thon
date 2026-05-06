import { describe, it, expect } from 'vitest';
import { calculateCaloricAdjustment } from '../utils/biometrics';
import type { BiometricData } from '../services/googleFit';

describe('calculateCaloricAdjustment', () => {
  it('should increase calories for high steps', () => {
    const data: BiometricData = { steps: 12000, sleepHours: 8, hrv: 50 };
    expect(calculateCaloricAdjustment(data)).toBe(300);
  });

  it('should decrease calories for poor sleep', () => {
    const data: BiometricData = { steps: 3000, sleepHours: 5, hrv: 50 };
    expect(calculateCaloricAdjustment(data)).toBe(-100);
  });

  it('should decrease calories for low HRV', () => {
    const data: BiometricData = { steps: 3000, sleepHours: 8, hrv: 35 };
    expect(calculateCaloricAdjustment(data)).toBe(-50);
  });

  it('should apply multiple adjustments correctly', () => {
    const data: BiometricData = { steps: 12000, sleepHours: 5, hrv: 35 };
    // +300 (steps) -100 (sleep) -50 (hrv) = 150
    expect(calculateCaloricAdjustment(data)).toBe(150);
  });
});
