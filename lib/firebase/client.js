import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

// Browser-side Firebase app — used only for admin login (Auth).
// Data access happens server-side via the Admin SDK (lib/firebase/server.js),
// so Firestore rules can deny all direct client access.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseClientConfigured = Boolean(config.apiKey && config.projectId && config.appId);

let auth = null;
export function getClientAuth() {
  if (!firebaseClientConfigured) return null;
  if (!auth) {
    const app = getApps()[0] || initializeApp(config);
    auth = getAuth(app);
  }
  return auth;
}
