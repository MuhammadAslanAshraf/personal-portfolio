import React from "react";
import { experiences } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

export default function ExpirenceCard() {
  return (
    <section id="experience" className="border-t border-line py-24">
      <Reveal>
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Career"
          highlight="Timeline."
          description="Hands-on engineering roles delivering client-facing applications, scalable architectures, and production releases."
        />
      </Reveal>

      <div className="mt-12 divide-y divide-line border-y border-line">
        {experiences.map((exp, idx) => (
          <Reveal key={`${exp.company}-${exp.period}`} delay={idx * 80}>
            <article className="group grid gap-6 py-9 transition-colors md:grid-cols-12 md:gap-8">
              {/* Left Rail: Period + Company */}
              <div className="flex flex-col gap-2 md:col-span-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.current ? "bg-success" : "bg-line-strong"
                    }`}
                  />
                  <span className="font-mono text-xs font-medium text-ink-muted">
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-ink">{exp.company}</h3>

                {(exp.employmentType || exp.location) && (
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {[exp.employmentType, exp.location].filter(Boolean).join(" · ")}
                  </p>
                )}

                {exp.current && (
                  <span className="inline-flex w-fit items-center rounded-full border border-success-border bg-success-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-success-text">
                    Current Role
                  </span>
                )}
              </div>

              {/* Right Content: Role + Contributions */}
              <div className="flex flex-col gap-4 md:col-span-8">
                <div>
                  <h4 className="text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand-text">
                    {exp.role}
                  </h4>
                  <p className="mt-1.5 text-sm text-ink-muted">{exp.summary}</p>
                </div>

                <ul className="space-y-2.5">
                  {exp.bullets.map((bullet) => {
                    const splitIdx = bullet.indexOf(": ");
                    const hasLabel = splitIdx > 0 && splitIdx < 42;
                    return (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>
                          {hasLabel ? (
                            <>
                              <strong className="font-semibold text-ink">
                                {bullet.slice(0, splitIdx)}:
                              </strong>{" "}
                              {bullet.slice(splitIdx + 2)}
                            </>
                          ) : (
                            bullet
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
