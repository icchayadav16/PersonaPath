// Resilient Firebase config loader
// This file provides a safe fallback when Firebase hosting injects /__/firebase/init.js
// Replace the placeholder values with your real Firebase project settings for local development,
// or leave them blank to run without Firebase (app will warn and use local fallback behavior).

(function(window){
  // If init.js from Firebase Hosting already ran, do nothing.
  if (window.__FIREBASE_INIT_DONE) return;

  // Attempt to use an injected config from hosting
  var cfg = window.__FIREBASE_CONFIG || window.__firebase_config || null;

  if (!cfg) {
    console.warn('Firebase config not found. App will run in limited local mode. To enable Firebase, create firebase-config.js with your project keys or deploy to Firebase Hosting.');
    // Provide a minimal fake config so scripts referencing firebaseConfig won't crash.
    cfg = {
      apiKey: "",
      authDomain: "",
      projectId: "",
      storageBucket: "",
      messagingSenderId: "",
      appId: "",
      measurementId: ""
    };
    // expose a flag so other scripts know this is a fallback
    window.__FIREBASE_CONFIG_FALLBACK = true;
  }

  window.__FIREBASE_CONFIG = cfg;
  window.__FIREBASE_INIT_DONE = true;
})(window);
