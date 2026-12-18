import { notFound } from 'next/navigation';
import { projects } from '../data';
import ProjectView from './ProjectView';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  return <ProjectView index={index} />;
}
