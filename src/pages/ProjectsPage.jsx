import { featuredProjects } from '../data/content';
import { Reveal } from '../components/motion/Reveal';
import { ProjectCard } from '../components/ui/ProjectCard';
import { MoreProjectsDrawer } from '../components/ui/MoreProjectsDrawer';
import { CtaSection } from '../components/sections/CtaSection';

export function ProjectsPage() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Portfolio</p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-ink-light sm:text-6xl dark:text-ink-dark">
              Selected Projects
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
              Eight featured projects across machine learning, computer vision,
              data analytics, and full-stack web engineering — plus additional
              repositories below.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>

          <MoreProjectsDrawer />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
