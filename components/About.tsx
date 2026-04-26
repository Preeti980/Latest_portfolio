"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const stats = [
  { value: "< 1", label: "Years Experience" },
  { value: "20+", label: "Projects Completed" },
  { value: "05+", label: "Happy Clients" },
  { value: "10+", label: "Technologies" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-28 px-6 z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="font-mono text-accent-cyan text-sm">01.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            About Me
          </h2>
          <div className="flex-1 h-px bg-accent-cyan/20 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div>
            <p
              className="reveal text-slate-300 text-lg leading-relaxed mb-5"
              style={{ transitionDelay: "0.1s" }}
            >
              Hello! I&apos;m a passionate full-stack developer based in{" "}
              <span className="text-accent-cyan">India</span>, with a love for
              building intuitive and performant web applications.
            </p>
            <p
              className="reveal text-slate-400 leading-relaxed mb-5"
              style={{ transitionDelay: "0.2s" }}
            >
              I enjoy working across the entire stack — from designing
              pixel-perfect UIs to architecting scalable backend systems. My
              approach is to write code that not only works but is a pleasure to
              maintain and evolve.
            </p>
            <p
              className="reveal text-slate-400 leading-relaxed mb-8"
              style={{ transitionDelay: "0.3s" }}
            >
              When I&apos;m not coding, you&apos;ll find me exploring open
              source, contributing to developer communities, or sipping chai
              while reading tech blogs.
            </p>

            {/* Quick facts */}
            <ul
              className="reveal grid grid-cols-2 gap-2"
              style={{ transitionDelay: "0.4s" }}
            >
              {[
                ["Name", "Priti Chauhan"],
                ["Email", "pritichauhan1939117@gmail.com"],
                ["Location", "India"],
                ["Availability", "Open to Work"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-start gap-2 text-sm">
                  <span className="text-accent-cyan mt-0.5">▸</span>
                  <span>
                    <span className="text-slate-500">{k}: </span>
                    <span className="text-slate-300">{v}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Avatar + stats */}
          <div
            className="reveal flex flex-col items-center gap-8"
            style={{ transitionDelay: "0.2s" }}
          >
            {/* Avatar placeholder */}
            <div className="relative group">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 border border-accent-cyan/30 flex items-center justify-center overflow-hidden glow-cyan">
                {/* Replace with actual <Image> component when you add your photo */}
                <Image
                  src="/photo.jpeg"
                  alt="Preeti Photo"
                  fill
                  className="object-cover rounded-2xl  border border-accent-cyan/30 overflow-hidden "
                />
              </div>
              {/* Corner decoration */}
              <div className="absolute -top-3 -right-3 w-full h-full rounded-2xl border border-accent-cyan/20 -z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="reveal bg-navy-800/60 border border-accent-cyan/10 rounded-xl p-4 text-center hover:border-accent-cyan/30 transition-colors"
                  style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="text-2xl font-bold text-accent-cyan">
                    {s.value}
                  </div>
                  <div className="text-slate-500 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
