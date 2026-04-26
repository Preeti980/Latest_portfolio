export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-10 px-6 border-t border-white/5 z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-mono text-slate-600 text-sm">
          &lt; Designed &amp; Built by{" "}
          <span className="text-accent-cyan">Priti Chauhan</span> /&gt;
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Preeti980/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-slate-600 text-xs hover:text-accent-cyan transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/preeti-chauhan-352101256/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-slate-600 text-xs hover:text-accent-cyan transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="pritichauhan1939117@gmail.com"
            className="font-mono text-slate-600 text-xs hover:text-accent-cyan transition-colors"
          >
            Email
          </a>
        </div>
        <p className="font-mono text-slate-700 text-xs">
          © {year} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
