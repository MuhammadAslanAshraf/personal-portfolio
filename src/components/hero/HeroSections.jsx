import React from "react";
import { profile } from "../../data/portfolioData";
import CardUpWorkWithReview from "./CardUpWorkWithReview";
import CardInfoWithRating from "./CardInfoWithRating";

const HeroSections = () => {
  return (
    <section
      id="top"
      className="relative flex flex-col justify-center pb-16 pt-28 sm:pt-36"
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Introduction */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-success-border bg-success-soft px-3.5 py-1.5 text-xs font-medium text-success-text">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-text">
              {profile.role} · {profile.location}
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Engineering scalable{" "}
              <span className="gradient-text">web applications</span> with
              craft and precision.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              I’m <span className="font-semibold text-ink">{profile.name}</span>,
              a React.js Specialist &amp; Full-Stack MERN Developer with{" "}
              <span className="font-semibold text-ink">
                {profile.experienceYears} years of experience
              </span>{" "}
              architecting React &amp; Next.js interfaces, AI-enabled SaaS
              platforms, and dependable Node.js backends.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn-primary group h-12 px-6 text-sm">
              View Selected Work
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a href="#contact" className="btn-secondary h-12 px-6 text-sm">
              Contact Me
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Connect on LinkedIn"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-elevated px-4 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-ink"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 text-brand-text"
                aria-hidden="true"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Core Stack Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Core Stack:
            </span>
            {["React.js", "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL"].map(
              (tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right Editorial Status & Endorsements Composition */}
        <div className="lg:col-span-5">
          <CardUpWorkWithReview />
        </div>
      </div>

      {/* Hairline Key Metrics Strip */}
      <CardInfoWithRating />
    </section>
  );
};

export default HeroSections;
