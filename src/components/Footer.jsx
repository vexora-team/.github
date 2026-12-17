import { useState } from "react";
import VexoraLogoMark from "./VexoraLogoMark";

export default function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEmail = "hello@vexora.dev";

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
    } catch {
      // Fallback
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }

  return (
    <footer
      id="contact"
      className="bg-zinc-950/95 text-white py-14 sm:py-16 px-4 sm:px-6 border-t border-zinc-800"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="reveal text-2xl sm:text-3xl font-bold mb-4">
          Have a Project in Mind?
        </h2>
        <p className="reveal text-zinc-400 mb-8 max-w-lg mx-auto text-sm sm:text-base">
          Want to collaborate, check out our code, or discuss a web project
          with Vexora? Reach out anytime.
        </p>
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`mailto:${contactEmail}`}
            className="motion-button w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-md shadow-blue-600/10"
          >
            {contactEmail}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="motion-button w-full sm:w-auto px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-sm font-medium border border-zinc-700 transition"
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

        <div className="reveal mt-12 sm:mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-sm text-zinc-500">
          <div className="font-bold text-white mb-2 sm:mb-0 flex items-center gap-2">
            <VexoraLogoMark />
            <span>Vexora</span>
          </div>
          <div>&copy; 2026 Vexora. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
