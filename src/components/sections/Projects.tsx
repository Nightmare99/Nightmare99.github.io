import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import FolderFloat from '@/components/reactbits/FolderFloat'
import GlareHover from '@/components/reactbits/GlareHover'
import { getProjects } from '@/services/portfolioService'
import { getIcon } from '@/lib/iconMap'
import type { Project as ProjectType } from '@/types/portfolio'

const fallbackProjects: ProjectType[] = [
  {
    title: 'RAP (Reporting Agentic Platform)',
    description: 'Walmart Global Tech',
    tech: ['FastAPI', 'FastMCP', 'PydanticAI', 'React.js', 'AlloyDB', 'Google BigQuery'],
    highlights: [
      'Built a micro-frontend report generation tool like Tableau/PowerBI, cutting license costs by 20%',
      'Added AI chatbot to query data conversationally, reducing manual reporting time by 40%',
    ],
    icon: 'Zap',
    order: 1,
  },
  {
    title: 'Prudence',
    description: 'Walmart Global Tech',
    tech: ['Spring Boot', 'React.js', 'Azure SQL Server', 'Google BigQuery'],
    highlights: [
      'AI-powered insurance claims management tool handling 2B+ cases annually',
      'Implemented multi-agent fraud detection pipeline, improving investigator efficiency by 72%',
    ],
    icon: 'Database',
    order: 2,
  },
  {
    title: 'OmniSearch',
    description: 'NielsenIQ',
    tech: ['Java', 'Spring Boot', 'Angular', 'MongoDB'],
    highlights: [
      'Developed a REST-based search engine for item description matching, boosting operational efficiency by 75%',
    ],
    icon: 'Code2',
    order: 3,
  },
]

const ACCENTS = [
  {
    spotlight: '#CCFF00',
    folderBack: '#88AA00',
    folderFront: '#CCFF00',
    folderLabel: '#0E0E10',
    itemText: '#CCFF00',
    iconBg: '#CCFF00',
    iconColor: 'text-void',
    orgColor: 'text-signal-lime',
    hoverShadow: 'brutal-panel-hover',
    bulletColor: 'text-signal-lime',
    stageGlow: 'radial-gradient(circle at 50% 82%, rgba(204, 255, 0, 0.14), transparent 65%)',
  },
  {
    spotlight: '#00F0FF',
    folderBack: '#0099A8',
    folderFront: '#00F0FF',
    folderLabel: '#0E0E10',
    itemText: '#00F0FF',
    iconBg: '#00F0FF',
    iconColor: 'text-void',
    orgColor: 'text-signal-cyan',
    hoverShadow: 'brutal-panel-cyan',
    bulletColor: 'text-signal-cyan',
    stageGlow: 'radial-gradient(circle at 50% 82%, rgba(0, 240, 255, 0.14), transparent 65%)',
  },
  {
    spotlight: '#FF2E9B',
    folderBack: '#A81462',
    folderFront: '#FF2E9B',
    folderLabel: '#F5F1E8',
    itemText: '#FF2E9B',
    iconBg: '#FF2E9B',
    iconColor: 'text-void',
    orgColor: 'text-signal-pink',
    hoverShadow: 'brutal-panel-pink',
    bulletColor: 'text-signal-pink',
    stageGlow: 'radial-gradient(circle at 50% 82%, rgba(255, 46, 155, 0.15), transparent 65%)',
  },
]

export function Projects() {
  const [projects, setProjects] = useState<ProjectType[]>(fallbackProjects)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProjects()
        if (data && data.length > 0) setProjects(data)
      } catch (error) {
        console.error('Failed to fetch projects:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="projects" className="relative overflow-visible py-24 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow={loading ? 'syncing /services' : '/services'}
          title="Service"
          accentTitle="catalog"
          description="Click any project’s interactive folder to unpack and drag its live tech stack."
          accent="pink"
        />

        {/* Unified Project Cards + Interactive FolderFloat Tech Stack */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = getIcon(project.icon)
            const palette = ACCENTS[index % ACCENTS.length]
            const shortTitle = project.title.split('(')[0].trim()

            return (
              <motion.div
                key={`${project.title}-${index}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={palette.spotlight}
                  intensity={0.16}
                  spotlightSize={300}
                  borderGlow={0.55}
                  className={`flex h-full flex-col !rounded-[2px] !border-2 !border-void-line !bg-void-surface/92 !p-0 shadow-brutal backdrop-blur-xl transition-all duration-150 ${palette.hoverShadow}`}
                >
                  {/* Brutalist Card Top Header Bar */}
                  <div className="flex items-center justify-between border-b-2 border-void-line bg-void-raised px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <GlareHover
                        width="30px"
                        height="30px"
                        background={palette.iconBg}
                        borderRadius="2px"
                        borderColor="#F5F1E8"
                        glareColor="#F5F1E8"
                        glareOpacity={0.5}
                        className={`!border-2 ${palette.iconColor}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </GlareHover>
                      <span className="font-mono text-xs font-bold text-ink">
                        {String(index + 1).padStart(2, '0')} // {shortTitle.toLowerCase()}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-semibold text-signal-cyan">
                      <span className="status-blip text-signal-cyan" />
                      healthy
                    </span>
                  </div>

                  {/* Interactive FolderFloat Tech Stack Stage */}
                  <div
                    className="relative flex flex-col items-center justify-end border-b-2 border-void-line bg-void-deep/90 px-4 pb-6 pt-44"
                    style={{ backgroundImage: palette.stageGlow }}
                  >
                    <FolderFloat
                      items={project.tech}
                      label={`${shortTitle} Stack`}
                      sublabel={`${project.tech.length} techs • click folder`}
                      trigger="click"
                      defaultOpen={index === 0}
                      physics={true}
                      drift={0.6}
                      folderColor={palette.folderBack}
                      frontColor={palette.folderFront}
                      paperColor="#F5F1E8"
                      itemColor="#18181B"
                      itemTextColor={palette.itemText}
                      labelColor={palette.folderLabel}
                      width={196}
                      height={120}
                      radius={6}
                      spread={118}
                      lift={48}
                    />
                  </div>

                  {/* Project Details Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug text-ink">
                        {project.title}
                      </h3>
                      <p className={`mt-1 font-mono text-xs font-semibold ${palette.orgColor}`}>
                        {project.description}
                      </p>
                    </div>

                    <ul className="mt-5 flex-1 space-y-2.5 border-t-2 border-void-line/20 pt-4">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                          <span className={`mt-0.5 font-mono font-bold ${palette.bulletColor}`}>▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Scannable Stack Footer Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-void-line/15 pt-4">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="border border-void-line/30 bg-void-raised px-2 py-0.5 font-mono text-[0.66rem] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
