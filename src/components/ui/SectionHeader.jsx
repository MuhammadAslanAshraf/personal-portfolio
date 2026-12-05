import React from "react";

const SectionHeader = ({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}) => {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-3 ${
        centered ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl"
      }`}
    >
      <div className="section-badge">
        {index && <span className="text-brand-text">{index}</span>}
        {index && <span className="text-ink-muted">/</span>}
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>

      {description && (
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
