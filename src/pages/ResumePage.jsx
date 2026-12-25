import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Printer,
} from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  experience,
  featuredProjects,
  profile,
  resumeContent,
  skillsGrouped,
} from '../data/content';
import { Reveal } from '../components/motion/Reveal';

export function ResumePage() {
  const cvProjects = resumeContent.highlightedSlugs
    .map((slug) => featuredProjects.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <section className="py-12 sm:py-20">
      <div className="container-editorial max-w-4xl">
        {/* Top action bar (hidden when printing) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-light transition-colors hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="pill-primary"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>

            {resumeContent.pdfAvailable && (
              <a
                href={resumeContent.pdfUrl}
                download
                className="pill-secondary"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            )}
          </div>
        </div>

        {/* Printable CV Sheet */}
        <Reveal>
          <article className="rounded-3xl border border-line-light bg-canvas-light p-6 shadow-sm sm:p-12 dark:border-line-dark dark:bg-surface-dark print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
            {/* Header */}
            <header className="border-b border-line-light pb-6 text-center dark:border-line-dark">
              <h1 className="font-serif text-4xl tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark print:text-black">
                {profile.name}
              </h1>
              <p className="mt-1.5 text-sm text-muted-light dark:text-muted-dark print:text-neutral-700">
                {profile.roleLine}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink-light dark:text-ink-dark print:text-black">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent dark:hover:text-accent-soft"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {profile.email}
                </a>
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent dark:hover:text-accent-soft"
                >
                  <Github className="h-3.5 w-3.5" />
                  github.com/AditiGitApex
                </a>
                {profile.linkedin.url && (
                  <a
                    href={profile.linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-accent dark:hover:text-accent-soft"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                )}
              </div>
            </header>

            {/* Profile */}
            <section className="mt-7">
              <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                Profile
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-light dark:text-ink-dark print:text-neutral-800">
                {resumeContent.profileSummary}
              </p>
            </section>

            {/* Education */}
            <section className="mt-7">
              <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                Education
              </h2>
              <div className="mt-3 space-y-2">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="font-semibold text-ink-light dark:text-ink-dark print:text-black">
                        {edu.institution}
                      </p>
                      <p className="text-sm italic text-muted-light dark:text-muted-dark print:text-neutral-700">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-muted-light dark:text-muted-dark print:text-neutral-700">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mt-7">
              <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                Technical Skills
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                {skillsGrouped.map((group) => (
                  <div
                    key={group.group}
                    className="grid gap-1 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-semibold text-ink-light sm:col-span-4 dark:text-ink-dark print:text-black">
                      {group.group}
                    </dt>
                    <dd className="text-muted-light sm:col-span-8 dark:text-muted-dark print:text-neutral-800">
                      {group.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Work Experience */}
            <section className="mt-7">
              <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                Work Experience
              </h2>
              <div className="mt-3 space-y-5">
                {experience.map((job) => (
                  <div key={job.role}>
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <p className="font-semibold text-ink-light dark:text-ink-dark print:text-black">
                        {job.role} — {job.organization}
                      </p>
                      <span className="text-xs font-medium text-muted-light dark:text-muted-dark print:text-neutral-700">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-light dark:text-muted-dark print:text-neutral-800">
                      {job.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Personal Projects */}
            <section className="mt-7">
              <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                Personal Projects
              </h2>
              <div className="mt-3 space-y-4">
                {cvProjects.map((project) => (
                  <div key={project.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="font-semibold text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft print:text-black"
                        >
                          {project.title}
                        </Link>
                        <p className="text-xs italic text-muted-light dark:text-muted-dark print:text-neutral-700">
                          {project.tech.join(', ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-accent hover:underline dark:text-accent-soft"
                          >
                            GitHub
                            <ExternalLink className="h-3 w-3 no-print" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-accent hover:underline dark:text-accent-soft"
                          >
                            Live
                            <ExternalLink className="h-3 w-3 no-print" />
                          </a>
                        )}
                      </div>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-light dark:text-muted-dark print:text-neutral-800">
                      {project.highlights.slice(0, 2).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications & Achievements */}
            <div className="mt-7 grid gap-7 sm:grid-cols-2">
              <section>
                <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                  Certifications
                </h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-light dark:text-muted-dark print:text-neutral-800">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      {cert.title}, {cert.issuer} ({cert.year})
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="eyebrow border-b border-line-light pb-2 text-accent dark:border-line-dark dark:text-accent-soft">
                  Achievements
                </h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-light dark:text-muted-dark print:text-neutral-800">
                  {achievements.map((item) => (
                    <li key={item.title}>
                      {item.title} ({item.year})
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
