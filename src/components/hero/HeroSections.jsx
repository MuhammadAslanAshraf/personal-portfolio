import React from "react";
import CardUpWorkWithReview from "./CardUpWorkWithReview";
import CardInfoWithRating from "./CardInfoWithRating";
import CardUpworkWithResponsive from "./CardUpworkWithResponsive";
import RateingCard from "./RateingCard";

const HeroSections = () => {
  return (
    <section className="relative flex min-h-[88vh] flex-col justify-center pb-12 pt-28 lg:pt-32">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
        <div className="relative z-10 flex flex-1 flex-col gap-7">
          <div className="section-badge">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for new opportunities
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
              <span className="gradient-text">Muhammad Aslan</span>
            </h1>

            <p className="text-xl font-medium text-ink-muted sm:text-2xl md:text-3xl">
              I build modern{" "}
              <span className="gradient-text font-semibold">
                web applications
              </span>
            </p>

            <div className="flex items-center gap-3 text-sm font-medium text-brand-text sm:text-base">
              <span className="h-px w-8 bg-gradient-to-r from-brand to-transparent" />
              <span className="sr-only">Technical Consultant</span>
              <span>Full Stack · React.js &amp; MERN Developer</span>
              <span className="h-px w-8 bg-gradient-to-l from-brand-secondary to-transparent" />
            </div>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            I am a MERN Stack Developer with 3+ years of experience building
            responsive, scalable, and user-friendly web applications using
            MongoDB, Express.js, React.js, and Node.js. I enjoy solving
            real-world problems and creating modern digital solutions.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.linkedin.com/in/muhammad-aslan-ashraf-8883032ba"
              target="_blank"
              rel="noreferrer"
              className="btn-primary group h-12 px-7 text-sm sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Connect on LinkedIn
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>

            <a
              href="#projects"
              className="btn-secondary h-12 px-7 text-sm sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-brand-text"
              >
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
              </svg>
              View My Work
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-success-border bg-success-soft px-4 py-2 text-xs font-medium text-success-text transition-colors hover:border-success sm:text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              3+ Years Development Experience
            </a>

            <span className="inline-flex items-center gap-2 text-sm text-ink-muted">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-brand-text"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Lahore, Pakistan
            </span>
          </div>
        </div>

        <CardUpWorkWithReview />
      </div>

      {/* Stats & Mobile Cards */}
      <CardInfoWithRating />
      <CardUpworkWithResponsive />
      <RateingCard />
    </section>
  );
};

export default HeroSections;
