import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { heroContent, profile } from '../../data/content';
import { LineReveal, Reveal } from '../motion/Reveal';

export function HeroSection() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <Reveal y={12}>
          <div className="inline-flex items-center gap-2 rounded-full border border-line-light bg-surface-light px-3.5 py-1.5 dark:border-line-dark dark:bg-surface-dark">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </span>
            <span className="eyebrow text-ink-light dark:text-ink-dark">
              {heroContent.eyebrow}
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <LineReveal
              lines={heroContent.headlineLines}
              className="font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.03] tracking-tight text-ink-light dark:text-ink-dark"
            />
            <Reveal delay={0.32}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
                {heroContent.subtext}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to={heroContent.primaryCta.to} className="pill-primary">
                  {heroContent.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={heroContent.secondaryCta.to}
                  className="pill-secondary"
                >
                  {heroContent.secondaryCta.label}
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.38} className="lg:col-span-4">
            <div className="rounded-2xl border border-line-light bg-surface-light p-6 dark:border-line-dark dark:bg-surface-dark">
              <p className="eyebrow">Availability</p>
              <p className="mt-3 font-serif text-2xl leading-snug text-ink-light dark:text-ink-dark">
                {heroContent.availabilityCard.status}
              </p>
              <p className="mt-2 text-xs text-muted-light dark:text-muted-dark">
                {profile.roleLine}
              </p>
              <div className="mt-5 border-t border-line-light pt-4 dark:border-line-dark">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-light transition-colors hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
