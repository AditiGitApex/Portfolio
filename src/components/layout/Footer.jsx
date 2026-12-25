import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navigation, profile, siteMeta } from '../../data/content';

export function Footer() {
  return (
    <footer className="no-print section-border bg-canvas-light dark:bg-canvas-dark">
      <div className="container-editorial py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-2xl text-ink-light dark:text-ink-dark"
            >
              {profile.name}
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-light dark:text-muted-dark">
              {siteMeta.footerTagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-3">Pages</p>
            <ul className="space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-light transition-colors hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow mb-3">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-ink-light transition-colors hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-light transition-colors hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark"
                >
                  <Github className="h-4 w-4" />
                  {profile.github.label} ({profile.github.handle})
                </a>
              </li>
              <li>
                {profile.linkedin.url ? (
                  <a
                    href={profile.linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-muted-light transition-colors hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark"
                  >
                    <Linkedin className="h-4 w-4" />
                    {profile.linkedin.label}
                  </a>
                ) : (
                  <span
                    title={profile.linkedin.todo}
                    className="inline-flex items-center gap-2 text-xs italic text-muted-light dark:text-muted-dark"
                  >
                    <Linkedin className="h-4 w-4" />
                    {profile.linkedin.todo}
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line-light pt-6 text-xs text-muted-light sm:flex-row sm:items-center dark:border-line-dark dark:text-muted-dark">
          <p>{siteMeta.copyright}</p>
          <p>{profile.roleLine}</p>
        </div>
      </div>
    </footer>
  );
}
