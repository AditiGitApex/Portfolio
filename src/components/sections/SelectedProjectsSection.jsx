import { featuredProjects } from '../../data/content';
import { ProjectCard } from '../ui/ProjectCard';
import { MoreProjectsDrawer } from '../ui/MoreProjectsDrawer';
import { Reveal } from '../motion/Reveal';

export function SelectedProjectsSection() {
  return (
    <section id="work" className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
                Projects built for real-world use
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-light dark:text-muted-dark">
              Eight featured builds across machine learning, computer vision,
              data analytics, and full-stack web engineering.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <MoreProjectsDrawer />
      </div>
    </section>
  );
}
