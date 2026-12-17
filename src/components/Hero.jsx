export default function Hero() {
  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-4xl mx-auto text-center reveal">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          Vision + Aura in Every Line of Code
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 leading-tight mb-6">
          Building Modern Web Solutions with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Vision &amp; Precision.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          We are <strong className="text-zinc-900 font-bold">Vexora</strong> — a
          collaborative team of builders crafting clean frontend interfaces and
          reliable backend systems by learning through real projects.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/15"
          >
            Explore Our Work
          </a>
          <a
            href="#team"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-zinc-900 font-semibold border border-zinc-200 hover:border-blue-600 hover:text-blue-600 transition"
          >
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  );
}
