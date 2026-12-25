import {
  education,
  experience,
  experienceSummary,
} from '../../data/content';
import { Reveal } from '../motion/Reveal';
import { AnimatedCounter } from '../motion/AnimatedCounter';

export function ExperienceEducationSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Work History</p>
              <h2 className="mt-2 font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
                Experience
              </h2>
            </div>
            <p className="text-xs font-medium tracking-wide text-muted-light dark:text-muted-dark">
              {experienceSummary}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 space-y-6">
          {experience.map((job) => (
            <Reveal key={job.role}>
              <article className="overflow-hidden rounded-2xl border border-line-light bg-surface-light/70 dark:border-line-dark dark:bg-surface-dark/80">
                <div className="grid lg:grid-cols-12">
                  {/* Left column: company badge, role, metadata, tech stack */}
                  <div className="flex flex-col justify-between border-b border-line-light p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r dark:border-line-dark">
                    <div>
                      <div className="flex flex-col items-center justify-center rounded-xl border border-line-light bg-white px-5 py-6 text-center shadow-sm dark:border-line-dark/60">
                        <span className="font-serif text-2xl tracking-wider text-ink-light">
                          {job.orgBadge}
                        </span>
                        <span className="mt-1 text-[11px] font-medium uppercase tracking-eyebrow text-muted-light">
                          {job.orgSub}
                        </span>
                      </div>

                      <h3 className="mt-6 font-serif text-2xl leading-snug text-ink-light dark:text-ink-dark">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent dark:text-accent-soft">
                        {job.organization}
                      </p>

                      <dl className="mt-6 space-y-3 border-t border-line-light pt-5 text-xs dark:border-line-dark">
                        <div className="flex items-center justify-between gap-3">
                          <dt className="eyebrow">When</dt>
                          <dd className="flex items-center gap-2 font-medium text-ink-light dark:text-ink-dark">
                            <span>{job.period}</span>
                            {job.durationBadge && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                {job.durationBadge}
                              </span>
                            )}
                          </dd>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <dt className="eyebrow pt-0.5">Focus</dt>
                          <dd className="text-right text-muted-light dark:text-muted-dark">
                            {job.focus}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-1.5 pt-2">
                      {job.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-line-light bg-canvas-light/80 px-2.5 py-1 text-xs text-ink-light dark:border-line-dark dark:bg-canvas-dark/60 dark:text-ink-dark"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right column: numbered highlights + impact bar */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                    <ol className="space-y-6">
                      {job.numberedHighlights.map((item) => (
                        <li key={item.num} className="flex items-start gap-4">
                          <span className="mt-0.5 inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-xs font-semibold tabular-nums text-accent dark:border-accent-soft/30 dark:bg-accent-soft/15 dark:text-accent-soft">
                            {item.num}
                          </span>
                          <div>
                            <h4 className="text-base font-semibold text-ink-light dark:text-ink-dark">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    {job.impact && (
                      <div className="mt-8 border-t border-line-light pt-6 dark:border-line-dark">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                          <div className="shrink-0 font-serif text-4xl tracking-tight text-accent sm:text-5xl dark:text-accent-soft">
                            <AnimatedCounter
                              value={job.impact.value}
                              suffix={job.impact.suffix}
                            />
                          </div>

                          <div className="flex-1 space-y-2.5">
                            <div className="grid grid-cols-[56px_1fr_auto] items-center gap-3 text-xs">
                              <span className="text-muted-light dark:text-muted-dark">
                                Before
                              </span>
                              <div className="h-2 overflow-hidden rounded-full bg-line-light dark:bg-line-dark">
                                <div className="h-full w-full rounded-full bg-muted-light/40 dark:bg-muted-dark/35" />
                              </div>
                              <span className="text-right text-muted-light dark:text-muted-dark">
                                {job.impact.beforeLabel}
                              </span>
                            </div>

                            <div className="grid grid-cols-[56px_1fr_auto] items-center gap-3 text-xs">
                              <span className="text-muted-light dark:text-muted-dark">
                                After
                              </span>
                              <div className="h-2 overflow-hidden rounded-full bg-line-light dark:bg-line-dark">
                                <div
                                  className="h-full rounded-full bg-accent dark:bg-accent-soft"
                                  style={{
                                    width: `${job.impact.afterWidthPercent}%`,
                                  }}
                                />
                              </div>
                              <span className="text-right font-medium text-ink-light dark:text-ink-dark">
                                {job.impact.afterLabel}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-xs text-muted-light dark:text-muted-dark">
                          {job.impact.caption}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-10">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line-light bg-surface-light/50 p-6 sm:flex-row sm:items-center sm:p-7 dark:border-line-dark dark:bg-surface-dark/50">
            <div>
              <p className="eyebrow">Education</p>
              {education.map((edu) => (
                <div key={edu.degree} className="mt-2">
                  <h3 className="font-serif text-2xl text-ink-light dark:text-ink-dark">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
            {education[0] && (
              <span className="shrink-0 rounded-full border border-line-light px-4 py-1.5 text-xs font-medium text-accent dark:border-line-dark dark:text-accent-soft">
                {education[0].period}
              </span>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
