import { FaGithub } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";
import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div className="modal-panel max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white border border-zinc-200 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-50 text-blue-700 border border-blue-200 mb-2">
              {project.status}
            </span>
            <h3 className="text-2xl font-bold text-zinc-900">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Modal"
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {[project.category, ...project.technologies].map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-100 text-zinc-800"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-zinc-600 text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {project.learningFocus && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-zinc-900">Learning Focus</h4>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              {project.learningFocus}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-zinc-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 transition"
          >
            Close
          </button>
          {Object.entries(project.links).map(([type, url]) =>
            url ? (
              <a
                key={type}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
              >
                {type === "github" ? (
                  <><FaGithub aria-hidden="true" size={16} /> Open Repository</>
                ) : (
                  <><FiExternalLink aria-hidden="true" size={16} /> Live Demo</>
                )}
              </a>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}
