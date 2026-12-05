import React from "react";

const Footer = () => {
  return (
    <footer className="relative z-10 mt-24 border-t border-line bg-nav backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row lg:px-10">
        <div className="flex items-center gap-3">
          <div className="spotlight-card flex h-8 w-8 items-center justify-center rounded-lg">
            <span className="text-xs font-bold text-on-brand">MA</span>
          </div>
          <span className="text-sm text-ink-muted">
            © 2026 Muhammad Aslan Ashraf. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-ink-muted">
          <a href="#about" className="transition-colors hover:text-ink">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-ink">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-ink">
            Contact
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-aslan-ashraf-8883032ba"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-ink-secondary transition-all hover:border-brand-border hover:bg-brand-soft hover:text-ink"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 text-brand-text"
            >
              <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
