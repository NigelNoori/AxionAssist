import { notFound } from "next/navigation";
import { ProjectEditor } from "@/components/dashboard/ProjectEditor";
import { Badge, PageHeader } from "@/components/dashboard/ui";
import { PROJECTS, PROJECT_FILES } from "@/lib/demo-data";

export const metadata = { title: "Project" };

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();
  return (
    <>
      <PageHeader title={project.name} description={`${project.framework} · ${project.repo}`} actions={<Badge>{project.status}</Badge>} />
      <ProjectEditor files={PROJECT_FILES} name={project.name} />
    </>
  );
}
