import React, { useState } from "react";
import { profile, projectsData } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import ProjectPreview from "./ProjectPreview";

const filters = ["All", "AI & SaaS", "Full-Stack"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  const handleProjectInquiry = (projectTitle) => {
    const message = encodeURIComponent(
      `Hi Muhammad Aslan, I saw "${projectTitle}" on your portfolio and would like to learn more or discuss a similar project.`
    );
    window.open(
      `https://wa.me/${profile.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="projects" className="border-t border-line py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="05"
            eyebrow="Featured Projects"
            title="Selected"
            highlight="Case Studies."
            description="Production applications spanning AI automation, legal SaaS, multi-role marketplaces, and community platforms."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex w-fit gap-1.5 rounded-2xl border border-line bg-elevated p-1.5"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === filter
                    ? "bg-brand text-on-brand"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 70}>
            <article className="surface-card flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
              <div className="flex flex-col gap-5">
                {/* Domain-authentic product visual */}
                <ProjectPreview id={project.id} />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-brand-text">
                      {project.category} · {project.role}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 border-t border-line pt-4 text-sm leading-relaxed">
                  <p className="text-ink-secondary">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                      Challenge:{" "}
                    </span>
                    {project.challenge}
                  </p>
                  <p className="text-ink-secondary">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                      Solution:{" "}
                    </span>
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-xl border border-brand-border bg-brand-soft p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-text">
                    Outcome
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {project.impact}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => handleProjectInquiry(project.title)}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-brand-text cursor-pointer"
                  >
                    Request Walkthrough / Similar Build
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </button>

                  <a
                    href="#contact"
                    className="font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
                  >
                    Case Study →
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
