import { SITE_URL } from "@/lib/site";
import { getPublicProjects } from "@/lib/content-server";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const now = new Date();
  const projects = await getPublicProjects();
  return [
    { url: SITE_URL, lastModified: now, priority: 1 },
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
