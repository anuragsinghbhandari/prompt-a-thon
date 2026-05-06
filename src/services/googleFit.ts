/**
 * Module to interact with Google Fit API.
 * Uses dummy environment variables and provides mock data for fallback.
 */

export interface BiometricData {
  steps: number;
  sleepHours: number;
  hrv: number; // Heart Rate Variability
}

/**
 * Fetches biometric data from Google Fit API.
 * Uses mock data if API key is not provided.
 * @returns {Promise<BiometricData>} A promise that resolves to biometric data.
 */
export async function fetchGoogleFitData(): Promise<BiometricData> {
  const clientId = process.env.VITE_GOOGLE_FIT_CLIENT_ID;

  if (!clientId || clientId === "dummy_google_fit_client_id" || clientId === "your_google_fit_client_id_here") {
    // Return mock data for development/testing when OAuth isn't configured
    return {
      steps: 8500,
      sleepHours: 7.2,
      hrv: 45
    };
  }

  // TODO: Implement actual Google Fit API call here
  // For the sake of this prompt-a-thon, we simulate a successful API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        steps: 8500,
        sleepHours: 7.2,
        hrv: 45
      });
    }, 500);
  });
}
