import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin_session";
const SESSION_TTL_MS = 5 * 24 * 60 * 60 * 1000; // 5 days

function getCredential() {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (json) {
    try {
      return cert(JSON.parse(json));
    } catch {
      // fall through to individual env vars
    }
  }
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (projectId && clientEmail && privateKey) {
    return cert({ projectId, clientEmail, privateKey });
  }
  return null;
}

let cachedApp = null;
export function getAdminApp() {
  if (cachedApp) return cachedApp;
  const existing = getApps()[0];
  if (existing) {
    cachedApp = existing;
    return cachedApp;
  }
  const credential = getCredential();
  if (!credential) return null;
  cachedApp = initializeApp({ credential });
  return cachedApp;
}

export function getAdminDb() {
  const app = getAdminApp();
  return app ? getFirestore(app) : null;
}

// Loaded lazily: firebase-admin/auth pulls in ESM-only deps that can fail
// when imported at module scope under Turbopack on some runtimes.
export async function getAdminAuth() {
  const app = getAdminApp();
  if (!app) return null;
  const { getAuth } = await import("firebase-admin/auth");
  return getAuth(app);
}

export const firebaseServerConfigured = () => getAdminApp() !== null;

// Optional allowlist: comma-separated emails in ADMIN_EMAILS.
// If unset, any user created in Firebase Auth console can administer
// (only people you create accounts for exist there).
export function isAdminEmail(email) {
  const list = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (!list.length) return true;
  return Boolean(email) && list.includes(email.toLowerCase());
}

export async function createAdminSession(idToken) {
  const auth = await getAdminAuth();
  if (!auth) throw new Error("firebase_not_configured");
  const decoded = await auth.verifyIdToken(idToken);
  if (!isAdminEmail(decoded.email)) throw new Error("not_admin");
  return auth.createSessionCookie(idToken, { expiresIn: SESSION_TTL_MS });
}

export async function verifyAdminSessionCookie(value) {
  if (!value) return null;
  const auth = await getAdminAuth();
  if (!auth) return null;
  try {
    const decoded = await auth.verifySessionCookie(value, true);
    return isAdminEmail(decoded.email) ? decoded : null;
  } catch {
    return null;
  }
}

// Server-side helper for route handlers + protected layouts.
export async function requireAdmin() {
  const store = await cookies();
  const value = store.get(ADMIN_COOKIE)?.value;
  return verifyAdminSessionCookie(value);
}

export const ADMIN_SESSION_MAX_AGE = SESSION_TTL_MS / 1000;
