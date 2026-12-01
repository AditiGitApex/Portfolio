import { education, experience } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function ExperienceEducationSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Experience</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink-light sm:text-4xl dark:text-ink-dark">
              Internship timeline
            </h2>

            <div className="mt-8 space-y-6">
              {experience.map((job) => (
                <article
                  key={job.role}
                  className="rounded-2xl border border-line-light bg-surface-light/60 p-6 sm:p-7 dark:border-line-dark dark:bg-surface-dark/60"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-2xl text-ink-light dark:text-ink-dark">
                      {job.role}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-muted-light dark:text-muted-dark">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent dark:text-accent-soft">
                    {job.organization}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {job.highlights.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent dark:bg-accent-soft"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="eyebrow">Education</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink-light sm:text-4xl dark:text-ink-dark">
              Academic background
            </h2>

            <div className="mt-8 space-y-4">
              {education.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-2xl border border-line-light bg-surface-light/60 p-6 sm:p-7 dark:border-line-dark dark:bg-surface-dark/60"
                >
                  <span className="text-xs font-medium text-accent dark:text-accent-soft">
                    {edu.period}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-ink-light dark:text-ink-dark">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
