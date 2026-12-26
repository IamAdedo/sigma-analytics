import { revalidatePath } from "next/cache";
import { getAdminDb, requireAdmin } from "@/lib/firebase/server";
import { validateProject, slugTaken } from "@/lib/content-server";

async function guard() {
  const admin = await requireAdmin();
  if (!admin) return { error: Response.json({ ok: false, code: "unauthorized" }, { status: 401 }) };
  const db = getAdminDb();
  if (!db) return { error: Response.json({ ok: false, code: "firebase_not_configured" }, { status: 503 }) };
  return { db };
}

export async function PUT(request, { params }) {
  const { db, error } = await guard();
  if (error) return error;
  const { id } = await params;
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  const { data, error: validationError } = validateProject(input);
  if (validationError) {
    return Response.json({ ok: false, code: "validation", message: validationError }, { status: 422 });
  }
  if (await slugTaken(data.slug, id)) {
    return Response.json({ ok: false, code: "slug_taken", message: "That slug is already used by another project." }, { status: 409 });
  }
  const ref = db.collection("projects").doc(id);
  if (!(await ref.get()).exists) {
    return Response.json({ ok: false, code: "not_found" }, { status: 404 });
  }
  await ref.update({ ...data, updated_at: Date.now() });
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}

export async function DELETE(_request, { params }) {
  const { db, error } = await guard();
  if (error) return error;
  const { id } = await params;
  await db.collection("projects").doc(id).delete();
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
