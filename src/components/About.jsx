export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 sm:py-20 bg-[#FAFAFA] border-y border-zinc-200 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center reveal">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
            Who We Are
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
            Where Forward-Thinking Vision Meets Distinct Digital Aura.
          </h3>
          <p className="text-zinc-600 leading-relaxed mb-4">
            Vexora combines forward-looking technical architecture (Vision)
            with clean, intuitive user experiences (Aura).
          </p>
          <p className="text-zinc-600 leading-relaxed">
            We believe in continuous improvement through hands-on
            building—collaborating across frontend and backend to turn ideas
            into working applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-zinc-200 hover:border-blue-200 transition">
            <div className="text-xl font-extrabold text-blue-600 mb-1">
              Frontend &amp; UI
            </div>
            <div className="text-sm text-zinc-600">
              Responsive, interactive interfaces built for smooth user
              experiences.
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-zinc-900 text-white border border-zinc-900">
            <div className="text-xl font-extrabold text-white mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Backend &amp; Logic
            </div>
            <div className="text-sm text-zinc-300">
              Server-side logic, APIs, and structured application workflows.
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-zinc-200 sm:col-span-2">
            <div className="text-lg font-bold text-zinc-900 mb-1">
              Build-First Mindset
            </div>
            <div className="text-sm text-zinc-600">
              Growing our skills step by step through real repositories,
              prototypes, and full applications.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
