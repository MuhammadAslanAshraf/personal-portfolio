import React from "react";
import { heroMetrics } from "../../data/portfolioData";

const CardInfoWithRating = () => {
  return (
    <div className="mt-14 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-2xl border border-line bg-elevated sm:grid-cols-4 sm:divide-y-0">
      {heroMetrics.map((metric) => (
        <div key={metric.label} className="flex flex-col gap-1 px-6 py-5">
          <span className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {metric.value}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {metric.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CardInfoWithRating;
