import React from "react";

const highlights = [
  "Built and deployed production-ready MERN applications with scalable architecture",
  "Developed REST APIs and optimized backend performance for real-time applications",
  "Integrated third-party services and automation workflows to improve system efficiency",
  "Collaborated with teams to deliver scalable and business-driven digital products",
];

const focusAreas = [
  "Scalable React Architectures",
  "Full-Stack MERN Development",
  "High-Performance Web Apps",
  "Backend APIs & System Design",
  "Automation & DevOps Workflows",
  "Team Collaboration & Leadership",
];

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="section-badge">About Me</div>

          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Building digital experiences that{" "}
            <span className="gradient-text">make an impact</span>
          </h2>

          <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
            I am a Full-Stack (MERN) Developer with 3+ years of hands-on
            experience building scalable, high-performance web applications and
            digital products. I specialize in React, Node.js, and modern backend
            architecture to deliver fast, secure, and user-focused solutions.
          </p>

          <ul className="grid gap-3.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-soft">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </span>
                <span className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card flex h-full flex-col justify-between gap-6 p-7 sm:p-8">
            <div>
              <div className="icon-box mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                  <path d="m2 17 10 5 10-5" />
                  <path d="m2 12 10 5 10-5" />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-ink">What I Focus On</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                I specialize in building scalable full-stack applications,
                designing clean system architecture, and delivering
                high-performance digital products that solve real-world
                problems.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span key={area} className="tech-pill">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
