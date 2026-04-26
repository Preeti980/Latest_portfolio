"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
      role: "Frontend Developer ",
    company: "Metasys",
    period: "2026 – Present",
    location: "Remote",
    points: [
       "Working on modern frontend development using React.js, Next.js, Tailwind CSS, and Typescript.",
      "Building responsive and user-friendly UI components for real-world applications.",
      "Collaborating with team members to improve design consistency and performance.",
    ],
    tech: ["React", "TypeScript", "Next.js", "Tailwind"],
  },
   {
    role: "Web Development Intern",
    company: "Oasis Infobyte",
    period: "2024 – 2024",
    location: "Remote",
    points: [
      "Completed a 2-month internship focused on web development and UI design.",
      "Built projects using React.js, Node.js, and modern frontend technologies.",
      "Gained hands-on experience in developing responsive and dynamic web applications.",
    ],
    tech: ["React.js", "Node.js", "JavaScript", "Tailwind CSS"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-28 px-6 z-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="font-mono text-accent-cyan text-sm">03.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Experience
          </h2>
          <div className="flex-1 h-px bg-accent-cyan/20 max-w-xs" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/60 via-accent-purple/40 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={exp.role}
                className="reveal relative pl-16 md:pl-20"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-accent-cyan border-2 border-navy-900 timeline-dot" />

                {/* Card */}
                <div className="bg-navy-800/40 border border-white/5 rounded-2xl p-6 hover:border-accent-cyan/20 transition-colors group">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-semibold text-lg group-hover:text-accent-cyan transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-accent-purple font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-accent-cyan">
                        {exp.period}
                      </p>
                      <p className="text-slate-500 text-xs">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.points.map((point, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="text-accent-cyan mt-1 shrink-0">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-accent-cyan/10 text-accent-cyan text-xs rounded font-mono border border-accent-cyan/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
