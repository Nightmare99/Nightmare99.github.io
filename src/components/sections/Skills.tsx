import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop'
import { getSkills } from '@/services/portfolioService'
import { getIcon } from '@/lib/iconMap'
import type { SkillCategory as SkillCategoryType } from '@/types/portfolio'

const fallbackSkillCategories: SkillCategoryType[] = [
  {
    title: 'Languages',
    icon: 'Code',
    skills: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python', 'Node.js', 'REST APIs'],
    order: 1,
  },
  {
    title: 'Frameworks',
    icon: 'Layers',
    skills: [
      'Angular',
      'React',
      'J2EE',
      'Jest',
      'Spring',
      'Spring Boot',
      'JPA',
      'Hibernate',
      'JUnit',
      'FastAPI',
      'Pydantic AI',
      'FastMCP',
    ],
    order: 2,
  },
  {
    title: 'Databases',
    icon: 'Database',
    skills: ['MongoDB', 'Oracle', 'SQLite', 'Azure SQL Server', 'AlloyDB', 'BigQuery'],
    order: 3,
  },
  {
    title: 'Cloud & DevOps',
    icon: 'Cloud',
    skills: ['Microsoft Azure', 'Google Cloud Platform (GCP)', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
    order: 4,
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'Jira', 'Jenkins', 'Microservices', 'Vibe Coding', 'Windsurf', 'Cursor'],
    order: 5,
  },
]

const CATEGORY_ACCENTS = [
  { color: '#CCFF00', iconBg: 'bg-signal-lime text-void' },
  { color: '#00F0FF', iconBg: 'bg-signal-cyan text-void' },
  { color: '#FF2E9B', iconBg: 'bg-signal-pink text-void' },
  { color: '#00F0FF', iconBg: 'bg-signal-cyan text-void' },
  { color: '#CCFF00', iconBg: 'bg-signal-lime text-void' },
]

export function Skills() {
  const [skillCategories, setSkillCategories] = useState<SkillCategoryType[]>(fallbackSkillCategories)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getSkills()
        if (data && data.length > 0) setSkillCategories(data)
      } catch (error) {
        console.error('Failed to fetch skills:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalSkills = skillCategories.reduce((acc, c) => acc + c.skills.length, 0)

  const marqueeItems: LogoItem[] = useMemo(() => {
    return skillCategories.flatMap((category, catIdx) => {
      const Icon = getIcon(category.icon)
      const accent = CATEGORY_ACCENTS[catIdx % CATEGORY_ACCENTS.length].color
      return category.skills.map((skill) => ({
        title: skill,
        node: (
          <span className="inline-flex items-center gap-2 border-2 border-void-line/60 bg-void-raised px-3.5 py-1.5 font-mono text-xs font-medium text-ink">
            <Icon className="h-3.5 w-3.5" style={{ color: accent }} />
            <span>{skill}</span>
          </span>
        ),
      }))
    })
  }, [skillCategories])

  return (
    <section id="skills" className="relative py-24 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow={loading ? 'syncing /registry' : '/registry'}
          title="Package"
          accentTitle="registry"
          description={`${totalSkills} dependencies resolved across ${skillCategories.length} namespaces.`}
          accent="lime"
        />

        {/* Continuous React Bits LogoLoop Marquee */}
        <div className="mb-10 overflow-hidden border-2 border-void-line bg-void-surface/90 py-4 shadow-brutal-sm backdrop-blur-md">
          <LogoLoop
            logos={marqueeItems}
            speed={52}
            direction="left"
            logoHeight={36}
            gap={14}
            pauseOnHover={true}
            fadeOut={true}
            fadeOutWidth={0.12}
            scaleOnHover={true}
            draggable={true}
            ariaLabel="Technologies and skills marquee"
          />
        </div>

        {/* Category Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {skillCategories.map((category, index) => {
            const Icon = getIcon(category.icon)
            const theme = CATEGORY_ACCENTS[index % CATEGORY_ACCENTS.length]
            const isWide = index === 1

            return (
              <motion.div
                key={`${category.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <SpotlightCard
                  spotlightColor={theme.color}
                  intensity={0.16}
                  spotlightSize={260}
                  borderGlow={0.55}
                  className="brutal-panel-hover h-full !rounded-[2px] !border-2 !border-void-line !bg-void-surface/90 !p-6 shadow-brutal backdrop-blur-xl"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 items-center justify-center border-2 border-void-line ${theme.iconBg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {category.title}
                      </h3>
                    </div>

                    <span className="border border-void-line/40 bg-void-raised px-2.5 py-0.5 font-mono text-[0.7rem] text-ink-muted">
                      {String(category.skills.length).padStart(2, '0')} pkgs
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="border border-void-line/35 bg-void-raised px-3 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-signal-lime hover:bg-signal-lime hover:font-semibold hover:text-void"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
