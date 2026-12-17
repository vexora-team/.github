import { useLayoutEffect } from "react";
import ScrollBackground from "./components/ScrollBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Team from "./components/Team";
import Footer from "./components/Footer";
import "./components/navigation.css";
import "./reveal.css";

function trackCard(event) {
  const card = event.target.closest(".motion-card");
  if (!card || event.pointerType === "touch") return;

  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  const angle = Math.atan2(y * bounds.height, x * bounds.width);

  card.style.setProperty("--edge-angle", `${angle}rad`);
  card.style.setProperty("--tilt-x", `${-y * 6}deg`);
  card.style.setProperty("--tilt-y", `${x * 7}deg`);
}

export default function App() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = [...document.querySelectorAll(".reveal")];
    let frame;

    function update() {
      frame = null;
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;
      const distance = Math.min(200, viewport * 0.25);

      // Measure the original layout so the transforms never feed back into the motion.
      const phases = elements.map((element) => {
        const top = element.offsetTop - scroll;
        const bottom = top + element.offsetHeight;
        const travel = Math.min(distance, element.offsetHeight + 56);
        const entryRange = Math.min(travel, pageHeight - element.offsetTop);
        const exitRange = Math.min(travel, element.offsetTop + element.offsetHeight - 64);
        const entering = 1 - (viewport - top) / entryRange;
        const leaving = 1 - (bottom - 64) / exitRange;
        const edge = Math.max(0, Math.min(1, Math.max(entering, leaving)));
        const eased = edge * edge * (3 - 2 * edge);
        return entering > leaving ? eased : -eased;
      });

      elements.forEach((element, index) => {
        const phase = phases[index];
        element.style.setProperty("--phase", phase);
        element.style.setProperty("--fade", Math.abs(phase));
      });
    }

    function scheduleUpdate() {
      if (frame == null) frame = requestAnimationFrame(update);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = null;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    }

    function syncMotion() {
      stop();
      if (motion.matches) return;
      update();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      stop();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div className="isolate min-h-screen text-zinc-900 antialiased selection:bg-blue-600 selection:text-white">
      <ScrollBackground />
      <Navbar />
      <main onPointerMove={trackCard}>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
