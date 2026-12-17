import { FiFolder, FiUsers } from "react-icons/fi";
import { useEffect, useState } from "react";

const phrase = "by building projects.";

function TypedLine() {
  const [text, setText] = useState(phrase);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;

    function start() {
      clearTimeout(timer);
      setText(phrase);
      if (motion.matches) return;

      let length = phrase.length;
      let deleting = true;
      function tick() {
        length += deleting ? -1 : 1;
        setText(phrase.slice(0, length));
        if (length === 0 || length === phrase.length) {
          deleting = !deleting;
          timer = setTimeout(tick, length ? 4800 : 300);
        } else {
          timer = setTimeout(tick, deleting ? 42 : 85);
        }
      }
      timer = setTimeout(tick, 2800);
    }

    start();
    motion.addEventListener("change", start);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <span className="grid">
      <span className="col-start-1 row-start-1 opacity-0">{phrase}</span>
      <span aria-hidden="true" className="typed-line col-start-1 row-start-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
        {text}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="reveal text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 leading-tight mb-6">
          We learn with AI{" "}
          <TypedLine />
        </h1>

        <p className="reveal text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          We’re Vexora, a team studying software development together. We use
          AI to explore how code works and put what we learn into practice.
        </p>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="motion-button inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/15"
          >
            <FiFolder aria-hidden="true" size={18} />
            Explore Our Projects
          </a>
          <a
            href="#team"
            className="motion-button inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-zinc-900 font-semibold border border-zinc-200 hover:border-blue-600 hover:text-blue-600 transition"
          >
            <FiUsers aria-hidden="true" size={18} />
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  );
}
