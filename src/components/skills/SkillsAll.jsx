import React, { useState } from "react";
import { skillCategories } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const categoryIcons = {
  frontend: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  ),
  backend: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  ),
  databases: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  ),
  "mobile-cloud": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  tools: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  ),
};

const SkillsAll = () => {
  const [selected, setSelected] = useState("all");

  const visibleCategories =
    selected === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="border-t border-line py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            eyebrow="Skills & Stack"
            title="Technologies I"
            highlight="work with."
            description="Production-tested tools across frontend architecture, backend APIs, data layers, and cloud deployment."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-elevated p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === "all"}
              onClick={() => setSelected("all")}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selected === "all"
                  ? "bg-brand text-on-brand"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              All Stack
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected === cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selected === cat.id
                    ? "bg-brand text-on-brand"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div
        className={`mt-10 grid gap-5 ${
          selected === "all" ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-1"
        }`}
      >
        {visibleCategories.map((group, idx) => (
          <Reveal
            key={group.id}
            delay={idx * 60}
            className={
              selected === "all" && idx === 0 ? "lg:col-span-2" : ""
            }
          >
            <div className="surface-card flex h-full flex-col justify-between gap-6 p-6">
              <div className="flex items-start gap-4">
                <div className="icon-box">{categoryIcons[group.id]}</div>
                <div>
                  <h3 className="text-lg font-bold text-ink">{group.title}</h3>
                  <p className="mt-1 text-xs text-ink-muted">{group.caption}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SkillsAll;
