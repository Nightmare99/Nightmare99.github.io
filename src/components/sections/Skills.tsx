import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import { getProfile, getSkills } from '@/services/portfolioService'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackProfile, fallbackSkillCategories } from '@/data/fallbacks'
import { getIcon } from '@/lib/iconMap'

export function Skills() {
  const skillCategories = usePortfolioData(getSkills, fallbackSkillCategories)
  const profile = usePortfolioData(getProfile, fallbackProfile)
  const [selected, setSelected] = useState<string>('All')
  const reduced = useReducedMotion()

  const description =
    profile.sectionCopy?.skillsDescription ??
    fallbackProfile.sectionCopy?.skillsDescription

  const visibleCategories =
    selected === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.title === selected)

  return (
    <section
      id="skills"
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-36"
    >
      <div className="container-map">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="03"
                eyebrow="Technical Stack"
                title="Core"
                italicAccent="capabilities"
                description={description}
              />

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mt-7 flex flex-wrap gap-2"
              >
                {['All', ...skillCategories.map((c) => c.title)].map((tab) => {
                  const isActive = selected === tab
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelected(tab)}
                      className={`pressable min-h-[38px] rounded-full border px-3.5 text-[12.5px] font-medium transition-colors duration-200 ${
                        isActive
                          ? 'border-[#52efd3]/60 bg-[#52efd3]/15 text-[#52efd3]'
                          : 'border-white/[0.11] bg-white/[0.02] text-[#98a6b0] hover:border-white/25 hover:text-[#f2f5f6]'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.11] lg:col-span-8">
            {visibleCategories.map((category, idx) => {
              const Icon = getIcon(category.icon)
              return (
                <motion.div
                  key={category.title}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-5 border-b border-white/[0.11] py-7 sm:grid-cols-[210px_1fr] sm:items-start sm:py-8"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#52efd3]/25 bg-[#52efd3]/10">
                      <Icon className="h-5 w-5 text-[#52efd3]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#f2f5f6]">
                        {category.title}
                      </h3>
                      <span className="font-mono-meta text-[10px] text-white/40">
                        {category.skills.length} items
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.09] bg-[#0a0f14] px-3 py-1.5 text-[13.5px] text-[#ced8de] transition-colors duration-200 hover:border-[#52efd3]/40 hover:text-[#f2f5f6]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
