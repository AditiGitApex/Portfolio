import { whatIDo } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function ServicesSection() {
  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow">What I Do</p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
            From raw data and models to deployed applications
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-line-light border-y border-line-light dark:divide-line-dark dark:border-line-dark">
          {whatIDo.map((item, idx) => (
            <Reveal
              key={item.number}
              delay={idx * 0.05}
              className="grid items-start gap-4 py-6 sm:grid-cols-12 sm:items-center sm:py-7"
            >
              <span className="eyebrow sm:col-span-1">{item.number}</span>
              <h3 className="font-serif text-2xl text-ink-light sm:col-span-4 sm:text-[1.75rem] dark:text-ink-dark">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-light sm:col-span-4 dark:text-muted-dark">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-1.5 sm:col-span-3 sm:justify-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line-light px-2.5 py-0.5 text-xs text-muted-light dark:border-line-dark dark:text-muted-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
