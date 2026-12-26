"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getClientAuth } from "@/lib/firebase/client";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");
    try {
      const auth = getClientAuth();
      if (!auth) throw new Error("Firebase client is not configured on this deployment.");
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(
          json.code === "firebase_not_configured"
            ? "Server is not connected to Firebase yet — set the FIREBASE_* environment variables in Vercel."
            : "This account is not an admin for Sigma Analytics."
        );
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.code === "auth/invalid-credential" ? "Email or password is incorrect." : err.message);
      setBusy(false);
    }
  }

  return (
    <form className="contact-form admin-card-form" onSubmit={handleSubmit}>
      <label>
        Email <input name="email" type="email" required autoComplete="username" />
      </label>
      <label>
        Password <input name="password" type="password" required autoComplete="current-password" />
      </label>
      {error && (
        <p className="form-status error" role="alert">{error}</p>
      )}
      <button className="btn btn-primary" type="submit" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
