import { useEffect, useState } from "react";
import VexoraLogoMark from "./VexoraLogoMark";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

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

  const navItems = [
    { href: "#about", id: "about", label: "About" },
    { href: "#tech", id: "tech", label: "Tech Stack" },
    { href: "#projects", id: "projects", label: "Projects" },
    { href: "#team", id: "team", label: "Team" },
  ];

  return (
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
  );
}
