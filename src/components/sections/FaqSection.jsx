import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section className="section-border py-20 sm:py-28">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink-light sm:text-4xl dark:text-ink-dark">
              Common questions
            </h2>
          </Reveal>

          <div className="divide-y divide-line-light border-y border-line-light lg:col-span-8 dark:divide-line-dark dark:border-line-dark">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl text-ink-light sm:text-2xl dark:text-ink-dark">
                      {item.question}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-muted-light transition-transform duration-300 dark:text-muted-dark ${
                        isOpen ? 'rotate-45 text-accent dark:text-accent-soft' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReduced ? false : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm leading-relaxed text-muted-light sm:text-base dark:text-muted-dark">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
