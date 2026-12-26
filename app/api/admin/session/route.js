import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSession,
  getAdminAuth,
} from "@/lib/firebase/server";

// POST { idToken } -> verify with Firebase Admin SDK, set httpOnly session cookie.
// DELETE -> clear the session cookie (logout).
export async function POST(request) {
  if (!(await getAdminAuth())) {
    return Response.json({ ok: false, code: "firebase_not_configured" }, { status: 503 });
  }
  let idToken;
  try {
    ({ idToken } = await request.json());
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  if (!idToken) {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  try {
    const sessionCookie = await createAdminSession(idToken);
    const store = await cookies();
    store.set(ADMIN_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_SESSION_MAX_AGE,
    });
    return Response.json({ ok: true });
  } catch (err) {
    const code = err.message === "not_admin" ? 403 : 401;
    return Response.json({ ok: false, code: err.message || "invalid_token" }, { status: code });
  }
}

export async function DELETE() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  return Response.json({ ok: true });
}
