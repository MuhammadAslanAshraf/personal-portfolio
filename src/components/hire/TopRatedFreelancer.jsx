import React from "react";
import Aslan from "../skills/aslan";

const stats = [
  { value: "3+", label: "Years Experience", accent: "text-success-text" },
  { value: "15+", label: "Projects Delivered", accent: "text-brand-text" },
  { value: "MERN", label: "Stack Expert", accent: "text-ink" },
  { value: "100%", label: "Commitment", accent: "text-ink" },
];

const TopRatedFreelancer = () => {
  return (
    <section id="hire" className="py-16">
      <div className="glass-card relative overflow-hidden rounded-3xl border-brand-border">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-soft blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-success-soft blur-3xl" />

        <div className="relative z-10 flex flex-col items-center gap-7 p-8 text-center sm:p-12 md:p-16">
          <div className="section-badge">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Top Rated MERN Freelancer
          </div>

          <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Let’s build something{" "}
            <span className="gradient-text">impactful together</span>
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
            I’m a Full-Stack (MERN) Developer with hands-on experience building
            scalable web applications, APIs, and modern UI systems. Available
            for company work, freelance projects, full-time roles, and technical
            interviews.
          </p>

          <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-line bg-surface px-4 py-4"
              >
                <p className={`text-2xl font-bold sm:text-3xl ${item.accent}`}>
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <Aslan size="lg" />
        </div>
      </div>
    </section>
  );
};

export default TopRatedFreelancer;
