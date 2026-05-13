import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  photoClass = "photo-1",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  photoClass?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <div aria-hidden className={`absolute inset-0 ${photoClass}`} />
      <div aria-hidden className="absolute inset-0 photo-overlay" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/40 to-ink-900/80" />
      <div className="container-page relative py-20 md:py-28 text-center">
        {eyebrow && (
          <p className="section-eyebrow text-accent-300">
            <span className="eyebrow-rule bg-accent-400" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 text-4xl md:text-6xl font-display font-semibold text-balance max-w-4xl mx-auto leading-[1.05]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-base md:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
