"use client";
import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend Development",
    color: "#64ffda",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 93 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "HTML5 / CSS3", level: 98 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Redux", level: 82 },
      { name: "Bootstrap", level: 90 },
    ],
  },
  {
    title: "Backend & AI",
    color: "#c084fc",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "REST API Development", level: 90 },
      { name: "AI / LLM Integration", level: 86 },
      { name: "Meta Graph API", level: 82 },
      { name: "Strapi CMS", level: 75 },
    ],
  },
  {
    title: "Data Science",
    color: "#38bdf8",
    skills: [
      { name: "NumPy", level: 82 },
      { name: "Pandas", level: 84 },
      { name: "Matplotlib", level: 80 },
      { name: "Seaborn", level: 80 },
      { name: "Data Visualization", level: 82 },
    ],
  },
  {
    title: "Database & DevOps",
    color: "#f472b6",
    skills: [
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 84 },
      { name: "Git / GitHub", level: 93 },
      { name: "Docker", level: 65 },
      { name: "AWS", level: 72 },
      { name: "Vercel", level: 90 },
    ],
  },
];

const techStack = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Redux",

  "Node.js",
  "Express.js",
  "Python",
  "REST APIs",

  "MongoDB",
  "PostgreSQL",

  "NumPy",
  "Pandas",
  "Matplotlib",
  "Seaborn",
  "Data Visualization",

  "Git",
  "GitHub",
  "Docker",
  "AWS",
  "Vercel",
  "Figma",

  "OpenAI API",
  "Claude AI",
  "LLMs",
  "Prompt Engineering",
  "Meta Graph API",
  "Strapi CMS"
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
            Technologies I have worked with and am proficient in:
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
