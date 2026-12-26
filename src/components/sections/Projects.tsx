import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { getProfile, getProjects } from '@/services/portfolioService'
import type { Project as ProjectType } from '@/types/portfolio'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackProfile, fallbackProjects } from '@/data/fallbacks'
import { ProjectPrint } from '../ProjectPrint'

function resolveProjectUrl(project: ProjectType): string | null {
  if (project.url) return project.url
  const desc = project.description?.trim() ?? ''
  if (/^https?:\/\//i.test(desc)) return desc
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(desc)) return `https://${desc}`
  return null
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectType
  index: number
  total: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })

  const targetScale = 1 - (total - 1 - index) * 0.028
  const scale = useTransform(scrollYProgress, [0.55, 1], [1, targetScale])

  const [name, expansionRaw] = project.title.split(' (')
  const expansion = expansionRaw ? expansionRaw.replace(/\)$/, '') : null
  const href = resolveProjectUrl(project)
  const metrics = project.metrics ?? []

  return (
    <div
      ref={cardRef}
      className="lg:sticky"
      style={{ top: `calc(96px + ${index * 24}px)` }}
    >
      <motion.article
        style={reduced ? undefined : { scale }}
        className="map-panel group grid grid-cols-1 gap-6 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-white/[0.2] sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-7"
      >
        {/* Visual blueprint schematic */}
        <div className="lg:col-span-5">
          <ProjectPrint variant={index} />
        </div>

        {/* Case-study details */}
        <div className="flex flex-col justify-between py-1 lg:col-span-7 lg:py-2">
          <div>
            <div className="flex items-center justify-between gap-4">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-meta inline-flex items-center gap-1.5 text-[#52efd3] transition-opacity hover:opacity-80"
                >
                  <span>{project.description}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono-meta text-[#52efd3]">
                  {project.description}
                </span>
              )}
              <span className="font-mono-meta shrink-0 whitespace-nowrap text-white/35">
                0{index + 1} / 0{total}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[clamp(1.85rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#f2f5f6]">
                {name}
              </h3>

              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost !min-h-[38px] !px-4 !text-[12.5px]"
                >
                  <span>Visit</span>
                  <ArrowUpRight size={14} className="text-[#52efd3]" aria-hidden="true" />
                </a>
              )}
            </div>

            {expansion && (
              <p className="mt-1 font-serif-accent text-[clamp(1.15rem,1.8vw,1.5rem)] text-[#9bb0ba]">
                {expansion}
              </p>
            )}

            {metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <div className="tabular-nums text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#52efd3] sm:text-[26px]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#8d9ba5]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <ul className="mt-5 grid gap-3 text-[15px] leading-[1.58] text-[#c4cfd6] sm:text-[16px]">
              {project.highlights.map((line) => (
                <li key={line} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.68em] h-[2px] w-2.5 bg-[#52efd3]"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="font-mono-meta rounded-full border border-white/[0.11] bg-white/[0.025] px-3 py-1.5 text-[10.5px] text-[#d1dce2]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function Projects() {
  const projects = usePortfolioData(getProjects, fallbackProjects)
  const profile = usePortfolioData(getProfile, fallbackProfile)

  const description =
    profile.sectionCopy?.projectsDescription ??
    fallbackProfile.sectionCopy?.projectsDescription

  return (
    <section
      id="projects"
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-36"
    >
      <div className="container-map">
        <SectionHeading
          index="02"
          eyebrow="Production Systems"
          title="Selected"
          italicAccent="work"
          description={description}
        />

        <div className="mt-12 flex flex-col gap-6 sm:mt-16 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
