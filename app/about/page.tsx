//Página sobre Wanderlust
export default function About() {
  const skills = ['Design', 'Development', 'Photography', 'Writing', 'Strategy'];
  const stats = [
    { label: 'Countries Visited', value: '42' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Years Experience', value: '5' },
  ];

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h1 className="text-5xl font-bold text-white mb-6">About Me</h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Welcome to Wanderlust, a creative exploration of design, code, and adventure.
              I'm passionate about crafting beautiful digital experiences and documenting
              journeys that inspire.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              With a background in design and development, I blend aesthetics with
              functionality to create meaningful digital products.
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
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex gap-6">
                <div className="min-w-24 text-right">
                  <p className="text-blue-500 font-semibold text-lg">202{item}</p>
                </div>
                <div className="flex-1 pb-8 border-l border-gray-700 pl-6">
                  <h3 className="text-white font-semibold mb-2">Milestone Title</h3>
                  <p className="text-gray-400">
                    Description of achievement or milestone from this year.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
