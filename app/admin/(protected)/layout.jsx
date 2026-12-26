import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/firebase/server";
import { LogoutButton } from "@/components/admin/RowActions";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }) {
  const admin = await requireAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand" href="/admin">
          <span className="brand-mark" aria-hidden="true">Σ</span>
          <span className="brand-name">SIGMA <span>ADMIN</span></span>
        </Link>
        <nav aria-label="Admin">
          <Link href="/admin">Case studies</Link>
          <Link href="/admin/projects/new">New case study</Link>
          <Link href="/" target="_blank" rel="noreferrer">View site ↗</Link>
        </nav>
        <div className="admin-sidebar-foot">
          <p className="form-note">{admin.email}</p>
          <LogoutButton />
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
