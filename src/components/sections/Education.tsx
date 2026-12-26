import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { getEducation } from '@/services/portfolioService'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackEducation } from '@/data/fallbacks'

export function Education() {
  const education = usePortfolioData(getEducation, fallbackEducation)
  const reduced = useReducedMotion()

  return (
    <section
      id="education"
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-36"
    >
      <div className="container-map">
        <SectionHeading
          index="04"
          eyebrow="Academic Foundation"
          title="Formal"
          italicAccent="education"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2">
          {education.map((entry, idx) => (
            <motion.article
              key={entry.institution}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="map-panel flex flex-col justify-between p-6 transition-colors duration-200 hover:border-white/[0.2] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-meta text-[#52efd3]">
                    {entry.period}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#52efd3]/25 bg-[#52efd3]/10">
                    <GraduationCap
                      className="h-5 w-5 text-[#52efd3]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <h3 className="mt-6 text-[clamp(1.45rem,2.4vw,2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f2f5f6]">
                  {entry.degree}
                </h3>
                <p className="mt-1.5 font-serif-accent text-[clamp(1.15rem,1.8vw,1.45rem)] text-[#a8b8c2]">
                  {entry.field}
                </p>
                <p className="mt-3 text-[15px] text-[#8d9ba5]">
                  {entry.institution}
                </p>
              </div>

              {entry.cgpa && (
                <div className="mt-8 flex items-baseline justify-between border-t border-white/[0.09] pt-5">
                  <span className="font-mono-meta text-white/45">
                    Cumulative GPA
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="tabular-nums text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#f2f5f6]">
                      {entry.cgpa}
                    </span>
                    <span className="font-mono-meta text-[#52efd3]">/ 10</span>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
