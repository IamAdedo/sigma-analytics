import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProjectByIdAdmin } from "@/lib/content-server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — Edit case study" };

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = await getProjectByIdAdmin(id);
  if (!project) notFound();

  return (
    <>
      <h1>Edit case study</h1>
      <p className="form-note" style={{ marginBottom: "1.4rem" }}>
        Live at /work/{project.slug}
      </p>
      <ProjectForm initial={project} />
    </>
  );
}
