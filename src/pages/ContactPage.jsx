import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { heroContent, profile } from '../data/content';
import { Reveal } from '../components/motion/Reveal';

export function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight text-ink-light sm:text-6xl dark:text-ink-dark">
              Let&apos;s connect
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-light sm:text-lg dark:text-muted-dark">
              {heroContent.availabilityCard.status}. If you&apos;re hiring for
              AI/ML, data analytics, or Python/backend roles — or want to talk
              about a project — send an email directly.
            </p>

            <div className="mt-8">
              <a
                href={`mailto:${profile.email}`}
                className="pill-primary"
              >
                <Mail className="h-4 w-4" />
                Send an email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-line-light bg-surface-light/70 p-6 sm:p-8 dark:border-line-dark dark:bg-surface-dark/70">
              <p className="eyebrow">Direct Channels</p>

              <div className="divide-y divide-line-light dark:divide-line-dark">
                <div className="py-4 first:pt-2">
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-serif text-2xl text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                  >
                    <Mail className="h-4 w-4" />
                    Send an email
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="py-4">
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    GitHub
                  </p>
                  <a
                    href={profile.github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-2 font-serif text-2xl text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                  >
                    <Github className="h-4 w-4" />
                    {profile.github.handle}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="py-4 last:pb-0">
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    LinkedIn
                  </p>
                  {profile.linkedin.url ? (
                    <a
                      href={profile.linkedin.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-2 font-serif text-2xl text-ink-light hover:text-accent dark:text-ink-dark dark:hover:text-accent-soft"
                    >
                      <Linkedin className="h-4 w-4" />
                      {profile.linkedin.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="mt-1 flex items-center gap-2 text-sm italic text-muted-light dark:text-muted-dark">
                      <Linkedin className="h-4 w-4 shrink-0" />
                      <span>{profile.linkedin.todo}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
