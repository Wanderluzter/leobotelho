export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-mono">
      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center bg-black">
        <div className="text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl font-extrabold text-white mb-6 tracking-widest">
            LEO BOTELHO
          </h1>
          <p className="text-lg text-gray-500 max-w-lg mx-auto uppercase tracking-wide mb-10">
            Data &amp; AI Analyst · SQL · Python · Databricks · ML · RAG
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/projects" className="bg-white text-black font-semibold py-3 px-8 uppercase text-sm tracking-wide hover:bg-gray-300 transition-colors">
              Projects
            </a>
            <a href="/about" className="border border-gray-600 text-white font-semibold py-3 px-8 uppercase text-sm tracking-wide hover:border-white transition-colors">
              About
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
