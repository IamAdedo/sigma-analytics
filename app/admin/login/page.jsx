import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { firebaseClientConfigured } from "@/lib/firebase/client";
import { requireAdmin } from "@/lib/firebase/server";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admin login" };

export default async function AdminLoginPage() {
  if (await requireAdmin()) redirect("/admin");

  return (
    <main className="admin-login-wrap">
      <div className="container admin-login">
        <p className="eyebrow">Sigma Analytics</p>
        <h1>Admin sign in</h1>
        <p className="section-intro">
          Sign in with the admin account created in the Firebase console. This works from any
          machine with a browser — nothing runs locally.
        </p>
        {firebaseClientConfigured ? (
          <LoginForm />
        ) : (
          <div className="form-status error" role="alert">
            Firebase isn’t connected to this deployment yet. Add the{" "}
            <code>NEXT_PUBLIC_FIREBASE_*</code> and <code>FIREBASE_*</code> environment variables
            in Vercel (see <code>.env.example</code>), then redeploy.
          </div>
        )}
      </div>
    </main>
  );
}
