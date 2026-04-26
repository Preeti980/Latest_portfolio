"use client";
import { useEffect, useRef, useState } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "pritichauhan1939117@gmail.com",
    href: "mailto:pritichauhan1939117@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/priti",
    href: "https://www.linkedin.com/in/preeti-chauhan-352101256/",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/priti",
    href: "https://github.com/Preeti980/",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

type FormState = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your actual form submission logic (e.g. EmailJS, Formspree)
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-28 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="font-mono text-accent-cyan text-sm">05.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Get In Touch</h2>
          <div className="flex-1 h-px bg-accent-cyan/20 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: copy + contact info */}
          <div>
            <p
              className="reveal text-slate-300 text-lg leading-relaxed mb-8"
              style={{ transitionDelay: "0.1s" }}
            >
              I&apos;m currently open to new opportunities. Whether you have a
              project idea, a question, or just want to say hi — my inbox is
              always open!
            </p>

            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li
                  key={item.label}
                  className="reveal"
                  style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-navy-800/60 border border-accent-cyan/15 flex items-center justify-center text-accent-cyan group-hover:bg-accent-cyan/10 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-mono">{item.label}</p>
                      <p className="text-slate-300 text-sm group-hover:text-accent-cyan transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <form
            onSubmit={handleSubmit}
            className="reveal space-y-4"
            style={{ transitionDelay: "0.15s" }}
          >
            <div>
              <label className="block text-slate-400 text-xs font-mono mb-2 uppercase tracking-wider">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-navy-800/60 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/20 transition-all font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-mono mb-2 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full bg-navy-800/60 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/20 transition-all font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-mono mb-2 uppercase tracking-wider">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Your message here..."
                className="w-full bg-navy-800/60 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/20 transition-all font-mono text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="w-full py-4 bg-accent-cyan text-navy-900 font-semibold rounded-xl hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/20 font-mono"
            >
              {status === "idle" && "Send Message →"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "✓ Message Sent!"}
              {status === "error" && "Something went wrong. Retry?"}
            </button>

            {status === "sent" && (
              <p className="text-center text-accent-cyan text-sm font-mono animate-fade-in">
                Thanks! I&apos;ll get back to you soon 🙌
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
