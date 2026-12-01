import { Award, Trophy } from 'lucide-react';
import { achievements, certifications } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function AchievementsSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow">Recognition &amp; Credentials</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
            Hackathons &amp; Certifications
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-line-light bg-surface-light/70 p-6 sm:p-8 dark:border-line-dark dark:bg-surface-dark/70">
            <div className="flex items-center gap-2.5">
              <Trophy className="h-4 w-4 text-accent dark:text-accent-soft" />
              <p className="eyebrow">Achievements</p>
            </div>
            <ul className="mt-6 divide-y divide-line-light dark:divide-line-dark">
              {achievements.map((item) => (
                <li
                  key={item.title}
                  className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="font-serif text-xl text-ink-light dark:text-ink-dark">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-light dark:text-muted-dark">
                    {item.year}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-2xl border border-line-light bg-surface-light/70 p-6 sm:p-8 dark:border-line-dark dark:bg-surface-dark/70"
          >
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-accent dark:text-accent-soft" />
              <p className="eyebrow">Certifications</p>
            </div>
            <ul className="mt-6 divide-y divide-line-light dark:divide-line-dark">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-serif text-xl text-ink-light dark:text-ink-dark">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-muted-light dark:text-muted-dark">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
