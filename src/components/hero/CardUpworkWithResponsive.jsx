import React, { useState, useEffect } from "react";

const recommendations = [
  {
    quote:
      "I highly recommend Muhammad Aslan to any organization seeking a committed and fast-growing full stack developer.",
    initials: "US",
    name: "Muhammad Usama Sajjad",
    role: "Senior Frontend Developer / Team Lead",
  },
  {
    quote:
      "Muhammad Aslan is a talented MERN Stack Developer with strong expertise in React.js, API integrations, and responsive UI development.",
    initials: "SA",
    name: "Saeed Ahmad",
    role: "Senior Full Stack Developer / Team Lead",
  },
  {
    quote:
      "Muhammad Aslan Ashraf specializes in React.js, Node.js, Redux Toolkit, JavaScript, and Tailwind CSS with strong technical excellence.",
    initials: "HJ",
    name: "Hassan Javed",
    role: "Senior Python Developer / Team Lead",
  },
];

const CardUpworkWithResponsive = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % recommendations.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
      <a
        href="#contact"
        className="spotlight-card group flex flex-col justify-between rounded-3xl p-6 text-on-brand"
      >
        <div>
          <h3 className="text-xl font-bold">Let's Build Something Amazing</h3>
          <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-slate-900">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span className="text-xs font-semibold">Available for Work</span>
          </div>
        </div>

        <div className="my-5 space-y-2 rounded-2xl border border-white/20 bg-black/20 p-3.5 text-xs">
          <div className="rounded-lg bg-white px-3 py-2 font-semibold text-slate-900">
            React.js &amp; Next.js Specialist
          </div>
          <div className="rounded-lg bg-white/15 px-3 py-2 font-medium text-white">
            Node.js Backend Architecture
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-medium text-white/90">
          <span>Start a project today</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </a>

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
        className="glass-card flex cursor-pointer flex-col justify-between p-6"
      >
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-text">
              LinkedIn Recommendation
            </span>
            <div className="flex gap-1.5">
              {recommendations.map((rec, idx) => (
                <span
                  key={rec.initials}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === active ? "w-5 bg-brand" : "w-1.5 bg-line-strong"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary">
            "{recommendations[active].quote}"
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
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

export default CardUpworkWithResponsive;
