import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — New case study" };

export default function NewProjectPage() {
  return (
    <>
      <h1>New case study</h1>
      <ProjectForm />
    </>
  );
}
