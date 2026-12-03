import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '../data';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-block mb-12 text-blue-400 hover:text-blue-300 transition-colors"
        >
          ← Back to Projects
        </Link>

        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex gap-2 mb-4 flex-wrap">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-600/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{project.title}</h1>
          <p className="text-gray-400 text-lg">{project.summary}</p>
        </div>

        {/* Project Details */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">{project.description}</p>

            <h2 className="text-2xl font-bold mb-4">Highlights</h2>
            <ul className="space-y-3 text-gray-300">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-blue-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Project Details</h3>
            <div className="bg-gray-800 rounded-lg p-6 space-y-6">
              <div>
                <p className="text-gray-500 text-sm mb-2">Category</p>
                <p className="text-white font-semibold">{project.category}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Status</p>
                <p className="text-white font-semibold">{project.status}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Year</p>
                <p className="text-white font-semibold">{project.year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-wrap">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded transition-colors"
          >
            View code on GitHub →
          </a>
          <Link
            href="/projects"
            className="inline-block bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded transition-colors border border-gray-700"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
