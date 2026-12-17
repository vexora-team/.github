import { technologies } from "../data/technologies";

export default function TechStack() {
  return (
    <section id="tech" className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-12">
          <h2 className="floating-label text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
            Our Toolkit
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900">
            What We Practice
          </h3>
          <p className="text-zinc-700 text-sm mt-2">
            Languages and tools we practice through our projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {technologies.map((group) => (
            <div key={group.id} className="reveal motion-card p-6 bg-[#FAFAFA] rounded-2xl border border-zinc-200">
              <h4 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.highlight
                        ? group.id === "frontend"
                          ? "px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm"
                          : "px-3.5 py-1.5 rounded-lg bg-zinc-900 text-white text-sm font-medium"
                        : "px-3.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-800 text-sm font-medium hover:border-zinc-300 transition"
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
