import React from "react";

const ProjectPreview = ({ id }) => {
  const frameHeader = (url) => (
    <div className="flex items-center justify-between border-b border-line px-3.5 py-2">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
      </div>
      <span className="rounded-md border border-line bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
        {url}
      </span>
      <span className="h-2 w-2 rounded-full bg-success" />
    </div>
  );

  if (id === "transactionflow") {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-mockup">
        {frameHeader("app.transactionflow.ai")}
        <div className="grid grid-cols-12 gap-3 p-4">
          <div className="col-span-7 flex flex-col gap-2.5 rounded-lg border border-line bg-elevated p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-brand-text">
                AI Field Audit
              </span>
              <span className="rounded-full bg-success-soft px-2 py-0.5 font-mono text-[9px] text-success-text">
                98% Ready
              </span>
            </div>
            <div className="space-y-1.5">
              {["Buyer Disclosure PDF", "Escrow Timeline", "Closing Packet"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-md border border-line bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-[10px] text-success-text">
                      ✓
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-brand-border bg-brand-soft p-3">
            <div>
              <p className="font-mono text-[10px] text-brand-text">AUTO-DISPATCH</p>
              <p className="mt-1 text-xs font-semibold text-ink">
                PDF + Email Queue
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-elevated">
                <div className="h-full w-4/5 rounded-full bg-brand" />
              </div>
              <p className="font-mono text-[10px] text-ink-muted">
                Sent to Buyer &amp; Seller
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "documentreview") {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-mockup">
        {frameHeader("workspace.documentreview.law")}
        <div className="grid grid-cols-12 gap-3 p-4">
          <div className="col-span-4 flex flex-col gap-1.5 rounded-lg border border-line bg-elevated p-2.5">
            <span className="font-mono text-[10px] text-ink-muted">DROPBOX SYNC</span>
            {["Exhibit_A.pdf", "Brief_04.docx", "Clause_12.pdf"].map((doc, i) => (
              <div
                key={doc}
                className={`rounded-md px-2 py-1.5 font-mono text-[10px] ${
                  i === 0
                    ? "border border-brand-border bg-brand-soft text-brand-text"
                    : "bg-surface text-ink-muted"
                }`}
              >
                {doc}
              </div>
            ))}
          </div>

          <div className="col-span-8 flex flex-col justify-between gap-2.5 rounded-lg border border-line bg-elevated p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">
                AI Legal Assistant
              </span>
              <span className="rounded bg-success-soft px-1.5 py-0.5 font-mono text-[9px] text-success-text">
                WS Live
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-5/6 rounded bg-surface-hover" />
              <div className="h-2 w-2/3 rounded bg-surface-hover" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[10px] text-brand-text">
                #Privileged
              </span>
              <span className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                #Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "harvestly") {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-mockup">
        {frameHeader("harvestlymarket.com/portal")}
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {["Customer", "Vendor", "Admin"].map((role, i) => (
                <span
                  key={role}
                  className={`rounded-md px-2.5 py-1 font-mono text-[10px] ${
                    i === 1
                      ? "bg-brand text-on-brand"
                      : "border border-line bg-elevated text-ink-muted"
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px] text-ink-muted">RBAC Guard</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { k: "Orders", v: "1,284" },
              { k: "Vendors", v: "94" },
              { k: "Uptime", v: "99.9%" },
            ].map((stat) => (
              <div
                key={stat.k}
                className="rounded-lg border border-line bg-elevated p-2.5"
              >
                <p className="font-mono text-[9px] uppercase text-ink-muted">
                  {stat.k}
                </p>
                <p className="mt-1 text-sm font-bold text-ink">{stat.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-mockup">
      {frameHeader("armytech.platform/careers")}
      <div className="flex flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-ink">
            Veteran Talent Match
          </span>
          <span className="rounded-full border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[10px] text-brand-text">
            MERN Portal
          </span>
        </div>
        <div className="space-y-2">
          {[
            { title: "Cloud Systems Engineer", match: "94% Match" },
            { title: "Full-Stack Developer", match: "91% Match" },
          ].map((job) => (
            <div
              key={job.title}
              className="flex items-center justify-between rounded-lg border border-line bg-elevated px-3 py-2"
            >
              <span className="text-xs font-medium text-ink-secondary">
                {job.title}
              </span>
              <span className="font-mono text-[10px] text-success-text">
                {job.match}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPreview;
