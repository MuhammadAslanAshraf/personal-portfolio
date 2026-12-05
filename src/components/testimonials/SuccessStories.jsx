import React from "react";

const stats = [
  { title: "Projects Completed", value: "20+" },
  { title: "Happy Clients", value: "15+" },
  { title: "Technologies", value: "10+" },
  { title: "Experience", value: "3+ Years" },
];

const SuccessStories = () => {
  return (
    <section id="testimonials" className="py-20">
      <div className="mb-10 text-center">
        <div className="section-badge mx-auto mb-4">Highlights</div>
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Professional <span className="gradient-text">Highlights</span>
        </h2>
        <p className="mt-4 text-sm text-ink-muted sm:text-base">
          Delivering quality web applications with modern technologies.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className="glass-card p-6 text-center">
            <h3 className="text-3xl font-bold text-brand-text">{item.value}</h3>
            <p className="mt-2 text-sm text-ink-muted">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;
