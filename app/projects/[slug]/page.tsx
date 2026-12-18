import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '../../components/Reveal';
import { projects } from '../data';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const details = [
    { label: 'Category', value: project.category },
    { label: 'Status', value: project.status },
    { label: 'Year', value: project.year },
  ];

  return (
    <div className="px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/projects"
          className="group mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400 transition-colors hover:text-blue-300"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
          Back to Projects
        </Link>

        {/* Hero Section */}
        <div className="mb-14">
          <div className="mb-5 flex animate-fade-up flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-blue-500/30 bg-blue-600/10 px-3 py-1 font-mono text-xs font-semibold text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mb-5 animate-fade-up text-5xl font-bold tracking-tight [animation-delay:80ms] md:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-2xl animate-fade-up text-lg text-gray-400 [animation-delay:160ms]">{project.summary}</p>
        </div>

        {/* Project Details */}
        <div className="mb-16 grid gap-12 md:grid-cols-3">
          <div className="md:col-span-2">
            <Reveal>
              <h2 className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-gray-500">Overview</h2>
              <p className="mb-12 text-lg leading-relaxed text-gray-300">{project.description}</p>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-gray-500">Highlights</h2>
              <ul className="space-y-3 text-gray-300">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-blue-500/30 hover:bg-blue-500/5"
                  >
                    <span className="text-blue-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <h3 className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-gray-500">Project Details</h3>
            <div className="divide-y divide-white/5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur md:sticky md:top-24">
              {details.map((d) => (
                <div key={d.label} className="p-5">
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-gray-500">{d.label}</p>
                  <p className="font-semibold text-white">{d.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Action Buttons */}
        <Reveal className="mb-20 flex flex-wrap gap-4">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md bg-blue-600 px-8 py-3 font-semibold text-white shadow-[0_10px_40px_-10px_rgba(59,130,246,0.6)] transition-all hover:bg-blue-500 active:scale-95"
          >
            View code on GitHub
            <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-8 py-3 font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10 active:scale-95"
          >
            Back to Projects
          </Link>
        </Reveal>

        {/* Previous / next project */}
        <nav className="grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2" aria-label="More projects">
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-xl border border-white/10 p-5 transition-all hover:-translate-y-0.5 hover:border-white/30"
          >
            <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-gray-500">
              <span className="inline-block transition-transform group-hover:-translate-x-1">←</span> Previous
            </p>
            <p className="font-semibold text-white transition-colors group-hover:text-blue-400">{prev.title}</p>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-xl border border-white/10 p-5 text-right transition-all hover:-translate-y-0.5 hover:border-white/30"
          >
            <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-gray-500">
              Next <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
            <p className="font-semibold text-white transition-colors group-hover:text-blue-400">{next.title}</p>
          </Link>
        </nav>
      </div>
    </div>
  );
}
