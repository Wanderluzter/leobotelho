'use client';

import Link from 'next/link';
import BinaryRain from './components/BinaryRain';
import Reveal from './components/Reveal';
import RotatingWords from './components/RotatingWords';
import ScrambleText from './components/ScrambleText';
import SpotlightCard from './components/SpotlightCard';
import { localize, projects } from './projects/data';
import { useLang } from './i18n/LanguageProvider';

const stack = ['SQL', 'Python', 'Databricks', 'ML', 'RAG'];
const marquee = ['SQL & PL/SQL', 'Python', 'Databricks', 'Machine Learning', 'LLMs & RAG', 'pandas', 'scikit-learn', 'BigQuery', 'React', 'Next.js'];
const featured = ['customer-voice-rag', 'neos', 'eschool']
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

export default function Home() {
  const { t, lang } = useLang();
  return (
    <div className="font-mono text-white">
      {/* Hero Section */}
      <section className="relative -mt-16 flex min-h-svh items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <BinaryRain />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black to-transparent" aria-hidden="true" />

        <div className="relative text-center">
          <p className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-gray-400 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-blue-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
            </span>
            {t.home.badge}
          </p>

          <h1 className="mb-6 animate-fade-up text-5xl font-extrabold tracking-widest text-white [animation-delay:100ms] sm:text-6xl md:text-8xl">
            <ScrambleText text="LEO BOTELHO" />
          </h1>

          <p className="mx-auto mb-3 max-w-lg animate-fade-up text-base uppercase tracking-wide text-gray-500 [animation-delay:250ms] sm:text-lg">
            {t.home.role}
          </p>

          <p className="mb-10 h-7 animate-fade-up text-sm text-gray-500 [animation-delay:350ms] sm:text-base">
            <span className="text-blue-500">$</span> {t.home.workingWith} <RotatingWords words={stack} />
          </p>

          <div className="flex animate-fade-up flex-wrap justify-center gap-4 [animation-delay:450ms]">
            <Link
              href="/projects"
              className="group relative overflow-hidden bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-transform active:scale-95"
            >
              <span className="absolute inset-0 -translate-x-full bg-blue-500 transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative flex items-center gap-2 transition-colors duration-300 group-hover:text-white">
                {t.home.projects}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
            <Link
              href="/about"
              className="border border-gray-600 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:border-white hover:bg-white/5 active:scale-95"
            >
              {t.home.about}
            </Link>
          </div>
        </div>

        <a
          href="#featured"
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 animate-float flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-600 transition-colors hover:text-white"
        >
          {t.home.scroll}
          <span className="h-8 w-px bg-linear-to-b from-gray-600 to-transparent" />
        </a>
      </section>

      {/* Skills marquee */}
      <section className="marquee-mask overflow-hidden border-y border-white/10 py-5" aria-label={t.home.skills}>
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap text-sm uppercase tracking-[0.25em] text-gray-500">
              {item}
              <span className="text-blue-500" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section id="featured" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-blue-500">{t.home.selectedWork}</p>
            <h2 className="text-3xl font-bold tracking-wide sm:text-4xl">{t.home.featured}</h2>
          </div>
          <Link href="/projects" className="link-underline text-sm uppercase tracking-widest text-gray-400 hover:text-white">
            {t.home.allProjects(projects.length)}
          </Link>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((project, i) => {
            const text = localize(project, lang);
            return (
            <Reveal key={project.slug} delay={i * 120}>
              <SpotlightCard className="h-full">
                <Link href={`/projects/${project.slug}`} className="flex h-full flex-col p-6">
                  <span className="mb-6 text-xs text-gray-600">0{i + 1} · {t.categories[project.category]}</span>
                  <h3 className="mb-3 font-sans text-xl font-semibold text-white transition-colors group-hover:text-blue-400">
                    {text.title}
                  </h3>
                  <p className="mb-6 flex-1 font-sans text-sm leading-relaxed text-gray-400">{text.summary}</p>
                  <span className="text-xs uppercase tracking-widest text-gray-500 transition-colors group-hover:text-white">
                    {t.home.viewProject} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </SpotlightCard>
            </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
