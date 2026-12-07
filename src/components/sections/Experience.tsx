import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import BorderGlow from '@/components/reactbits/BorderGlow'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { getExperiences } from '@/services/portfolioService'
import { parsePeriod, formatDuration } from '@/lib/period'
import type { Experience as ExperienceType } from '@/types/portfolio'

// Fallback data in case Firestore is unavailable
const fallbackExperiences: ExperienceType[] = [
  {
    title: 'Software Engineer 3',
    company: 'Walmart Global Tech',
    location: 'Chennai, IND',
    period: 'Feb 2025 – Present',
    achievements: [
      'Developed a full-stack web application Prudence to detect insurance claim frauds using AI Agents (Pydantic AI), improving detection speed by 60%',
      'Built a web-based report generation tool RAP to create insightful dashboards with AI chatbot support, used by 1000+ internal users',
      'Wrote Functional and E2E tests using Playwright, achieving 75% overall test coverage',
    ],
    order: 1,
  },
  {
    title: 'Mid-level Software Engineer',
    company: 'NielsenIQ',
    location: 'Chennai, IND',
    period: 'Jan 2021 – Jan 2025',
    achievements: [
      'Minerva Engine – Developed a multi-AI capable web framework (REST API) to integrate GenAI experiences with OGRDS search apps using Java and FastAPI (Python)',
      'OmniSearch – Built a full-stack internal search platform using Angular + Spring Boot, improving operations performance by 75%',
      'Led redesign of RD Cross Coding UI using Angular, MongoDB, and Java',
      'Authored JUnit tests to help achieve 75% coverage in legacy systems',
      'Resolved log4j vulnerabilities, ensuring 100% compliance with updated security standards',
      'Migrated internal DB from Couchbase → MongoDB, cutting cloud costs by 10%',
    ],
    order: 2,
  },
]

const BAR_COLORS = ['bg-signal-cyan', 'bg-signal-pink', 'bg-signal-lime']

export function Experience() {
  const [experiences, setExperiences] = useState<ExperienceType[]>(fallbackExperiences)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getExperiences()
        if (data && data.length > 0) setExperiences(data)
      } catch (error) {
        console.error('Failed to fetch experiences:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const parsed = experiences.map((exp) => parsePeriod(exp.period))
  const maxMonths = Math.max(...parsed.map((p) => p.months), 1)

  return (
    <section id="experience" className="relative py-24 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow={loading ? 'syncing /experience' : '/experience'}
          title="Runtime"
          accentTitle="history"
          description="Production systems, AI agent platforms, and enterprise full-stack engineering."
          accent="cyan"
        />

        <div className="relative space-y-8 pl-0 md:pl-10">
          {/* Neo-brutalist vertical spine (centered at x = 16px) */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-4 top-[58px] hidden w-0.5 -translate-x-1/2 bg-void-line/35 md:block"
          />

          {experiences.map((exp, index) => {
            const { months, isPresent } = parsed[index]
            const widthPct = Math.max(12, (months / maxMonths) * 100)
            const barColor = BAR_COLORS[index % BAR_COLORS.length]

            const cardBody = (
              <div className="p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-0.5 flex h-11 w-11 flex-shrink-0 items-center justify-center border-2 border-void-line text-void ${
                        isPresent ? 'bg-signal-cyan' : 'bg-signal-pink'
                      }`}
                    >
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-xl font-bold text-ink md:text-2xl">
                          {exp.title}
                        </h3>
                        {isPresent && (
                          <span className="inline-flex items-center gap-2 border-2 border-void-line bg-signal-lime px-2.5 py-0.5 font-mono text-[0.68rem] font-bold uppercase text-void">
                            <span className="h-1.5 w-1.5 bg-void" />
                            live
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-sm font-semibold text-signal-cyan">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted md:justify-end">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-ink-faint" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-void-line/40 bg-void-raised px-3 py-1 text-ink">
                      <Calendar className="h-3 w-3 text-signal-lime" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Brutalist waterfall duration bar */}
                <div className="my-6 flex items-center gap-4">
                  <div className="h-3 flex-1 overflow-hidden border-2 border-void-line bg-void-deep">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${widthPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.1 + 0.15, ease: 'easeOut' }}
                      className={`h-full ${barColor}`}
                    />
                  </div>
                  <span className="whitespace-nowrap font-mono text-xs text-ink-muted">
                    {formatDuration(months)}
                    {isPresent && <span className="ml-1.5 font-semibold text-signal-cyan">● live</span>}
                  </span>
                </div>

                {/* Achievements */}
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-ink-muted md:text-[0.95rem]"
                    >
                      <span className="mt-0.5 font-mono font-bold text-signal-lime">›</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )

            return (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative"
              >
                {/* Square brutalist timeline node (centered at x = 16px, aligned with Briefcase icon) */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-[48px] z-10 hidden h-5 w-5 -translate-x-1/2 items-center justify-center border-2 border-void-line md:flex ${
                    isPresent ? 'bg-signal-cyan' : 'bg-signal-pink'
                  }`}
                />

                {index === 0 ? (
                  <BorderGlow
                    backgroundColor="rgba(21, 21, 24, 0.9)"
                    colors={['#00F0FF', '#CCFF00', '#FF2E9B']}
                    glowColor="184 100 50"
                    borderRadius={2}
                    glowRadius={28}
                    glowIntensity={0.68}
                    className="!border-2 !border-void-line shadow-brutal backdrop-blur-xl"
                  >
                    {cardBody}
                  </BorderGlow>
                ) : (
                  <SpotlightCard
                    spotlightColor="#FF2E9B"
                    intensity={0.18}
                    spotlightSize={320}
                    borderGlow={0.65}
                    className="brutal-panel-hover !rounded-[2px] !border-2 !border-void-line !bg-void-surface/90 !p-0 shadow-brutal backdrop-blur-xl"
                  >
                    {cardBody}
                  </SpotlightCard>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
