import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Github, ExternalLink } from 'lucide-react';
import { moreProjects } from '../../data/content';

export function MoreProjectsDrawer() {
  const [expanded, setExpanded] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="mt-14">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="more-projects-panel"
          className="pill-secondary group"
        >
          <span>{expanded ? 'Hide extra projects' : 'View more projects'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id="more-projects-panel"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moreProjects.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-line-light bg-surface-light/60 p-5 dark:border-line-dark dark:bg-surface-dark/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-xl text-ink-light dark:text-ink-dark">
                        {item.title}
                      </h3>
                      {item.badge && (
                        <span className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent dark:text-accent-soft">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {item.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                        {item.description}
                      </p>
                    ) : (
                      <p className="mt-2 text-xs italic text-muted-light dark:text-muted-dark">
                        {item.descriptionTodo}
                      </p>
                    )}

                    {item.description && item.descriptionTodo && (
                      <p className="mt-1.5 text-[11px] italic text-muted-light dark:text-muted-dark">
                        {item.descriptionTodo}
                      </p>
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.length > 0 ? (
                        item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line-light px-2.5 py-0.5 text-[11px] text-muted-light dark:border-line-dark dark:text-muted-dark"
                          >
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="text-[11px] italic text-muted-light dark:text-muted-dark">
                          {item.techTodo}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line-light pt-3 text-xs font-medium dark:border-line-dark">
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
