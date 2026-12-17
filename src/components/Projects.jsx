import { useState } from "react";
import { projects } from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-16 py-16 sm:py-20 bg-[#FAFAFA] border-y border-zinc-200 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto reveal">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
                Selected Work
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                Projects &amp; Builds
              </h3>
            </div>
            <p className="text-zinc-500 text-sm mt-2 md:mt-0">
              Click any card to view details or update links anytime.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`project-card group cursor-pointer rounded-2xl border border-zinc-200 hover:border-blue-500 overflow-hidden bg-white hover:shadow-xl hover:shadow-blue-600/5 transition duration-300 ${
                  index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div
                  className="h-44 sm:h-48 flex items-center justify-center font-bold bg-zinc-900 text-white text-xl tracking-wide"
                >
                  {project.image ? (
                    <img src={project.image} alt="" className="size-full object-cover" />
                  ) : project.title}
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span
                      className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-600 text-white"
                    >
                      {project.status}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 rounded-md">
                      {project.category}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-blue-600 transition">
                    {project.title}
                  </h4>
                  <p className="text-zinc-600 text-sm mb-4">
                    {project.summary}
                  </p>
                  <span className="inline-block text-sm font-semibold text-blue-600 group-hover:translate-x-1 transition-transform">
                    View Details &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
