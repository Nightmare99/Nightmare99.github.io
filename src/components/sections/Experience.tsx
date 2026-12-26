import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { getExperiences, getProfile } from '@/services/portfolioService'
import { parsePeriod, formatDuration } from '@/lib/period'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackExperiences, fallbackProfile } from '@/data/fallbacks'

export function Experience() {
  const experiences = usePortfolioData(getExperiences, fallbackExperiences)
  const profile = usePortfolioData(getProfile, fallbackProfile)
  const [openIndex, setOpenIndex] = useState<number>(0)
  const reduced = useReducedMotion()

  const description =
    profile.sectionCopy?.experienceDescription ??
    fallbackProfile.sectionCopy?.experienceDescription

  return (
    <section
      id="experience"
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-36"
    >
      <div className="container-map">
        <SectionHeading
          index="01"
          eyebrow="Career Trace"
          title="Engineering"
          italicAccent="experience"
          description={description}
        />

        <div className="mt-12 border-t border-white/[0.11] sm:mt-16">
          {experiences.map((job, idx) => {
            const { months, isPresent } = parsePeriod(job.period)
            const isOpen = openIndex === idx
            const panelId = `experience-panel-${idx}`

            return (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-white/[0.11]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 py-7 text-left transition-colors sm:grid-cols-[230px_1fr_auto] sm:items-center sm:py-9 lg:grid-cols-[280px_1fr_auto]"
                >
                  <div className="col-span-2 flex items-center gap-2.5 sm:col-span-1">
                    {isPresent ? (
                      <span className="signal-dot" aria-hidden="true" />
                    ) : (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-white/30"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-mono-meta text-[#52efd3]">
                      {job.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#f2f5f6] transition-colors group-hover:text-white">
                      {job.company}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[#98a6b0] sm:text-[17px]">
                      <span className="font-medium text-[#d2dce2]">{job.title}</span>
                      <span className="text-white/25" aria-hidden="true">·</span>
                      <span>{job.location}</span>
                      {months > 0 && (
                        <>
                          <span className="text-white/25" aria-hidden="true">·</span>
                          <span className="font-mono-meta text-white/50">
                            {formatDuration(months)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? 'border-[#52efd3]/60 bg-[#52efd3]/12 text-[#52efd3]'
                        : 'border-white/15 bg-white/[0.02] text-[#b4bfc7] group-hover:border-[#52efd3]/45 group-hover:text-[#52efd3]'
                    }`}
                  >
                    <Plus
                      size={18}
                      className={`transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.32, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pl-[230px] sm:pr-14 lg:pl-[280px]">
                        <ul className="grid gap-3.5 text-[15px] leading-[1.6] text-[#c0cbd2] sm:text-[16px]">
                          {job.achievements.map((item) => (
                            <li key={item} className="relative pl-5">
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-[0.68em] h-[2px] w-2.5 bg-[#52efd3]"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
