import ProjectsGrid from './ProjectsGrid';

export default function ProjectsPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-4 animate-fade-up font-mono text-xs uppercase tracking-[0.3em] text-blue-500">// Work</p>
          <h1 className="mb-4 animate-fade-up text-5xl font-bold tracking-tight text-white [animation-delay:80ms] md:text-6xl">
            Projects
          </h1>
          <p className="max-w-2xl animate-fade-up text-lg text-gray-400 [animation-delay:160ms]">
            Data, machine learning and AI apps. Every project links to its code on GitHub.
          </p>
        </div>

        <ProjectsGrid />
      </div>
    </div>
  );
}
