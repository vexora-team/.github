import React, { useEffect, useState } from "react";

const PROJECTS = [
  {
    id: "quizclash",
    title: "QuizClash",
    status: "Completed",
    badgeClass: "bg-blue-600 text-white",
    bannerClass: "bg-zinc-900 text-white text-xl tracking-wide",
    tags: ["Completed", "Web / App"],
    summary:
      "Interactive quiz project built collaboratively as part of our hands-on development journey.",
    details:
      "Interactive quiz project built collaboratively as part of our hands-on development journey. Designed with a clean structure and focused user experience.",
    link: "#",
  },
  {
    id: "project-two",
    title: "Project Two",
    status: "In Progress",
    badgeClass: "bg-blue-50 text-blue-700 border border-blue-200",
    bannerClass: "bg-zinc-50 text-zinc-800 border-b border-zinc-100",
    tags: ["TypeScript", "Node.js"],
    summary:
      "Replace this card with your next completed web or full-stack application.",
    details:
      "Upcoming full-stack web build focusing on clean API design, type safety, and structured interfaces.",
    link: "#",
  },
  {
    id: "project-three",
    title: "Project Three",
    status: "Experimental",
    badgeClass: "bg-zinc-100 text-zinc-800 border border-zinc-300",
    bannerClass: "bg-blue-900 text-white",
    tags: ["Full-Stack", "Python / Web"],
    summary:
      "Showcase experimental builds, tools, or prototypes created by the team.",
    details:
      "Experimental build and prototype created to explore new tools, backend workflows, and practical solutions.",
    link: "#",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Arkar Moe Myint",
    initials: "AM",
    avatarClass: "bg-blue-600 text-white",
    role: "Developer",
    bio: "Building web applications across frontend and backend.",
    github: "https://github.com/arkarmoem58-source",
  },
  {
    name: "Ant Htoo Aung",
    initials: "AH",
    avatarClass: "bg-zinc-900 text-white",
    role: "Developer",
    bio: "Collaborating on full-stack features and project builds.",
    github: "https://github.com/anthtooaung",
  },
  {
    name: "Ravendasher",
    initials: "RD",
    avatarClass: "bg-blue-900 text-white",
    role: "Developer",
    bio: "Working across codebases, web apps, and problem solving.",
    github: "https://github.com/Ravendasher",
  },
];

const FRONTEND_TECH = [
  { name: "TypeScript", highlight: true },
  { name: "JavaScript", highlight: false },
  { name: "HTML5 & CSS3", highlight: false },
  { name: "Tailwind CSS", highlight: true },
];

const BACKEND_TECH = [
  { name: "Node.js", highlight: true },
  { name: "Python", highlight: true },
  { name: "APIs & Databases", highlight: false },
  { name: "Git & GitHub", highlight: false },
];

function VexoraLogoMark() {
  return (
    <svg
      className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Dark left arm */}
      <path
        d="M7 9H13.8L18.5 20.5L16.2 25.5L7 9Z"
        fill="#111827"
      />
      {/* Electric Blue dynamic right arm */}
      <path
        d="M23.8 20.5L33 9H26.2L20 22.4L18.3 26.2L16 32H19.5L23.8 20.5Z"
        fill="#2563EB"
      />
      {/* Overlapping Aura Ribbon */}
      <path
        d="M17.2 22.5L20.5 15.5L24.2 22.5L20 31L17.2 22.5Z"
        fill="#3B82F6"
        fillOpacity="0.85"
      />
    </svg>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEmail = "hello@vexora.dev";

  useEffect(() => {
    const trackedTargets = document.querySelectorAll("section[id], footer[id]");

    function updateActiveNav() {
      let currentId = "";
      const scrollPosition = window.scrollY + 160;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        currentId = "contact";
      } else {
        trackedTargets.forEach((target) => {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentId = target.getAttribute("id") || "";
          }
        });
      }
      setActiveSection(currentId);
    }

    window.addEventListener("scroll", updateActiveNav);
    window.addEventListener("load", updateActiveNav);
    updateActiveNav();

    return () => {
      window.removeEventListener("scroll", updateActiveNav);
      window.removeEventListener("load", updateActiveNav);
    };
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    }
    if (selectedProject) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
    } catch {
      // Fallback
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }

  const navItems = [
    { href: "#about", id: "about", label: "About" },
    { href: "#tech", id: "tech", label: "Tech Stack" },
    { href: "#projects", id: "projects", label: "Projects" },
    { href: "#team", id: "team", label: "Team" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-blue-600 selection:text-white">
      <style>{`
        .nav-link {
          padding: 0.45rem 0.95rem;
          border-radius: 0.65rem;
          border: 1px solid transparent;
          transition: all 0.25s ease;
        }
        .nav-link.active {
          color: #2563EB;
          background-color: rgba(37, 99, 235, 0.08);
          border-color: rgba(37, 99, 235, 0.3);
          font-weight: 600;
        }
        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease-out, transform 0.7s ease-out;
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* 1. Navigation Bar */}
      <nav className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2.5 group"
          >
            <VexoraLogoMark />
            <span className="text-zinc-900 font-extrabold tracking-tight">
              Vexora
            </span>
          </a>

          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-600">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link hover:text-blue-600 ${
                  activeSection === item.id ? "active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-block px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-600/10"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-zinc-800 hover:bg-zinc-100 transition"
            >
              {!mobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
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
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-200 px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`nav-link block text-sm font-medium text-zinc-700 ${
                  activeSection === item.id ? "active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* 2. Hero Section */}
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

      {/* 3. About & Vision Section */}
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

      {/* 4. Tech Stack Section */}
      <section id="tech" className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
              Our Toolkit
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900">
              Technologies We Work With
            </h3>
            <p className="text-zinc-500 text-sm mt-2">
              Core languages and tools across our frontend and backend work.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="p-6 bg-[#FAFAFA] rounded-2xl border border-zinc-200">
              <h4 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Frontend &amp; Web
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {FRONTEND_TECH.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.highlight
                        ? "px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm"
                        : "px-3.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-800 text-sm font-medium hover:border-zinc-300 transition"
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFA] rounded-2xl border border-zinc-200">
              <h4 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Backend, Languages &amp; Tools
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {BACKEND_TECH.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.highlight
                        ? "px-3.5 py-1.5 rounded-lg bg-zinc-900 text-white text-sm font-medium"
                        : "px-3.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-800 text-sm font-medium hover:border-zinc-300 transition"
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Projects Showcase */}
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
            {PROJECTS.map((project, index) => (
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
                  className={`h-44 sm:h-48 flex items-center justify-center font-bold ${project.bannerClass}`}
                >
                  {project.title}
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold rounded-md ${project.badgeClass}`}
                    >
                      {project.tags[0]}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 rounded-md">
                      {project.tags[1]}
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

      {/* 6. Team Section */}
      <section id="team" className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center reveal">
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
            Builders &amp; Contributors
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
            Meet the Team
          </h3>
          <p className="text-zinc-600 max-w-xl mx-auto mb-12">
            Collaborating across frontend and backend to build, learn, and ship
            real software.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, index) => (
              <div
                key={member.name}
                className={`p-6 bg-[#FAFAFA] rounded-2xl border border-zinc-200 hover:border-blue-500 shadow-sm hover:shadow-md transition duration-300 ${
                  index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div
                  className={`w-20 h-20 mx-auto rounded-full ${member.avatarClass} flex items-center justify-center text-xl font-bold mb-4 shadow-md`}
                >
                  {member.initials}
                </div>
                <h4 className="text-lg font-bold text-zinc-900">
                  {member.name}
                </h4>
                <p className="text-sm text-blue-600 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-zinc-500 mb-4">{member.bio}</p>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-semibold text-zinc-900 hover:text-blue-600 transition"
                >
                  GitHub Profile &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact & Footer */}
      <footer
        id="contact"
        className="bg-zinc-950 text-white py-14 sm:py-16 px-4 sm:px-6 border-t border-zinc-800"
      >
        <div className="max-w-4xl mx-auto text-center reveal">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto text-sm sm:text-base">
            Want to collaborate, check out our code, or discuss a web project
            with Vexora? Reach out anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`mailto:${contactEmail}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-md shadow-blue-600/10"
            >
              {contactEmail}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-sm font-medium border border-zinc-700 transition"
            >
              Copy Email
            </button>
          </div>
          <p
            className={`text-xs text-blue-400 h-4 mt-3 transition-opacity ${
              copiedEmail ? "opacity-100" : "opacity-0"
            }`}
          >
            Copied &ldquo;{contactEmail}&rdquo; to clipboard!
          </p>

          <div className="mt-12 sm:mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-sm text-zinc-500">
            <div className="font-bold text-white mb-2 sm:mb-0 flex items-center gap-2">
              <VexoraLogoMark />
              <span>Vexora</span>
            </div>
            <div>&copy; 2026 Vexora. All rights reserved.</div>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-zinc-200 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-50 text-blue-700 border border-blue-200 mb-2">
                  {selectedProject.status}
                </span>
                <h3 className="text-2xl font-bold text-zinc-900">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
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
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-100 text-zinc-800"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-zinc-600 text-sm leading-relaxed mb-6">
              {selectedProject.details}
            </p>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 transition"
              >
                Close
              </button>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
              >
                Open Repository &rarr;
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}