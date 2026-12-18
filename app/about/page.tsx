//Página sobre Leo Botelho
import CountUp from '../components/CountUp';
import Reveal from '../components/Reveal';
import { projects } from '../projects/data';

export default function About() {
  const skills = ['SQL & PL/SQL', 'Python', 'Databricks', 'Machine Learning', 'LLMs & RAG'];
  const stats = [
    { label: 'Public Projects', value: projects.length },
    { label: 'Languages', value: 'PT · EN' },
    { label: 'Focus', value: 'Data & AI' },
  ];

  const journey = [
    { year: '2026', title: 'Postgraduate in AI – FIAP', text: 'A.I. Scientist program: machine learning, LLMs, RAG and data pipelines (Tech Challenges).' },
    { year: '2025', title: 'Technical Assistant III – DETRAN-SP', text: 'Data and AI: unified databases, Databricks dashboards, ML models and RAG solutions.' },
    { year: '2025', title: 'Systems Analysis and Development – FIAP', text: 'Technologist degree, completed in December 2025.' },
  ];

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="mb-24 grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 animate-fade-up font-mono text-xs uppercase tracking-[0.3em] text-blue-500">// Who I am</p>
            <h1 className="mb-6 animate-fade-up text-5xl font-bold tracking-tight text-white [animation-delay:80ms] md:text-6xl">
              About Me
            </h1>
            <p className="mb-4 animate-fade-up text-lg leading-relaxed text-gray-400 [animation-delay:160ms]">
              I&apos;m Leo Botelho, a Data &amp; AI Analyst in São Paulo. At DETRAN-SP I work with
              unified databases, dashboards, machine learning models and RAG solutions that
              support decision-making.
            </p>
            <p className="animate-fade-up text-lg leading-relaxed text-gray-400 [animation-delay:240ms]">
              Postgraduate student in Artificial Intelligence at FIAP, with a degree in Systems
              Analysis and Development. I like turning data into clear recommendations for
              people who are not technical. My games and creative work live under the name
              Wanderluzter.
            </p>
          </div>

          {/* Profile card */}
          <div className="animate-fade-up [animation-delay:200ms]">
            <div className="relative animate-float">
              <div className="absolute -inset-px rounded-2xl bg-linear-to-br from-blue-500/50 via-white/10 to-transparent" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl bg-neutral-950 font-mono">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  <span className="ml-2 text-[11px] text-gray-500">leo.ts</span>
                </div>
                <div className="relative p-6 sm:p-8">
                  <span
                    className="pointer-events-none absolute -right-4 -top-6 select-none text-[9rem] font-black leading-none text-white/[0.04]"
                    aria-hidden="true"
                  >
                    LB
                  </span>
                  <pre className="relative whitespace-pre-wrap text-sm leading-7 text-gray-400">
                    <span className="text-blue-400">const</span> <span className="text-white">leo</span> = {'{'}
                    {'\n'}  role: <span className="text-emerald-300">&quot;Data &amp; AI Analyst&quot;</span>,
                    {'\n'}  base: <span className="text-emerald-300">&quot;São Paulo, Brazil&quot;</span>,
                    {'\n'}  stack: [<span className="text-emerald-300">&quot;SQL&quot;</span>, <span className="text-emerald-300">&quot;Python&quot;</span>, <span className="text-emerald-300">&quot;Databricks&quot;</span>],
                    {'\n'}  alias: <span className="text-emerald-300">&quot;Wanderluzter&quot;</span>,
                    {'\n'}{'}'}<span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-blue-500" aria-hidden="true" />
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <Reveal className="mb-24 grid grid-cols-3 gap-4 border-y border-white/10 py-12 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <h3 className="mb-2 font-mono text-2xl font-bold text-blue-500 sm:text-4xl">
                {typeof stat.value === 'number' ? <CountUp value={stat.value} /> : stat.value}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-widest text-gray-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Skills */}
        <div className="mb-24">
          <Reveal>
            <h2 className="mb-8 text-3xl font-bold text-white">Skills &amp; Expertise</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {skills.map((skill, idx) => (
              <Reveal key={skill} delay={idx * 80}>
                <div className="group relative h-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40">
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-blue-500 transition-transform duration-500 group-hover:scale-x-100" />
                  <p className="mb-1 font-mono text-[10px] text-gray-600">0{idx + 1}</p>
                  <p className="font-semibold text-white">{skill}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <Reveal>
            <h2 className="mb-10 text-3xl font-bold text-white">Journey</h2>
          </Reveal>
          <ol className="relative ml-3 border-l border-white/10 sm:ml-28">
            {journey.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 120} className="group relative pb-12 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-blue-500 bg-black transition-colors duration-300 group-hover:bg-blue-500" />
                <p className="mb-1 font-mono text-sm font-semibold text-blue-500 sm:absolute sm:-left-28 sm:top-0.5 sm:mb-0 sm:w-20 sm:text-right sm:text-lg">
                  {item.year}
                </p>
                <h3 className="mb-2 font-semibold text-white transition-colors group-hover:text-blue-300">{item.title}</h3>
                <p className="text-gray-400">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
