import { FaFacebook, FaGithub, FaTelegram, FaYoutube } from "react-icons/fa6";
import { FiArrowUp, FiCopy, FiExternalLink, FiMail } from "react-icons/fi";
import { useState } from "react";
import { contactEmail, socialLinks } from "../data/contact";
import { navItems } from "../data/navigation";
import VexoraLogoMark from "./VexoraLogoMark";

const currentYear = new Date().getFullYear();
const socialIcons = { GitHub: FaGithub, YouTube: FaYoutube, Facebook: FaFacebook, Telegram: FaTelegram };

export default function Footer() {
  const [copyMessage, setCopyMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyMessage("Email address copied.");
    } catch {
      setCopyMessage("Select the email address above to copy it manually.");
    }
    setTimeout(() => setCopyMessage(""), 3500);
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-16 bg-zinc-950/95 text-white px-4 sm:px-6 border-t border-zinc-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.3fr] gap-x-5 gap-y-9 py-12 sm:py-16">
          <div className="reveal col-span-2 sm:col-span-1">
            <a href="#home" className="group inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
              <span className="rounded-lg bg-white p-1"><VexoraLogoMark /></span>
              Vexora
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-300">
              We learn software development together by building web apps.
              We use AI to explore ideas, work through bugs, and understand the code we write.
            </p>
          </div>

          <nav aria-label="Footer" className="reveal flex flex-col items-start">
            <h2 className="mb-3 font-semibold">Explore</h2>
            {navItems.map(({ href, label }) => (
              <a key={href} href={href} className="py-2 text-sm text-zinc-300 hover:text-blue-300 transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <div className="reveal flex flex-col items-start">
            <h2 className="mb-3 font-semibold">Community</h2>
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name] ?? FiExternalLink;
              return (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-2 text-sm text-zinc-300 hover:text-blue-300 transition-colors"
                >
                  <Icon aria-hidden="true" size={17} />
                  {name}
                </a>
              );
            })}
          </div>

          <div className="reveal col-span-2 sm:col-span-1 sm:row-start-1 sm:col-start-2 lg:col-start-4">
            <h2 className="font-semibold">Have a Website in Mind?</h2>
            <p className="mt-3 mb-4 max-w-xs text-sm leading-6 text-zinc-300">
              Need a website for your business, portfolio, or personal project?
              We build responsive websites while growing our skills through
              real-world projects. Let’s build yours together.
            </p>
            <a
              href={`mailto:${contactEmail}?subject=Website%20project%20inquiry`}
              className="motion-button inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-sm font-semibold transition"
            >
              <FiMail aria-hidden="true" size={16} />
              Start a Project
            </a>
            <div className="mt-3 flex items-center gap-2">
              <a href={`mailto:${contactEmail}`} className="text-sm text-zinc-300 hover:text-blue-300 transition-colors">
                {contactEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="motion-button inline-flex items-center justify-center size-11 shrink-0 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 transition"
              >
                <FiCopy aria-hidden="true" size={17} />
              </button>
            </div>
            <p role="status" className="text-xs text-blue-300 min-h-4 mt-2">
              {copyMessage}
            </p>
          </div>
        </div>

        <div className="reveal flex flex-wrap items-center justify-between gap-3 py-6 border-t border-zinc-800 text-sm text-zinc-400">
          <span>&copy; {currentYear} Vexora. All rights reserved.</span>
          <a href="#home" className="inline-flex items-center gap-2 py-2 text-zinc-200 hover:text-blue-300 transition-colors">
            Back to top
            <FiArrowUp aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
