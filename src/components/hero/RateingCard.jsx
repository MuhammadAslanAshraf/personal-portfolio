import React from "react";

const RateingCard = () => {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <div className="inline-flex items-center gap-3 rounded-full border border-brand-border bg-brand-soft px-5 py-2.5 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold text-brand-text">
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
            <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          Open to Opportunities
        </span>
        <span className="h-4 w-px bg-brand-border" />
        <span className="font-medium text-ink">React.js Specialist · MERN / Full Stack Developer</span>
      </div>
    </div>
  );
};

export default RateingCard;
