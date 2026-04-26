"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (const sec of [...sections].reverse()) {
        const el = document.getElementById(sec);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sec);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-900/90 backdrop-blur-md border-b border-accent-cyan/10 py-3"
          : "py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2">
          <span className="font-mono text-accent-cyan text-lg font-medium tracking-wider">
            &lt;
            <span className="text-white group-hover:text-accent-cyan transition-colors">
              Priti Chauhan
            </span>
            /&gt;
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link font-mono text-sm transition-colors duration-300 ${
                  active === link.href.slice(1)
                    ? "text-accent-cyan"
                    : "text-slate-400 hover:text-accent-cyan"
                }`}
              >
                <span className="text-accent-cyan mr-1">0{i + 1}.</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume button */}
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan font-mono text-sm rounded hover:bg-accent-cyan/10 transition-all duration-300"
        >
          Resume
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-navy-800/95 backdrop-blur-md border-t border-accent-cyan/10 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-slate-300 hover:text-accent-cyan transition-colors"
            >
              <span className="text-accent-cyan mr-2">0{i + 1}.</span>
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 inline-flex w-fit items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan font-mono text-sm rounded hover:bg-accent-cyan/10 transition-all"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
