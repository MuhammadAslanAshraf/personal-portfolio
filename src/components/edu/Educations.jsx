import React from "react";
import { growthTracks } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

export default function Educations() {
  return (
    <section id="education" className="border-t border-line py-24">
      <Reveal>
        <SectionHeader
          index="06"
          eyebrow="Credentials"
          title="Education &"
          highlight="Continuous Growth."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="surface-card flex h-full flex-col justify-between gap-6 p-7">
            <div>
              <div className="icon-box mb-5">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                </svg>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Academic Foundation
              </p>
              <h3 className="mt-2 text-xl font-bold text-ink">
                BS Computer Science (BSSE)
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Government College University, Faisalabad
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs text-ink-muted">
              <span>Graduated</span>
              <span className="font-semibold text-ink">2024</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="md:col-span-7">
          <div className="surface-card flex h-full flex-col justify-between gap-6 p-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Active Focus Areas
              </p>
              <h3 className="mt-2 text-xl font-bold text-ink">
                Sharpening Production Depth
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Continuously expanding architectural depth across cloud systems,
                cross-platform engineering, and applied AI.
              </p>
            </div>

            <div className="space-y-2.5">
              {growthTracks.map((track) => (
                <div
                  key={track.label}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3"
                >
                  <span className="text-sm font-medium text-ink-secondary">
                    {track.label}
                  </span>
                  <span className="rounded-full border border-brand-border bg-brand-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-text">
                    {track.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
