import React from "react";
import { navItems, profile } from "../../data/portfolioData";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-elevated/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border bg-brand-soft font-mono text-xs font-semibold text-brand-text">
              {profile.initials}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{profile.name}</p>
              <p className="font-mono text-xs text-ink-muted">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name}. Crafted with React &amp; Tailwind CSS.</p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-ink"
            >
              Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={`https://wa.me/${profile.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              WhatsApp
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-brand-border hover:text-ink"
            >
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
