import React, { useState } from "react";
import { profile } from "../../data/portfolioData";
import Reveal from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus("Please enter your name and project details.");
      return;
    }

    const composed = `Hi Muhammad Aslan, I'm ${form.name.trim()}${
      form.email.trim() ? ` (${form.email.trim()})` : ""
    }. ${form.message.trim()}`;

    window.open(
      `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(composed)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setStatus("Opening WhatsApp with your inquiry...");
  };

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${form.message.trim() || "Hi Muhammad Aslan, I would like to connect regarding a project."}\n\n${
        form.name.trim() ? `Name: ${form.name.trim()}\n` : ""
      }${form.email.trim() ? `Reply Email: ${form.email.trim()}` : ""}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-line py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <Reveal className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div>
            <SectionHeader
              index="07"
              eyebrow="Contact"
              title="Start a"
              highlight="Conversation."
              description="Direct channels for engineering roles, freelance builds, or technical collaborations."
            />

            <div className="mt-8 space-y-3">
              {/* Email with Copy Action */}
              <div className="surface-card flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-ink transition-colors hover:text-brand-text"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-ink cursor-pointer"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <a
                href={`https://wa.me/${profile.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    WhatsApp / Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {profile.phoneDisplay}
                  </p>
                </div>
                <span className="font-mono text-xs text-brand-text">Open →</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    Muhammad Aslan Ashraf
                  </p>
                </div>
                <span className="font-mono text-xs text-brand-text">
                  Profile →
                </span>
              </a>

              <div className="surface-card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    Lahore, Punjab, Pakistan
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
                  PKT (UTC+5)
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Quick Inquiry Form */}
        <Reveal delay={80} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="surface-card flex h-full flex-col justify-between gap-6 p-6 sm:p-8"
          >
            <div>
              <h3 className="text-xl font-bold text-ink">
                Send a Quick Brief
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Share a few lines about your project, timeline, or role.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs font-medium text-ink-secondary">
                  <span>Your Name *</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Morgan"
                    className="h-11 rounded-xl border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-brand-border"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium text-ink-secondary">
                  <span>Email Address</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="h-11 rounded-xl border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-brand-border"
                  />
                </label>
              </div>

              <label className="mt-4 flex flex-col gap-1.5 text-xs font-medium text-ink-secondary">
                <span>Project or Role Details *</span>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me what you're building, target timeline, or engineering role details..."
                  className="rounded-xl border border-line bg-surface p-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-brand-border resize-none"
                />
              </label>

              {status && (
                <p className="mt-3 font-mono text-xs text-brand-text" role="status">
                  {status}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <button type="submit" className="btn-primary h-11 px-6 text-sm">
                Send via WhatsApp →
              </button>
              <button
                type="button"
                onClick={handleEmailFallback}
                className="btn-secondary h-11 px-5 text-sm"
              >
                Open in Email Client
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
