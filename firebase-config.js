// Firebase settings for the PiliCheck survey.
// Paste your values from: Firebase console → Project settings (gear icon) → General → Your apps → SDK setup and configuration → Config.
// These values are NOT secret. Your data is protected by firestore.rules, which only lets OWNER_EMAIL read responses.

export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
};

// The only Google account that can open results.html and see responses.
// If you change this, change it in firestore.rules too.
export const OWNER_EMAIL = "basty15frayna@gmail.com";
