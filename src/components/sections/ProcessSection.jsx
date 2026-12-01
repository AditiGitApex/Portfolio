import { howIBuild } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function ProcessSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow">How I Build</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
            A clear workflow from problem to release
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howIBuild.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.06}
              className="flex flex-col justify-between rounded-2xl border border-line-light bg-surface-light/60 p-6 dark:border-line-dark dark:bg-surface-dark/60"
            >
              <div>
                <span className="eyebrow text-accent dark:text-accent-soft">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-ink-light dark:text-ink-dark">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
