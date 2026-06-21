'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
  role: string;
  year: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Project One',
    description: 'A comprehensive project that demonstrates creative problem-solving and technical expertise. This project involved designing and developing a modern web application from concept to launch, incorporating user research, iterative design, and performance optimization.',
    image: '/project1.jpg',
    link: 'https://example.com/project1',
    tags: ['Design', 'Development', 'UI/UX'],
    role: 'Lead Designer & Developer',
    year: '2024',
  },
  {
    id: '2',
    title: 'Project Two',
    description: 'A strategic initiative that transformed how users interact with digital content. Through careful planning, user testing, and agile development practices, we created a platform that increased engagement by 150% and improved user satisfaction.',
    image: '/project2.jpg',
    link: 'https://example.com/project2',
    tags: ['Strategy', 'Development', 'Analytics'],
    role: 'Product Lead',
    year: '2023',
  },
  {
    id: '3',
    title: 'Project Three',
    description: 'An innovative solution that leveraged cutting-edge technology to solve real-world challenges. This project showcases our commitment to pushing boundaries and creating meaningful digital experiences that make a difference.',
    image: '/project3.jpg',
    link: 'https://example.com/project3',
    tags: ['Innovation', 'Design', 'Impact'],
    role: 'Creative Director',
    year: '2023',
  },
];

export default function ProjectDetail() {
  const params = useParams();
  const projectId = params.slug as string;
  
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link
            href="/projects"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition-colors duration-200"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-block mb-12 text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2"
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
          <div className="flex gap-8 text-gray-400 text-sm">
            <div>
              <p className="text-gray-500 mb-1">Role</p>
              <p className="font-semibold text-white">{project.role}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">Year</p>
              <p className="font-semibold text-white">{project.year}</p>
            </div>
          </div>
        </div>

        {/* Project Image */}
        <div className="mb-16 rounded-lg overflow-hidden bg-gray-700 h-96 flex items-center justify-center">
          <span className="text-gray-400 text-xl">{project.title}</span>
        </div>

        {/* Project Details */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            <h2 className="text-2xl font-bold mb-4">Key Highlights</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex gap-3">
                <span className="text-blue-400">✓</span>
                <span>Innovative design approach that simplified user workflows</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400">✓</span>
                <span>Performance optimization resulted in 40% faster load times</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400">✓</span>
                <span>Comprehensive testing ensuring 99.9% uptime</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Project Details</h3>
            <div className="bg-gray-800 rounded-lg p-6 space-y-6">
              <div>
                <p className="text-gray-500 text-sm mb-2">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Status</p>
                <p className="text-white font-semibold">Completed</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Team Size</p>
                <p className="text-white font-semibold">3-5 members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-wrap">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded transition-colors"
          >
            View Live Project →
          </a>
          <Link
            href="/projects"
            className="inline-block bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded transition-colors border border-gray-700"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
