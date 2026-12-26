"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { getClientAuth } from "@/lib/firebase/client";

export function DeleteProjectButton({ id, title }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function remove() {
    if (!confirm(`Delete “${title}”? This removes it from the site.`)) return;
    setBusy(true);
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    } else {
      setBusy(false);
      alert("Delete failed — please try again.");
    }
  }
  return (
    <button type="button" className="btn btn-ghost-dark btn-small" onClick={remove} disabled={busy}>
      {busy ? "Deleting…" : "Delete"}
    </button>
  );
}

export function SeedProjectsButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function seed() {
    setBusy(true);
    const res = await fetch("/api/admin/projects/seed", { method: "POST" });
    if (res.ok) router.refresh();
    else setBusy(false);
  }
  return (
    <button type="button" className="btn btn-primary btn-small" onClick={seed} disabled={busy}>
      {busy ? "Importing…" : "Import sample projects"}
    </button>
  );
}

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => {});
    const auth = getClientAuth();
    if (auth) await signOut(auth).catch(() => {});
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <button type="button" className="btn btn-ghost-dark btn-small" onClick={logout}>
      Log out
    </button>
  );
}
