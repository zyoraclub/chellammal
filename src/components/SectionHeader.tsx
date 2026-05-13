import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className="section-eyebrow text-brand-700">
          <span className="eyebrow-rule" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-3xl md:text-5xl font-display font-semibold text-ink-900 leading-[1.1] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-lg text-ink-600 leading-relaxed text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}