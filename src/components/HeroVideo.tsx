"use client";

/**
 * Full-bleed YouTube hero video that always covers its parent section
 * regardless of the section's aspect ratio. Centered, no top/bottom clipping
 * past the parent's bounds.
 */
export function HeroVideo({
  videoId,
  startSeconds = 0,
}: {
  videoId: string;
  startSeconds?: number;
}) {
  const src =
    `https://www.youtube-nocookie.com/embed/${videoId}` +
    `?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}` +
    `&modestbranding=1&playsinline=1&rel=0&showinfo=0&iv_load_policy=3` +
    `&disablekb=1&fs=0&start=${startSeconds}`;

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <iframe
        src={src}
        title="School hero video"
        allow="autoplay; encrypted-media; picture-in-picture"
        loading="eager"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,177.78vh)] h-[max(100%,56.25vw)] pointer-events-none"
        style={{ border: 0 }}
      />
    </div>
  );
}
