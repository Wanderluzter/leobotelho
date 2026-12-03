import Link from 'next/link';
import { categories, projects } from './data';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">Projects</h1>
          <p className="text-gray-400 text-lg">
            Data, machine learning and AI apps. Every project links to its code on GitHub.
          </p>
        </div>

        {categories.map((category) => (
          <section key={category} className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6">{category}</h2>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects
                .filter((project) => project.category === category)
                .map((project) => (
                  <div
                    key={project.slug}
                    className="group bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <Link href={`/projects/${project.slug}`} className="p-6 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        {project.status !== 'Completed' && (
                          <span className="text-[10px] uppercase tracking-wide text-gray-400 border border-gray-600 rounded px-1.5 py-0.5 shrink-0">
                            {project.status}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-4">{project.summary}</p>

                      {/* Tags */}
                      <div className="flex gap-2 flex-wrap">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>

                    {/* Buttons */}
                    <div className="flex gap-2 px-6 pb-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors duration-200"
                      >
                        Details
                      </Link>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold py-2 px-4 rounded transition-colors duration-200"
                      >
                        GitHub →
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
