import React, { useState, useEffect } from "react";

const recommendations = [
  {
    quote:
      "I highly recommend Muhammad Aslan to any organization seeking a committed and fast-growing full stack developer. Wishing him continued success in his professional journey.",
    initials: "US",
    name: "Muhammad Usama Sajjad",
    role: "Senior Frontend Developer / Team Lead",
  },
  {
    quote:
      "Muhammad Aslan is a talented MERN Stack Developer with strong expertise in React.js, API integrations, and responsive UI development. He consistently delivers high-quality solutions and works well in teams.",
    initials: "SA",
    name: "Saeed Ahmad",
    role: "Senior Full Stack Developer / Team Lead",
  },
  {
    quote:
      "Muhammad Aslan Ashraf is a talented Full-Stack Developer specializing in React.js, Node.js, Redux Toolkit, JavaScript, and Tailwind CSS. Known for scalable applications and strong collaboration.",
    initials: "HJ",
    name: "Hassan Javed",
    role: "Senior Python Developer / Team Lead",
  },
];

const CardUpWorkWithReview = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % recommendations.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden w-[340px] shrink-0 flex-col gap-5 lg:flex xl:w-[370px]">
      {/* Spotlight Availability Card */}
      <a
        href="#contact"
        className="spotlight-card group relative block overflow-hidden rounded-3xl p-6 text-on-brand transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
        <div className="relative z-10 flex flex-col gap-5">
          <div>
            <h3 className="text-2xl font-bold leading-snug">
              Let's Build Something Amazing
            </h3>
            <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-slate-900 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="text-xs font-semibold">Available for Work</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-black/20 p-4 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                Core Strengths
              </span>
              <span className="text-xs font-semibold text-white">5.0 ★</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-900 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-brand"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
                <span className="text-xs font-semibold">
                  React.js &amp; Next.js Specialist
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="8" x="2" y="2" rx="2" />
                  <rect width="20" height="8" x="2" y="14" rx="2" />
                </svg>
                <span className="text-xs font-medium">
                  Node.js Backend Architecture
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  <rect width="20" height="14" x="2" y="6" rx="2" />
                </svg>
                <span className="text-xs font-medium">
                  Modern Scalable Web Apps
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-white/90">
              Turning Ideas Into Scalable Products
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </div>
      </a>

      {/* Interactive LinkedIn Recommendation Deck */}
      <div
        onClick={() => setActive((prev) => (prev + 1) % recommendations.length)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActive((prev) => (prev + 1) % recommendations.length);
          }
        }}
        aria-label="Cycle LinkedIn recommendations"
        className="glass-card cursor-pointer p-5"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text">
            LinkedIn Recommendation
          </span>
          <div className="flex gap-1.5">
            {recommendations.map((rec, idx) => (
              <span
                key={rec.initials}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === active ? "w-5 bg-brand" : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mb-5 min-h-[108px] text-sm leading-relaxed text-ink-secondary">
          "{recommendations[active].quote}"
        </p>

        <div className="flex items-center gap-3 border-t border-line pt-4">
          <div className="spotlight-card flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-on-brand">
            {recommendations[active].initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {recommendations[active].name}
            </p>
            <p className="truncate text-xs text-ink-muted">
              {recommendations[active].role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardUpWorkWithReview;
