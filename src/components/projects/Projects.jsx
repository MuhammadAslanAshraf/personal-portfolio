import React from "react";

const projects = [
  {
    title: "TransactionFlow AI Assistant",
    tags: ["React.js", "Node.js", "Tailwind CSS", "OpenAI APIs", "Grok APIs"],
    challenge:
      "Real estate transactions required manually preparing deal information and documents, making the process time-consuming and increasing the risk of missing details.",
    solution:
      "Built TransactionFlow AI to detect missing information, generate transaction data and required PDFs, and streamline sending documents to buyers and sellers via email.",
    impact:
      "Reduced manual document work and streamlined the transaction process, enabling faster, more accurate, and organized deal management from a single platform.",
  },
  {
    title: "DocumentReview.Law",
    tags: [
      "SaaS Architecture",
      "Dropbox Integration",
      "WebSocket",
      "AI ChatBot",
      "Document Review",
    ],
    challenge:
      "Legal teams struggled with large volumes of documents, scattered workflows, manual review processes, and inconsistent document handling across different tools.",
    solution:
      "Built a unified browser-based document review platform with secure document management, AI-powered assistance, advanced filtering, tagging, review workflows, and automated document processing.",
    impact:
      "Transformed a fragmented manual review process into a centralized, scalable workflow, improving review efficiency, consistency, auditability, and secure collaboration for legal teams.",
  },
  {
    title: "ArmyTech Platform",
    tags: ["React.js", "Node.js", "Express", "MongoDB"],
    challenge:
      "US Army veterans often struggled to translate their military experience into relevant tech careers, with limited access to targeted jobs, networking, and career resources.",
    solution:
      "Collaborated with the development team to build a dedicated platform connecting veterans with tech jobs, professional networking, and skill-development resources.",
    impact:
      "Streamlined the transition from military service to tech careers, improving access to relevant opportunities and creating stronger connections between veterans and technology employers.",
  },
  {
    title: "HarvestlyMarket",
    tags: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Vercel"],
    challenge:
      "Managing Customer, Vendor, and Admin experiences within a single Next.js application required separate layouts, permissions, routes, and complex role-based functionality.",
    solution:
      "Developed the complete frontend with Next.js, TypeScript, React, and Tailwind CSS, implementing role-based routing, reusable components, protected routes, responsive dashboards, and seamless REST API integration while collaborating with the backend team.",
    impact:
      "Delivered a scalable, responsive, and production-ready multi-role e-commerce experience, improving usability, maintainability, and workflow efficiency across Customer, Vendor, and Admin operations.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <div className="section-badge">Portfolio</div>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Projects &amp; <span className="gradient-text">Case Studies</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Explore a selection of my work across Web Applications, SaaS
            Platforms, AI Chatbots, and consumer products, showcasing modern,
            responsive, and scalable digital solutions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              className="glass-card flex h-full flex-col p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold tracking-tight text-ink">
                  {project.title}
                </h3>
                <span className="shrink-0 font-mono text-xs font-semibold text-ink-muted">
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-1 flex-col gap-4">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-text">
                    Challenge
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-text">
                    Solution
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.solution}
                  </p>
                </div>

                <div className="mt-auto rounded-2xl border border-brand-border bg-brand-soft p-4">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-text">
                    Impact
                  </p>
                  <p className="text-sm leading-relaxed text-ink">
                    {project.impact}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
