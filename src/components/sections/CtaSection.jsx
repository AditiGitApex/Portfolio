import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ctaContent, profile } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function CtaSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <div className="rounded-3xl border border-line-light bg-surface-light px-6 py-14 text-center sm:px-12 sm:py-20 dark:border-line-dark dark:bg-surface-dark">
            <p className="eyebrow">{ctaContent.eyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-6xl dark:text-ink-dark">
              {ctaContent.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-light sm:text-base dark:text-muted-dark">
              {ctaContent.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="pill-primary">
                {ctaContent.primaryLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="pill-secondary">
                {ctaContent.secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
