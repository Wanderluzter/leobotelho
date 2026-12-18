'use client';

import { useState } from 'react';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import { categories, projects, type ProjectCategory } from './data';

type Filter = 'All' | ProjectCategory;

const statusStyle: Record<string, string> = {
  'In progress': 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  Prototype: 'text-blue-300 border-blue-400/30 bg-blue-400/10',
};

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>('All');
  const filters: Filter[] = ['All', ...categories];
  const visible = filter === 'All' ? categories : [filter];

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-14 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
        {filters.map((f) => {
          const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 ${
                active
                  ? 'border-white bg-white text-black'
                  : 'border-white/15 text-gray-400 hover:border-white/40 hover:text-white'
              }`}
            >
              {f}
              <span
                className={`rounded-full px-1.5 text-[10px] transition-colors ${
                  active ? 'bg-black/10 text-black' : 'bg-white/10 text-gray-400 group-hover:text-white'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {visible.map((category) => (
        <section key={`${filter}-${category}`} className="mb-20">
          <Reveal className="mb-6 flex items-center gap-4">
            <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-white">{category}</h2>
            <span className="h-px flex-1 bg-linear-to-r from-white/20 to-transparent" />
          </Reveal>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((project) => project.category === category)
              .map((project, i) => (
                <Reveal key={project.slug} delay={(i % 3) * 90}>
                  <SpotlightCard className="flex h-full flex-col overflow-hidden">
                    <Link href={`/projects/${project.slug}`} className="flex-1 p-6">
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-blue-400">
                          {project.title}
                        </h3>
                        {project.status !== 'Completed' && (
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                              statusStyle[project.status] ?? 'text-gray-400 border-gray-600'
                            }`}
                          >
                            {project.status}
                          </span>
                        )}
                      </div>
                      <p className="mb-5 text-sm leading-relaxed text-gray-400">{project.summary}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>

                    {/* Buttons */}
                    <div className="flex gap-2 border-t border-white/5 px-6 py-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/btn flex flex-1 items-center justify-center gap-1 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-500 active:scale-95"
                      >
                        Details
                        <span className="transition-transform group-hover/btn:translate-x-0.5">→</span>
                      </Link>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex flex-1 items-center justify-center gap-1 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10 active:scale-95"
                      >
                        GitHub
                        <span className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">↗</span>
                      </a>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
