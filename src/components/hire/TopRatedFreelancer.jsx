import React from "react";
import { profile } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import Aslan from "../skills/aslan";

const TopRatedFreelancer = () => {
  return (
    <section id="hire" className="py-12">
      <Reveal>
        <div className="surface-card relative overflow-hidden rounded-3xl border-brand-border p-8 sm:p-12 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-soft blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-success-border bg-success-soft px-3 py-1 font-mono text-[11px] font-medium text-success-text">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Open for Full-Time &amp; Select Freelance Work
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Have a product or role in mind?{" "}
                <span className="gradient-text">Let’s build it cleanly.</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {profile.experienceYears} years as a React.js Specialist
                shipping Full-Stack MERN and Next.js applications. Available for
                engineering teams, product sprints, and technical interviews.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Aslan size="lg" label="Message on WhatsApp" />
              <a
                href={`mailto:${profile.email}`}
                className="btn-secondary h-12 px-6 text-sm"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default TopRatedFreelancer;
