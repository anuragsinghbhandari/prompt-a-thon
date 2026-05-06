# Aura Technical Specifications

## Architecture Overview
Aura is built as a highly performant, accessible Single Page Application (SPA) using React, Vite, TypeScript, and Tailwind CSS. The app implements a "Calm Tech" aesthetic using custom design tokens and semantic HTML components.

- **Frontend:** React + Vite
- **State Management:** Zustand (lightweight, minimal re-renders)
- **Styling:** Tailwind CSS (utility-first, with custom `tokens.json`)
- **Backend/API:** Serverless architecture powered by Firebase Cloud Functions.

## Google Ecosystem Integration

Aura heavily leverages Google Cloud and ecosystem APIs to achieve its context-aware features:

1. **Google Fit API (`src/services/googleFit.ts`)**
   - Retrieves steps, sleep data, and HRV.
   - Used to calibrate the baseline caloric and nutritional requirements for the user.

2. **Google Maps Platform (Places API) (`src/services/places.ts`)**
   - Detects the user's location via geographic coordinates and resolves it to a restaurant entity.
   - Extracts relevant context such as menu keywords (e.g., "Vegan", "Burger").

3. **Gemini AI Engine (`functions/src/index.ts`)**
   - A Firebase Cloud Function serves as the "Reasoning Engine".
   - Receives the user's biometrics and current restaurant menu keywords.
   - Generates contextual "Smart Swaps" using the `gemini-2.5-pro` model.

4. **Firebase (`src/services/firebase.ts`)**
   - Authentication is handled seamlessly to maintain user identity.
   - Firestore ensures real-time syncing of user preferences.

## Setup Instructions (API Keys)

To fully activate the integrations, you must provide your own API keys. Since this is a Vite app, environment variables must be prefixed with `VITE_`.

1. **Create a `.env.local` file in the root directory:**
   ```env
   # Firebase Config
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id

   # Google Services
   VITE_GOOGLE_FIT_API_KEY=your_google_fit_api_key
   VITE_PLACES_API_KEY=your_google_places_api_key
   ```

2. **Configure Gemini for Firebase Functions:**
   Navigate to the `functions/` directory and set the API key in the Cloud Functions environment or `.env` file within `functions/`:
   ```bash
   cd functions
   # Ensure you have GEMINI_API_KEY exported in your deployment environment
   export GEMINI_API_KEY="your_gemini_api_key"
   ```

*(Note: If these keys are not set, the application will gracefully fall back to the mock data implemented during the Prompt-a-thon).*

## Accessibility & UI Strategy
The "Calm Tech" UI was structured based on low-contrast visual impact but high semantic accessibility (meeting WCAG 2.1 AA standards):
- Colors were strictly tested for contrast.
- `*:focus-visible` states were globally applied in `index.css` for robust keyboard navigation.
- Native interactive elements (`<button>`, `<input>`) are used throughout.

## Testing Strategy
- **Unit Testing:** Vitest & JSdom test pure logic functions (e.g., `biometrics.test.ts`).
- **E2E Testing:** Playwright covers the entire user journey (`journey.spec.ts`), validating that the dashboard loads the Gemini AI recommendations successfully.
