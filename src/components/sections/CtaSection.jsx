import { ArrowUpRight } from 'lucide-react';
import { ctaContent, profile } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function CtaSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <div className="rounded-3xl border border-line-light bg-surface-light/80 px-6 py-16 text-center sm:px-12 sm:py-24 dark:border-line-dark dark:bg-surface-dark/80">
            <p className="eyebrow text-accent dark:text-accent-soft">
              {ctaContent.eyebrow}
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl font-sans text-3xl font-semibold tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
              {ctaContent.headingTop}
              <span className="mt-1 block font-serif text-4xl font-normal italic text-accent sm:text-6xl dark:text-accent-soft">
                {ctaContent.headingAccent}
              </span>
            </h2>

            <p className="mt-6">
              <a
                href={`mailto:${profile.email}`}
                className="text-sm font-medium text-muted-light transition-colors hover:text-ink-light sm:text-base dark:text-muted-dark dark:hover:text-ink-dark"
              >
                {profile.email}
              </a>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-soft dark:bg-accent-soft dark:text-canvas-dark dark:hover:bg-accent"
              >
                {ctaContent.emailLabel}
              </a>

              {profile.linkedin.url && (
                <a
                  href={profile.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-light bg-canvas-light/80 px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-ink-light dark:border-line-dark dark:bg-canvas-dark/60 dark:text-ink-dark dark:hover:border-ink-dark"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <a
                href={profile.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-light bg-canvas-light/80 px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-ink-light dark:border-line-dark dark:bg-canvas-dark/60 dark:text-ink-dark dark:hover:border-ink-dark"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
