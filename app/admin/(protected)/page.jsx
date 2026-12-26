import Link from "next/link";
import { getAllProjectsAdmin } from "@/lib/content-server";
import { DeleteProjectButton, SeedProjectsButton } from "@/components/admin/RowActions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — Case studies" };

export default async function AdminDashboardPage() {
  const projects = await getAllProjectsAdmin();

  if (projects === null) {
    return (
      <>
        <h1>Case studies</h1>
        <div className="form-status error" style={{ marginTop: "1.4rem" }} role="alert">
          Firebase Admin SDK isn’t configured on the server yet. Add{" "}
          <code>FIREBASE_SERVICE_ACCOUNT_JSON</code> (or the three{" "}
          <code>FIREBASE_PROJECT_ID / CLIENT_EMAIL / PRIVATE_KEY</code> variables) plus{" "}
          <code>ADMIN_EMAILS</code> in Vercel, then redeploy. See <code>.env.example</code>.
        </div>
      </>
    );
  }

  const published = projects.filter((p) => p.is_published).length;

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Case studies</h1>
          <p className="form-note">
            {projects.length} total · {published} published · Changes appear on the site immediately.
          </p>
        </div>
        <Link className="btn btn-primary btn-small" href="/admin/projects/new">+ New case study</Link>
      </div>

      {projects.length === 0 ? (
        <div className="admin-empty">
          <p>No case studies in Firebase yet.</p>
          <SeedProjectsButton />
        </div>
      ) : (
        <ul className="admin-list">
          {projects.map((p) => (
            <li key={p.id} className="admin-row">
              <div className="admin-row-info">
                <strong>{p.title}</strong>
                <span className="form-note">
                  /work/{p.slug} · order {p.order_index} ·{" "}
                  {p.is_published ? <span className="badge-live">Published</span> : <span className="badge-draft">Draft</span>}
                </span>
              </div>
              <div className="admin-row-actions">
                <Link className="btn btn-ghost-dark btn-small" href={`/admin/projects/${p.id}`}>Edit</Link>
                <DeleteProjectButton id={p.id} title={p.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
