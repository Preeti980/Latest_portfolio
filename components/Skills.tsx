"use client";
import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    color: "#64ffda",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML / CSS", level: 98 },
    ],
  },
  {
    title: "Backend",
    color: "#c084fc",
    skills: [
      { name: "Node.js / Express", level: 88 },
      { name: "Python ", level: 70 },
      { name: "REST APIs", level: 80 },
      { name: "Strapi", level: 70 },
    ],
  },
  {
    title: "Tools & Cloud",
    color: "#f472b6",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 50 },
      { name: "AWS / Vercel", level: 70 },
      { name: "PostgreSQL / MongoDB", level: 80 },
    ],
  },
];

const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Python",
  "Tailwind", "Docker", "AWS", "PostgreSQL", "MongoDB",
   "Git", "Figma", "Strapi","OpenAI", "ClaudeAI","etc"
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            setAnimate(true);
          }
        }),
      { threshold: 0.2 }
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-28 px-6 z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="font-mono text-accent-cyan text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Skills & Technologies
          </h2>
          <div className="flex-1 h-px bg-accent-cyan/20 max-w-xs" />
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.title}
              className="reveal bg-navy-800/40 border border-white/5 rounded-2xl p-6 hover:border-accent-cyan/20 transition-colors"
              style={{ transitionDelay: `${ci * 0.15}s` }}
            >
              <h3
                className="font-semibold text-lg mb-5"
                style={{ color: cat.color }}
              >
                {cat.title}
              </h3>
              <ul className="space-y-4">
                {cat.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-300">{skill.name}</span>
                      <span
                        className="font-mono"
                        style={{ color: cat.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-navy-900 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1500 ease-out"
                        style={{
                          width: animate ? `${skill.level}%` : "0%",
                          background: `linear-gradient(90deg, ${cat.color}90, ${cat.color})`,
                          transitionDelay: `${ci * 0.2 + 0.3}s`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <div className="reveal" style={{ transitionDelay: "0.4s" }}>
          <p className="text-slate-500 text-sm font-mono text-center mb-6">
            // technologies I work with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className="px-4 py-2 bg-navy-800/60 border border-accent-cyan/15 text-slate-300 text-sm rounded-full font-mono hover:border-accent-cyan/50 hover:text-accent-cyan transition-all duration-300 cursor-default"
                style={{
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
