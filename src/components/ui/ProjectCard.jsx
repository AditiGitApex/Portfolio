import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { ProjectImage } from './ProjectImage';
import { Reveal } from '../motion/Reveal';

export function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={(index % 2) * 0.08} className="group flex flex-col">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line-light bg-surface-light dark:border-line-dark dark:bg-surface-dark"
      >
        <ProjectImage
          src={project.cover}
          alt={project.coverAlt}
          title={project.title}
          category={project.category}
          gradient={project.gradient}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-canvas-light/95 px-3.5 py-1.5 text-xs font-medium text-ink-light opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:opacity-100 dark:bg-canvas-dark/90 dark:text-ink-dark">
          View project
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-1.5">{project.category}</p>
            <h3 className="font-serif text-2xl leading-snug text-ink-light transition-colors group-hover:text-accent dark:text-ink-dark dark:group-hover:text-accent-soft sm:text-[1.75rem]">
              <Link to={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
          </div>
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`Open ${project.title} details`}
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-light text-ink-light transition-all duration-300 group-hover:border-ink-light group-hover:bg-ink-light group-hover:text-canvas-light dark:border-line-dark dark:text-ink-dark dark:group-hover:border-ink-dark dark:group-hover:bg-ink-dark dark:group-hover:text-canvas-dark"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
          {project.short}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {project.tech.slice(0, 5).map((item) => (
            <span
              key={item}
              className="rounded-full border border-line-light px-2.5 py-0.5 text-xs text-muted-light dark:border-line-dark dark:text-muted-dark"
            >
              {item}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-1 text-xs text-muted-light dark:text-muted-dark">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <span className="text-muted-light dark:text-muted-dark">
              Code available on request
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live demo
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}
