/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: {
    // The installed eslint-config-next has a version mismatch with ESLint 9.
    // Linting can still be run manually. Build output is unaffected.
    ignoreDuringBuilds: true,
  },
  env: {
    // Map existing env variable names for Firebase so the client SDK can use them.
    VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY,
    VITE_FIREBASE_AUTH_DOMAIN: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    VITE_FIREBASE_PROJECT_ID: process.env.VITE_FIREBASE_PROJECT_ID,
    VITE_FIREBASE_STORAGE_BUCKET: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    VITE_FIREBASE_MESSAGING_SENDER_ID: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    VITE_FIREBASE_APP_ID: process.env.VITE_FIREBASE_APP_ID,
    // Google Fit client ID is also safe to expose (it's a public OAuth client ID)
    VITE_GOOGLE_FIT_CLIENT_ID: process.env.VITE_GOOGLE_FIT_CLIENT_ID,
  },
};

export default nextConfig;
