import { useState } from 'react';

/**
 * Renders a project image and falls back cleanly to a styled gradient card
 * with the project title if the image file is missing.
 */
export function ProjectImage({
  src,
  alt,
  title,
  category,
  gradient = 'from-stone-800 via-stone-900 to-neutral-950',
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || title}
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${gradient} p-6 text-canvas-light ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
        />
        <span className="relative z-10 text-[10px] font-medium uppercase tracking-eyebrow text-white/70">
          {category || 'Project Preview'}
        </span>
        <div className="relative z-10">
          <p className="font-serif text-2xl leading-tight text-white sm:text-3xl">
            {title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${imgClassName} ${className}`}
    />
  );
}
