// firebase-config.js
// Initialize Firebase using CDN ESM modules so no Node/npm is required for the browser.
// Include this file in your HTML pages with: <script type="module" src="./firebase-config.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZaocFOx3eeyzjwDpV5SgMvIuf4VBwh9c",
  authDomain: "jobhub-aec20.firebaseapp.com",
  projectId: "jobhub-aec20",
  storageBucket: "jobhub-aec20.firebasestorage.app",
  messagingSenderId: "811510720043",
  appId: "1:811510720043:web:d3b24d5359daec3d8fac6e",
  measurementId: "G-9TLZ59K588"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics;
try {
  analytics = getAnalytics(app);
} catch (e) {
  // Analytics can fail on some environments (e.g. file:// or without measurementId)
  console.warn('Firebase analytics not initialized:', e.message || e);
}

// Export initialized instances for use in other modules
export { app, analytics };

// Also attach to window for non-module scripts if you prefer
if (typeof window !== 'undefined') {
  window.firebaseApp = app;
  window.firebaseAnalytics = analytics;
}
