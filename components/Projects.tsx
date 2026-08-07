"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "AI Feedback Analyzer",
    description:
      "An AI-powered customer feedback analytics platform that performs sentiment analysis, feedback categorization, urgency prediction, topic extraction, and AI-generated summaries using Groq AI. Includes an interactive analytics dashboard with charts, search, and filtering.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Groq AI",
      "Tailwind CSS",
      "Recharts"
    ],
    github: "https://github.com/Preeti980/ai-feedback-analyzer",
    live: "https://ai-feedback-analyzer-58qw.vercel.app/",
    tag: "AI Full Stack",
  },
  {
    title: "AI Task Processing Platform",
    description:
      "A production-ready AI task processing platform with JWT authentication, asynchronous task execution using Redis and Python workers, containerized microservices, Kubernetes deployment, and GitOps automation with Argo CD and GitHub Actions.",
    tech: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Python",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes",
      "Argo CD",
      "GitHub Actions"
    ],
    github: "https://github.com/Preeti980/AI-Task-Platform",
    live: "https://github.com/Preeti980/AI-Task-Platform",
    tag: "AI Full Stack",
  },

  

  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce platform with authentication, product management, shopping cart, payment integration, and an admin dashboard built using the MERN stack.",
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    github: "https://github.com/Preeti980/",
    live: "https://ecommerce-project-app-l9af.onrender.com/",
    tag: "Full Stack",
  },

  {
    title: "Business Seller Dashboard",
    description:
      "A responsive seller dashboard built with Next.js and Tailwind CSS featuring analytics charts, product management, performance tracking, and a clean admin interface.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Chart.js"
    ],
    github: "https://github.com/Preeti980/Admin_Seller_Dashboard",
    live: "https://adminsellerdb.netlify.app/",
    tag: "Frontend",
  },

  {
    title: "Business Website",
    description:
      "A modern, responsive business website built with React and Tailwind CSS to showcase company services, portfolio, and business information with a clean and professional user experience.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    github: "https://github.com/Preeti980/Business_website_UI",
    live: "https://businessuife.netlify.app/",
    tag: "Frontend",
  },
];

const tags = ["All", "Full Stack", "Frontend", "Backend", "Tool"];

const FolderIcon = () => (
  <svg className="w-5 h-5 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

const GithubIcon = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ExternalIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 }
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.tag === filter);

  return (
    <section id="projects" ref={sectionRef} className="relative py-28 px-6 z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal flex items-center gap-4 mb-8">
          <span className="font-mono text-accent-cyan text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Projects</h2>
          <div className="flex-1 h-px bg-accent-cyan/20 max-w-xs" />
        </div>

        {/* Filter tabs */}
        <div className="reveal flex flex-wrap gap-2 mb-12" style={{ transitionDelay: "0.1s" }}>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs transition-all duration-300 border ${
                filter === tag
                  ? "bg-accent-cyan text-navy-900 border-accent-cyan font-semibold"
                  : "border-accent-cyan/20 text-slate-400 hover:border-accent-cyan/50 hover:text-accent-cyan"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={p.title}
              className="reveal project-card bg-navy-800/40 border border-white/5 rounded-2xl p-6 flex flex-col hover:border-accent-cyan/25"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Card header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
                  <FolderIcon />
                </div>
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-accent-cyan transition-colors"
                    aria-label="GitHub"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-accent-cyan transition-colors"
                    aria-label="Live site"
                  >
                    <ExternalIcon />
                  </a>
                </div>
              </div>

              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-accent-cyan transition-colors">
                {p.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs font-mono text-accent-cyan/60">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* View more link */}
        <div className="reveal text-center mt-12" style={{ transitionDelay: "0.3s" }}>
          <a
            href="https://github.com/Preeti980/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-accent-cyan text-accent-cyan font-mono text-sm rounded-lg hover:bg-accent-cyan/10 transition-all duration-300 hover:scale-105"
          >
            View More on GitHub
            <ExternalIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
