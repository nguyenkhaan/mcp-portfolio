import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/constants/projects";
import ProjectDetail from "@/features/portfolio/components/ProjectDetail";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/project/${project.id}` },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    notFound();
  }
  return <ProjectDetail project={project} />;
}
