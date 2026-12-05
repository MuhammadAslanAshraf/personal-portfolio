import React from "react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Xerone",
    period: "Mar 2026 — Present",
    current: true,
    bullets: [
      "Architected high-impact web and mobile platforms with React.",
      "Developed responsive and user-friendly web applications using React.js.",
      "Built full-stack applications and admin dashboards with Express REST and modern React state.",
      "Collaborated with the team to develop and maintain client-facing Full Stack applications.",
    ],
    tags: ["React", "Next.js", "Tailwind", "JavaScript", "TypeScript", "Vercel"],
  },
  {
    role: "Junior MERN Stack Developer / React.js Developer",
    company: "DevVerx",
    period: "Jan 2025 — Mar 2026",
    current: false,
    bullets: [
      "Developed and delivered responsive React.js web applications for client-facing products, implementing reusable components, API integrations, and pixel-perfect user interfaces.",
      "Translated complex UI/UX designs into pixel-perfect, responsive codebases.",
    ],
    tags: ["MERN", "React.js", "UI/UX"],
  },
  {
    role: "Frontend Developer",
    company: "infoTechExpertX",
    period: "Aug 2024 — Jan 2025",
    current: false,
    bullets: [
      "Built and maintained scalable frontend and backend components across projects.",
      "Partnered with cross-functional teams to ensure smooth delivery to production.",
    ],
    tags: ["React.js", "Agile", "Production"],
  },
];

export default function ExpirenceCard() {
  return (
    <section id="experience" className="py-20">
      <div className="mb-12 flex flex-col gap-3">
        <div className="section-badge">Work History</div>
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Experience <span className="gradient-text">Timeline</span>
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Results-focused engineering across product, platform, and delivery.
        </p>
      </div>

      <div className="relative flex flex-col gap-6">
        <div className="absolute left-[19px] top-0 hidden h-full w-px bg-gradient-to-b from-brand via-brand-border to-transparent md:block" />

        {experiences.map((exp) => (
          <div key={`${exp.company}-${exp.period}`} className="relative md:pl-12">
            <div className="absolute left-[11px] top-8 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-brand bg-canvas md:flex">
              <div
                className={`h-2 w-2 rounded-full ${
                  exp.current ? "bg-brand" : "bg-brand-secondary"
                }`}
              />
            </div>

            <article className="glass-card p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-text">
                    {exp.company}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold ${
                    exp.current
                      ? "border border-success-border bg-success-soft text-success-text"
                      : "border border-line bg-surface text-ink-muted"
                  }`}
                >
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 grid gap-3">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
