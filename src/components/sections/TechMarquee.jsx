import { techMarquee } from '../../data/content';

export function TechMarquee() {
  return (
    <section
      aria-label="Core technologies"
      className="section-border overflow-hidden py-8 sm:py-10"
    >
      <div className="container-editorial mb-4">
        <p className="eyebrow">Tools &amp; Technologies</p>
      </div>
      <div className="marquee-wrapper relative overflow-hidden">
        <div className="marquee-track items-center gap-3 px-4">
          {[...techMarquee, ...techMarquee].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              aria-hidden={idx >= techMarquee.length}
              className="inline-flex shrink-0 items-center gap-3 rounded-full border border-line-light bg-surface-light/70 px-4 py-1.5 text-sm text-ink-light dark:border-line-dark dark:bg-surface-dark/70 dark:text-ink-dark"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent dark:bg-accent-soft" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
