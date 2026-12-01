import { profile, skillsGrouped } from '../data/content';
import { Reveal } from '../components/motion/Reveal';
import { AboutSection } from '../components/sections/AboutSection';
import { ExperienceEducationSection } from '../components/sections/ExperienceEducationSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { CtaSection } from '../components/sections/CtaSection';

export function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Profile</p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-ink-light sm:text-6xl dark:text-ink-dark">
              {profile.name}
            </h1>
            <p className="mt-4 text-lg text-muted-light dark:text-muted-dark">
              {profile.roleLine}
            </p>
          </Reveal>
        </div>
      </section>

      <AboutSection showMoreLink={false} />
      <ExperienceEducationSection />

      <section className="section-border py-20 sm:py-28">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Technical Stack</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
              Skills &amp; tools
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillsGrouped.map((category, idx) => (
              <Reveal
                key={category.group}
                delay={idx * 0.05}
                className="rounded-2xl border border-line-light bg-surface-light/60 p-6 dark:border-line-dark dark:bg-surface-dark/60"
              >
                <h3 className="eyebrow text-accent dark:text-accent-soft">
                  {category.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-line-light bg-canvas-light px-3 py-1 text-xs text-ink-light dark:border-line-dark dark:bg-canvas-dark dark:text-ink-dark"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AchievementsSection />
      <CtaSection />
    </>
  );
}
