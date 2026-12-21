'use client';

import ProjectsGrid from './ProjectsGrid';
import Showcase from './Showcase';
import { useLang } from '../i18n/LanguageProvider';

export default function ProjectsPage() {
  const { t } = useLang();
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-4 animate-fade-up font-mono text-xs uppercase tracking-[0.3em] text-blue-500">{t.projects.eyebrow}</p>
          <h1 className="mb-4 animate-fade-up text-5xl font-bold tracking-tight text-white [animation-delay:80ms] md:text-6xl">
            {t.projects.title}
          </h1>
          <p className="max-w-2xl animate-fade-up text-lg text-gray-400 [animation-delay:160ms]">
            {t.projects.intro}
          </p>
        </div>

        <Showcase />

        <ProjectsGrid />
      </div>
    </div>
  );
}
