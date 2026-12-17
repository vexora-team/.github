export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 sm:py-20 bg-blue-50/35 border-y border-blue-100/70 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div className="reveal">
          <h2 className="floating-label text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
            How We Learn
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
            From questions to working code
          </h3>
          <p className="text-zinc-600 leading-relaxed">
            We start with a project idea, use AI to work through questions, and
            test what we learn as we build together.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="reveal motion-card p-6 rounded-2xl bg-white border border-zinc-200 transition">
            <div className="text-xl font-extrabold text-blue-600 mb-1">
              Study with AI
            </div>
            <div className="text-sm text-zinc-600">
              Ask for explanations, compare approaches, and work through bugs.
            </div>
          </div>
          <div className="reveal motion-card p-6 rounded-2xl bg-zinc-900 text-white border border-zinc-900">
            <div className="text-xl font-extrabold text-white mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Build Together
            </div>
            <div className="text-sm text-zinc-300">
              Turn ideas into working features and test how the pieces fit together.
            </div>
          </div>
          <div className="reveal motion-card p-6 rounded-2xl bg-white border border-zinc-200 sm:col-span-2">
            <div className="text-lg font-bold text-zinc-900 mb-1">
              Share What We Learn
            </div>
            <div className="text-sm text-zinc-600">
              Review what worked, explain what we changed, and carry those lessons into the next project.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
