import React from "react";

const growthTracks = [
  {
    label: "Advanced React Native, Next.js & System Architecture",
    status: "In Progress",
  },
  {
    label: "Cloud Infrastructure & DevOps (AWS / CI-CD)",
    status: "Active",
  },
  {
    label: "AI Integration in Full-Stack Applications",
    status: "Learning",
  },
];

export default function Educations() {
  return (
    <section id="education" className="py-20">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card flex h-full flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="icon-box mb-4">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-ink">
              Education
            </h3>
            <p className="mt-1 text-sm text-ink-muted">Academic background</p>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
            <p className="text-lg font-semibold text-ink">
              BS Computer Science (BSSE)
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Government College University, Faisalabad — 2024
            </p>
          </div>
        </div>

        <div className="glass-card flex h-full flex-col p-6 sm:p-7">
          <div>
            <div className="icon-box mb-4">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-ink">
              Continuous Growth
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Constantly improving skills in modern web technologies, system
              design, and scalable software engineering practices.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {growthTracks.map((track) => (
              <div
                key={track.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3"
              >
                <span className="text-sm text-ink-secondary">{track.label}</span>
                <span className="shrink-0 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-text">
                  {track.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
