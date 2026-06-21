'use client';

import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Project One',
    description: 'A brief description of your first project highlighting key features and achievements.',
    image: '/projects/1.jpg',
    link: '#',
    tags: ['Design', 'Development'],
  },
  {
    id: '2',
    title: 'Project Two',
    description: 'A brief description of your second project showcasing innovative solutions.',
    image: '/projects/2.jpg',
    link: '#',
    tags: ['Development', 'UX'],
  },
  {
    id: '3',
    title: 'Project Three',
    description: 'A brief description of your third project demonstrating technical excellence.',
    image: '/projects/3.jpg',
    link: '#',
    tags: ['Design', 'Strategy'],
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">Projects</h1>
          <p className="text-gray-400 text-lg">
            A collection of work showcasing design, development, and creative problem-solving.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">            
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group"
            >
              <div className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="bg-gray-700 h-48 flex items-center justify-center overflow-hidden group-hover:bg-gray-600 transition-colors">
                  <span className="text-gray-500 group-hover:text-gray-400">
                    {project.title}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <button className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors duration-200 w-full">
                    View Details
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

