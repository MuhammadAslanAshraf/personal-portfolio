import React from "react";

const SelectorProject = () => {
  return (
    <section className="py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="section-badge mb-4">Featured Projects</div>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            Explore highlighted engineering projects
          </p>
        </div>

        <a
          href="#projects"
          className="hidden items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:inline-flex"
        >
          View all projects
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-brand-text"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </a>
      </div>

      <div className="glass-card rounded-3xl p-8 sm:p-10 lg:p-12">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="max-w-lg flex-1">
            <div className="mb-3 flex items-center gap-4">
              <img
                alt="Racqy logo"
                className="h-12 w-12 rounded-xl object-contain sm:h-14 sm:w-14"
                src="/project-images/racqy/racqy-logo.png"
              />
              <h3 className="text-3xl font-bold text-ink sm:text-5xl">Racqy</h3>
            </div>
            <p className="mb-6 text-lg text-ink-secondary sm:text-xl">
              Social Engagement Platform
            </p>
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="tech-pill">React Native</span>
              <span className="tech-pill">Node.js</span>
              <span className="tech-pill">AWS</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-brand-border bg-brand-soft px-5 py-3 text-sm font-medium text-ink">
              Community discovery at scale
            </div>
          </div>

          <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex h-9 items-center gap-2 border-b border-line px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            </div>
            <img
              alt="Project screenshot"
              className="h-52 w-full object-cover object-top"
              src="/project-images/racqy/image (38).png"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectorProject;
