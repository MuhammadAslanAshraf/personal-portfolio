import React, { useEffect, useState } from "react";
import { recommendations } from "../../data/portfolioData";

const CardUpWorkWithReview = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % recommendations.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const current = recommendations[active];

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? recommendations.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % recommendations.length);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Architectural Profile Snapshot */}
      <div className="surface-card p-6">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
            <span className="font-mono text-xs font-medium text-ink">
              currently @ Digixvalley
            </span>
          </div>
          <span className="rounded-full border border-brand-border bg-brand-soft px-2.5 py-0.5 font-mono text-[11px] text-brand-text">
            Frontend / SWE
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-surface p-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Specialty
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              React.js Specialist · MERN
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Focus
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              SaaS &amp; AI Apps
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-xs">
          <span className="text-ink-muted">Response time</span>
          <span className="font-mono font-medium text-ink">&lt; 24 hours</span>
        </div>
      </div>

      {/* Interactive Peer Endorsement Card */}
      <div className="surface-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-brand-text">
            LinkedIn Endorsement · 0{active + 1}/0{recommendations.length}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous recommendation"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:border-brand-border hover:text-ink cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next recommendation"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:border-brand-border hover:text-ink cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <blockquote className="min-h-[96px] text-sm leading-relaxed text-ink-secondary">
          “{current.quote}”
        </blockquote>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-soft font-mono text-xs font-semibold text-brand-text">
              {current.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {current.name}
              </p>
              <p className="truncate text-xs text-ink-muted">{current.role}</p>
            </div>
          </div>

          <div className="flex gap-1 pl-3">
            {recommendations.map((rec, idx) => (
              <button
                key={rec.initials}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show recommendation from ${rec.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === active ? "w-5 bg-brand" : "w-1.5 bg-line-strong"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardUpWorkWithReview;
