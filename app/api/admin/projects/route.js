import { revalidatePath } from "next/cache";
import { getAdminDb, requireAdmin } from "@/lib/firebase/server";
import { validateProject, slugTaken, getAllProjectsAdmin } from "@/lib/content-server";

async function guard() {
  const admin = await requireAdmin();
  if (!admin) return { error: Response.json({ ok: false, code: "unauthorized" }, { status: 401 }) };
  const db = getAdminDb();
  if (!db) return { error: Response.json({ ok: false, code: "firebase_not_configured" }, { status: 503 }) };
  return { db };
}

export async function GET() {
  const { error } = await guard();
  if (error) return error;
  const projects = await getAllProjectsAdmin();
  return Response.json({ ok: true, projects });
}

export async function POST(request) {
  const { db, error } = await guard();
  if (error) return error;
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
  if (await slugTaken(data.slug, null)) {
    return Response.json({ ok: false, code: "slug_taken", message: "That slug is already used by another project." }, { status: 409 });
  }
  const now = Date.now();
  const ref = await db.collection("projects").add({ ...data, created_at: now, updated_at: now });
  revalidatePath("/", "layout");
  return Response.json({ ok: true, id: ref.id }, { status: 201 });
}
