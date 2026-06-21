export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-mono">
      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center bg-black">
        <div className="text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl font-extrabold text-white mb-6 tracking-widest">
            WANDERLUST
          </h1>
          <p className="text-lg text-gray-500 max-w-lg mx-auto uppercase tracking-wide">
            Forge ahead.
          </p>
        </div>
      </main>
    </div>
  );
}
