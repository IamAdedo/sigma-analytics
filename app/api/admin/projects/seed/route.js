import { revalidatePath } from "next/cache";
import { getAdminDb, requireAdmin } from "@/lib/firebase/server";
import { projects as staticProjects } from "@/lib/content";
import { staticProjectToDoc } from "@/lib/content-server";

// One-click import of the bundled sample projects into Firestore (only when empty).
export async function POST() {
  const admin = await requireAdmin();
  if (!admin) return Response.json({ ok: false, code: "unauthorized" }, { status: 401 });
  const db = getAdminDb();
  if (!db) return Response.json({ ok: false, code: "firebase_not_configured" }, { status: 503 });

  const snap = await db.collection("projects").limit(1).get();
  if (!snap.empty) return Response.json({ ok: true, seeded: 0 });

  const batch = db.batch();
  staticProjects.forEach((p, i) => {
    const doc = staticProjectToDoc(p);
    doc.order_index = i + 1;
    batch.set(db.collection("projects").doc(), doc);
  });
  await batch.commit();
  revalidatePath("/", "layout");
  return Response.json({ ok: true, seeded: staticProjects.length });
}
