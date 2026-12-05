import React from "react";
import { engineeringPillars, profile } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const About = () => {
  return (
    <section id="about" className="border-t border-line py-24">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Engineering products built to"
            highlight="perform & endure."
          />

          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            I’m a React.js Specialist &amp; Full-Stack (MERN) Developer with{" "}
            <strong className="font-semibold text-ink">
              {profile.experienceYears} years of hands-on experience
            </strong>{" "}
            turning product requirements and Figma designs into fast, reliable
            web applications.
          </p>

          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            My work focuses on clean React and Next.js architectures, dependable
            Node.js/Express APIs, and thoughtful UX details—helping startups and
            product teams ship faster without accumulating technical debt.
          </p>

          <div className="mt-2 grid grid-cols-2 gap-3 border-t border-line pt-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Based In
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {profile.location}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Engagement
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Remote · Full-Time · Freelance
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {engineeringPillars.map((pillar, idx) => (
            <Reveal key={pillar.num} delay={idx * 70}>
              <article className="surface-card flex h-full flex-col justify-between gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-text">
                    {pillar.num}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-border" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
