import React from "react";
import { servicesData } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const serviceIcons = [
  <svg
    key="fe"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M9 21V9" />
  </svg>,
  <svg
    key="fs"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
    <path d="m3 12 9 4.5 9-4.5" />
    <path d="m3 16.5 9 4.5 9-4.5" />
  </svg>,
  <svg
    key="api"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  </svg>,
  <svg
    key="dash"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </svg>,
];

const Services = () => {
  return (
    <section id="services" className="border-t border-line py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="02"
            eyebrow="Services"
            title="How I help teams"
            highlight="ship faster."
            description="Focused engineering services tailored for startups, SaaS products, and modern web platforms."
          />
          <a
            href="#contact"
            className="btn-secondary h-10 w-fit px-5 text-xs sm:text-sm"
          >
            Discuss a Project →
          </a>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {servicesData.map((service, idx) => (
          <Reveal key={service.num} delay={idx * 70}>
            <article className="surface-card flex h-full flex-col justify-between gap-6 p-7">
              <div>
                <div className="flex items-center justify-between">
                  <div className="icon-box">{serviceIcons[idx]}</div>
                  <span className="font-mono text-xs font-medium text-ink-muted">
                    {service.num}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>

              <ul className="space-y-2 border-t border-line pt-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-medium text-ink-secondary sm:text-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 shrink-0 text-brand-text"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Services;
