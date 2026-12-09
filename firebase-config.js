// Firebase settings for the PiliCheck survey.
// Paste your values from: Firebase console → Project settings (gear icon) → General → Your apps → SDK setup and configuration → Config.
// These values are NOT secret. Your data is protected by firestore.rules, which only lets OWNER_EMAIL read responses.

export const firebaseConfig = {
  apiKey: "AIzaSyCnh3LhSpnZIGyH_1bGH0Ls5IBfBVoGBVQ",
  authDomain: "pilicheck.firebaseapp.com",
  projectId: "pilicheck",
  storageBucket: "pilicheck.firebasestorage.app",
  messagingSenderId: "529499383136",
  appId: "1:529499383136:web:8332360175cbfd3494aa05",
  measurementId: "G-Q8ZM1KMESK",
};

// The owner: always has access to results.html and can add other admins there.
// If you change this, change it in firestore.rules too (two places).
export const OWNER_EMAIL = "basty15frayna@gmail.com";
