import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText } from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  experience,
  resumeContent,
} from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function ResumeSection() {
  return (
    <section id="resume" className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <Reveal>
          <div className="rounded-3xl border border-line-light bg-surface-light/70 p-6 sm:p-10 dark:border-line-dark dark:bg-surface-dark/70">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow">{resumeContent.eyebrow}</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink-light sm:text-5xl dark:text-ink-dark">
                  {resumeContent.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-light sm:text-base dark:text-muted-dark">
                  {resumeContent.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link to="/resume" className="pill-primary">
                    <FileText className="h-4 w-4" />
                    View full CV
                    <ArrowRight className="h-4 w-4" />
                  </Link>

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

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                <div className="rounded-2xl border border-line-light bg-canvas-light/80 p-4 dark:border-line-dark dark:bg-canvas-dark/60">
                  <p className="eyebrow">Internship</p>
                  <p className="mt-1.5 font-serif text-lg text-ink-light dark:text-ink-dark">
                    {experience[0]?.organization}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                    {experience[0]?.period}
                  </p>
                </div>

                <div className="rounded-2xl border border-line-light bg-canvas-light/80 p-4 dark:border-line-dark dark:bg-canvas-dark/60">
                  <p className="eyebrow">Degree</p>
                  <p className="mt-1.5 font-serif text-lg text-ink-light dark:text-ink-dark">
                    {education[0]?.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                    {education[0]?.period}
                  </p>
                </div>

                <div className="rounded-2xl border border-line-light bg-canvas-light/80 p-4 dark:border-line-dark dark:bg-canvas-dark/60">
                  <p className="eyebrow">Hackathons</p>
                  <p className="mt-1.5 font-serif text-lg text-ink-light dark:text-ink-dark">
                    {achievements.length} Finals
                  </p>
                  <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                    Fintech · Odoo · ISRO
                  </p>
                </div>

                <div className="rounded-2xl border border-line-light bg-canvas-light/80 p-4 dark:border-line-dark dark:bg-canvas-dark/60">
                  <p className="eyebrow">Certifications</p>
                  <p className="mt-1.5 font-serif text-lg text-ink-light dark:text-ink-dark">
                    {certifications.length} Verified
                  </p>
                  <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                    Google · IBM · Cisco
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
