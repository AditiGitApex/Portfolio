import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { featuredProjects } from '../data/content';
import { ProjectImage } from '../components/ui/ProjectImage';
import { Reveal } from '../components/motion/Reveal';
import { CtaSection } from '../components/sections/CtaSection';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const currentIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? featuredProjects[currentIndex] : null;

  if (!project) {
    return (
      <section className="py-24">
        <div className="container-editorial text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 font-serif text-4xl text-ink-light dark:text-ink-dark">
            Project not found
          </h1>
          <p className="mt-3 text-sm text-muted-light dark:text-muted-dark">
            The project you requested does not exist or may have moved.
          </p>
          <div className="mt-8">
            <Link to="/projects" className="pill-primary">
              <ArrowLeft className="h-4 w-4" />
              Back to projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const nextProject =
    featuredProjects[(currentIndex + 1) % featuredProjects.length];

  return (
    <>
      <article className="py-12 sm:py-20">
        <div className="container-editorial">
          <Reveal y={10}>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted-light transition-colors hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.06] tracking-tight text-ink-light sm:text-6xl dark:text-ink-dark">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
              {project.short}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-primary"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            ) : (
              <span
                title={project.githubTodo}
                className="rounded-full border border-line-light px-4 py-2 text-xs text-muted-light dark:border-line-dark dark:text-muted-dark"
              >
                GitHub repository: {project.githubTodo || 'Available on request'}
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-secondary"
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            ) : (
              project.liveTodo && (
                <span className="rounded-full border border-line-light px-4 py-2 text-xs italic text-muted-light dark:border-line-dark dark:text-muted-dark">
                  {project.liveTodo}
                </span>
              )
            )}
          </Reveal>

          <Reveal delay={0.14} className="mt-10">
            <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-line-light bg-surface-light dark:border-line-dark dark:bg-surface-dark">
              <ProjectImage
                src={project.cover}
                alt={project.coverAlt}
                title={project.title}
                category={project.category}
                gradient={project.gradient}
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">Overview</p>
              <p className="mt-3 text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
                {project.overview}
              </p>

              <p className="eyebrow mt-10">Key Highlights</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-light sm:text-base dark:text-ink-dark">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent dark:bg-accent-soft"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl border border-line-light bg-surface-light/70 p-6 sm:p-7 dark:border-line-dark dark:bg-surface-dark/70">
                <p className="eyebrow">Technologies</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line-light bg-canvas-light px-3 py-1 text-xs text-ink-light dark:border-line-dark dark:bg-canvas-dark dark:text-ink-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-16">
              <Reveal>
                <p className="eyebrow">Project Visuals</p>
              </Reveal>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {project.gallery.map((img, idx) => (
                  <Reveal
                    key={img.src}
                    delay={idx * 0.08}
                    className="aspect-[16/10] overflow-hidden rounded-2xl border border-line-light bg-surface-light dark:border-line-dark dark:bg-surface-dark"
                  >
                    <ProjectImage
                      src={img.src}
                      alt={img.alt}
                      title={`${project.title} — Visual ${idx + 1}`}
                      category={project.category}
                      gradient={project.gradient}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div className="mt-20 border-t border-line-light pt-10 dark:border-line-dark">
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-line-light bg-surface-light/50 p-6 transition-colors hover:border-ink-light sm:flex-row sm:items-center sm:p-8 dark:border-line-dark dark:bg-surface-dark/50 dark:hover:border-ink-dark"
            >
              <div>
                <p className="eyebrow">Next Project</p>
                <h2 className="mt-2 font-serif text-3xl text-ink-light transition-colors group-hover:text-accent dark:text-ink-dark dark:group-hover:text-accent-soft">
                  {nextProject.title}
                </h2>
                <p className="mt-1 text-xs text-muted-light dark:text-muted-dark">
                  {nextProject.category}
                </p>
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-light text-ink-light transition-transform duration-300 group-hover:translate-x-1 dark:border-line-dark dark:text-ink-dark">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
