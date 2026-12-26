import { projects as staticProjects } from "./content";
import { getAdminDb } from "./firebase/server";

// Reads case studies from Firestore when configured; falls back to the
// bundled sample content in lib/content.js so the site always works.

const CHART_CLASS = { teal: "", amber: " amber", violet: " violet" };
const CLASS_CHART = { "": "teal", " amber": "amber", " violet": "violet" };
const DEFAULT_BARS = [38, 55, 47, 70, 82, 100];

export function normalizeProject(data, id) {
  const chart = data.chart || CLASS_CHART[data.chartClass ?? ""] || "teal";
  return {
    id: id || data.id || data.slug,
    slug: data.slug || "",
    title: data.title || "Untitled project",
    problem: data.problem || "",
    summary: data.summary || "",
    result: data.result || "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    metrics: Array.isArray(data.metrics) ? data.metrics : [],
    body: Array.isArray(data.body) ? data.body : [],
    bars: Array.isArray(data.bars) && data.bars.length ? data.bars : DEFAULT_BARS,
    chart,
    chartClass: CHART_CLASS[chart] || "",
    is_published: data.is_published !== false,
    order_index: Number(data.order_index ?? 0),
    created_at: data.created_at ?? 0,
    updated_at: data.updated_at ?? 0,
  };
}

async function fetchAllFromDb() {
  const db = getAdminDb();
  if (!db) return null;
  const snap = await db.collection("projects").get();
  if (snap.empty) return [];
  const docs = snap.docs.map((d) => normalizeProject(d.data(), d.id));
  docs.sort((a, b) => a.order_index - b.order_index || a.created_at - b.created_at);
  return docs;
}

export async function getPublicProjects() {
  try {
    const docs = await fetchAllFromDb();
    if (docs && docs.length > 0) {
      return docs.filter((p) => p.is_published);
    }
  } catch (err) {
    console.error("Firestore read failed, using bundled content:", err.message);
  }
  return staticProjects.map((p) => normalizeProject(p, p.slug));
}

export async function getAllProjectsAdmin() {
  const docs = await fetchAllFromDb();
  return docs; // null when Firebase is not configured
}

export async function getProjectByIdAdmin(id) {
  const db = getAdminDb();
  if (!db) return null;
  const doc = await db.collection("projects").doc(id).get();
  if (!doc.exists) return null;
  return normalizeProject(doc.data(), doc.id);
}

export async function getProjectBySlug(slug) {
  const list = await getPublicProjects();
  return list.find((p) => p.slug === slug) || null;
}

// ---- validation for admin writes (shared by API routes) ----
export function validateProject(input) {
  const str = (v, max) => String(v ?? "").trim().slice(0, max);
  const slug = str(input?.slug, 80).toLowerCase();
  const title = str(input?.title, 140);
  if (!title) return { error: "Title is required." };
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Slug must be lowercase letters, numbers and hyphens only." };
  }
  const bars = String(input?.bars ?? "")
    .split(",")
    .map((n) => Math.max(0, Math.min(100, Number(n.trim()) || 0)))
    .filter((_, i, arr) => arr.length === 1 || true)
    .slice(0, 12);
  const bodyRaw = Array.isArray(input?.body)
    ? input.body
    : String(input?.body ?? "").split(/\n\s*\n/);
  const data = {
    slug,
    title,
    problem: str(input?.problem, 600),
    summary: str(input?.summary, 1200),
    result: str(input?.result, 600),
    tags: String(input?.tags ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 8),
    metrics: (Array.isArray(input?.metrics) ? input.metrics : [])
      .map((m) => ({ value: str(m?.value, 40), label: str(m?.label, 120) }))
      .filter((m) => m.value && m.label)
      .slice(0, 6),
    body: bodyRaw.map((p) => String(p).trim()).filter(Boolean).slice(0, 30),
    bars: bars.length ? bars : DEFAULT_BARS,
    chart: ["teal", "amber", "violet"].includes(input?.chart) ? input.chart : "teal",
    is_published: Boolean(input?.is_published),
    order_index: Number.isFinite(Number(input?.order_index)) ? Math.round(Number(input.order_index)) : 0,
  };
  return { data };
}

export async function slugTaken(slug, excludeId) {
  const db = getAdminDb();
  if (!db) return false;
  const snap = await db.collection("projects").where("slug", "==", slug).limit(1).get();
  if (snap.empty) return false;
  return excludeId ? snap.docs[0].id !== excludeId : true;
}

export function staticProjectToDoc(p) {
  return {
    slug: p.slug,
    title: p.title,
    problem: p.problem,
    summary: p.summary,
    result: p.result,
    tags: p.tags,
    metrics: p.metrics,
    body: p.body,
    bars: p.bars,
    chart: CLASS_CHART[p.chartClass ?? ""] || "teal",
    is_published: true,
    order_index: 0,
    created_at: Date.now(),
    updated_at: Date.now(),
  };
}
