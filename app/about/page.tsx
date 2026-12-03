//Página sobre Leo Botelho
export default function About() {
  const skills = ['SQL & PL/SQL', 'Python', 'Databricks', 'Machine Learning', 'LLMs & RAG'];
  const stats = [
    { label: 'Public Projects', value: '11' },
    { label: 'Languages', value: 'PT · EN' },
    { label: 'Focus', value: 'Data & AI' },
  ];

  const journey = [
    { year: '2026', title: 'Postgraduate in AI – FIAP', text: 'A.I. Scientist program: machine learning, LLMs, RAG and data pipelines (Tech Challenges).' },
    { year: '2025', title: 'Technical Assistant III – DETRAN-SP', text: 'Data and AI: unified databases, Databricks dashboards, ML models and RAG solutions.' },
    { year: '2025', title: 'Systems Analysis and Development – FIAP', text: 'Technologist degree, completed in December 2025.' },
  ];

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h1 className="text-5xl font-bold text-white mb-6">About Me</h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              I'm Leo Botelho, a Data &amp; AI Analyst in São Paulo. At DETRAN-SP I work with
              unified databases, dashboards, machine learning models and RAG solutions that
              support decision-making.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Postgraduate student in Artificial Intelligence at FIAP, with a degree in Systems
              Analysis and Development. I like turning data into clear recommendations for
              people who are not technical. My games and creative work live under the name
              Wanderluzter.
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg aspect-square flex items-center justify-center">
            <span className="text-gray-500 text-lg">Profile Image</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mb-20 py-12 border-y border-gray-700">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <h3 className="text-4xl font-bold text-blue-500 mb-2">{stat.value}</h3>
              <p className="text-gray-400 uppercase text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8">Skills & Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="bg-gray-800 rounded-lg p-6 text-center hover:bg-gray-700 transition-colors"
              >
                <p className="text-white font-semibold">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-8">Journey</h2>
          <div className="space-y-8">
            {journey.map((item) => (
              <div key={item.title} className="flex gap-6">
                <div className="min-w-24 text-right">
                  <p className="text-blue-500 font-semibold text-lg">{item.year}</p>
                </div>
                <div className="flex-1 pb-8 border-l border-gray-700 pl-6">
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
