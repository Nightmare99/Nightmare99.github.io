import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import { getAchievements, getProfile } from '@/services/portfolioService'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackAchievements, fallbackProfile } from '@/data/fallbacks'
import { getIcon } from '@/lib/iconMap'

export function Achievements() {
  const achievements = usePortfolioData(getAchievements, fallbackAchievements)
  const profile = usePortfolioData(getProfile, fallbackProfile)
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const description =
    profile.sectionCopy?.awardsDescription ??
    fallbackProfile.sectionCopy?.awardsDescription

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 38])

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-36"
    >
      <div className="container-map">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="05"
                eyebrow="Recognition"
                title="Honors &"
                italicAccent="awards"
                description={description}
              />

              <motion.svg
                aria-hidden="true"
                style={reduced ? undefined : { rotate: sealRotate }}
                viewBox="-116 -116 232 232"
                fill="none"
                stroke="#52efd3"
                className="mt-10 hidden h-56 w-56 opacity-75 lg:block"
              >
                <circle r="108" strokeOpacity="0.22" strokeDasharray="2 6" />
                {Array.from({ length: 30 }, (_, i) => (
                  <ellipse
                    key={i}
                    rx="32"
                    ry="86"
                    cy="-14"
                    strokeWidth="0.65"
                    strokeOpacity="0.45"
                    transform={`rotate(${i * 12})`}
                  />
                ))}
                <circle r="18" strokeOpacity="0.6" strokeWidth="1" />
                <circle r="3.5" fill="#52efd3" stroke="none" />
              </motion.svg>
            </div>
          </div>

          <div className="border-t border-white/[0.11] lg:col-span-7">
            {achievements.map((item, idx) => {
              const Icon = getIcon(item.icon)
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col gap-4 border-b border-white/[0.11] py-7 transition-colors hover:border-white/[0.24] sm:flex-row sm:items-center sm:justify-between sm:py-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#52efd3]/25 bg-[#52efd3]/10">
                      <Icon className="h-5 w-5 text-[#52efd3]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[clamp(1.35rem,2.3vw,1.95rem)] font-medium leading-tight tracking-[-0.03em] text-[#f2f5f6]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium text-[#b9c6ce]">
                        {item.organization}
                      </p>
                      <p className="mt-1 text-[14.5px] text-[#84929c]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono-meta shrink-0 self-start rounded-full border border-white/[0.12] bg-white/[0.02] px-3 py-1.5 text-[#52efd3] sm:self-center">
                    {item.date}
                  </span>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
