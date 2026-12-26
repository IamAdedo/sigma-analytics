import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { getProjectBySlug, getPublicProjects } from "@/lib/content-server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case study not found" };
  return {
    title: project.title,
    description: project.problem,
    openGraph: {
      title: `${project.title} | Sigma Analytics`,
      description: project.problem,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const list = await getPublicProjects();
  const index = list.findIndex((p) => p.slug === slug);
  const next = list.length > 1 ? list[(index + 1) % list.length] : null;

  return (
    <>
      <section className="case-hero">
        <div className="container">
          <Link className="back-link" href="/#work">← All work</Link>
          <p className="eyebrow" style={{ marginTop: "1.6rem" }}>Case study</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.problem}</p>
          <div className="metric-row">
            {(project.metrics || []).map((m) => (
              <div className="metric-chip" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-body">
          <Reveal>
            {(project.body || []).map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <p className="result-callout">{project.result}</p>
            <ul className="tags">
              {(project.tags || []).map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>

          {next && (
            <nav className="next-project" aria-label="Next case study">
              <span>Next project</span>
              <Link href={`/work/${next.slug}`}>{next.title} →</Link>
            </nav>
          )}

          <div className="case-cta">
            <h2>Have a decision stuck behind messy data?</h2>
            <Link className="btn btn-primary" href="/#contact">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
