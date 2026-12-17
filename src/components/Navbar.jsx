import { FiMail } from "react-icons/fi";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navItems } from "../data/navigation";
import VexoraLogoMark from "./VexoraLogoMark";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const tabsRef = useRef(null);

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const link = tabs.querySelector(".highlighted");
    if (!link) return;

    function positionIndicator() {
      tabs.style.setProperty("--tab-x", link.offsetLeft + "px");
      tabs.style.setProperty("--tab-width", link.offsetWidth + "px");
    }

    positionIndicator();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(tabs);
    observer.observe(link);
    return () => observer.disconnect();
  }, [activeSection]);

  useEffect(() => {
    const trackedTargets = document.querySelectorAll("section[id], footer[id]");

    // The initial fragment can arrive before React mounts the sections.
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    if (initialTarget && window.scrollY === 0) {
      initialTarget.scrollIntoView({ behavior: "instant" });
    }

    function updateActiveNav() {
      let currentId = "";
      const scrollPosition = window.scrollY + 160;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        currentId = window.location.hash === "#team" ? "team" : "contact";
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
    window.addEventListener("resize", updateActiveNav);
    window.addEventListener("hashchange", updateActiveNav);
    window.addEventListener("load", updateActiveNav);
    updateActiveNav();

    return () => {
      window.removeEventListener("scroll", updateActiveNav);
      window.removeEventListener("resize", updateActiveNav);
      window.removeEventListener("hashchange", updateActiveNav);
      window.removeEventListener("load", updateActiveNav);
    };
  }, []);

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

        <div
          ref={tabsRef}
          className="nav-tabs relative hidden md:flex items-center gap-2 text-sm font-medium text-zinc-600"
        >
          <span aria-hidden="true" className="nav-indicator" />
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`nav-link relative ${
                activeSection === item.id ? "highlighted" : ""
              }`}
            >
              <span>
                <span aria-hidden="true" className="invisible block h-0 font-semibold">
                  {item.label}
                </span>
                {item.label}
              </span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-600/10"
          >
            <FiMail aria-hidden="true" size={16} /> Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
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
        <div className="nav-menu md:hidden bg-white border-b border-zinc-200 px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={activeSection === item.id ? "location" : undefined}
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
              className="flex items-center justify-center gap-2 w-full text-center px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
            >
              <FiMail aria-hidden="true" size={16} /> Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
