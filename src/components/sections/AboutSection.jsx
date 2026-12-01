import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { aboutContent, counters } from '../../data/content';
import { Reveal } from '../motion/Reveal';
import { AnimatedCounter } from '../motion/AnimatedCounter';

export function AboutSection({ showMoreLink = true }) {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{aboutContent.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink-light sm:text-4xl dark:text-ink-dark">
              {aboutContent.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
              {aboutContent.paragraph}
            </p>
            {showMoreLink && (
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-light transition-colors hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                >
                  Read full background &amp; skills
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line-light pt-10 lg:grid-cols-4 dark:border-line-dark">
          {counters.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06}>
              <div className="font-serif text-4xl tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-light sm:text-sm dark:text-muted-dark">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
