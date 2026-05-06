"use client";

import { create } from 'zustand';
import type { BiometricData } from '../services/googleFit';
import type { RestaurantContext } from '../services/places';

export interface AppState {
  biometrics: BiometricData | null;
  currentRestaurant: RestaurantContext | null;
  smartSwaps: unknown[];
  isLoading: boolean;
  setBiometrics: (data: BiometricData) => void;
  setCurrentRestaurant: (data: RestaurantContext) => void;
  setSmartSwaps: (swaps: unknown[]) => void;
  setIsLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  biometrics: null,
  currentRestaurant: null,
  smartSwaps: [],
  isLoading: false,
  setBiometrics: (data) => set({ biometrics: data }),
  setCurrentRestaurant: (data) => set({ currentRestaurant: data }),
  setSmartSwaps: (swaps) => set({ smartSwaps: swaps }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
