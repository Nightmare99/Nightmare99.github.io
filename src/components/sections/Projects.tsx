import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Badge } from "@/components/ui/badge"
import { getProjects } from "@/services/portfolioService"
import { getIcon } from "@/lib/iconMap"
import type { Project as ProjectType } from "@/types/portfolio"

const fallbackProjects: ProjectType[] = [
  {
    title: "RAP (Reporting Agentic Platform)",
    description: "Walmart Global Tech",
    tech: ["FastAPI", "FastMCP", "PydanticAI", "React.js", "AlloyDB", "Google BigQuery"],
    highlights: [
      "Built a micro-frontend report generation tool like Tableau/PowerBI, cutting license costs by 20%",
      "Added AI chatbot to query data conversationally, reducing manual reporting time by 40%",
    ],
    icon: "Zap",
    order: 1,
  },
  {
    title: "Prudence",
    description: "Walmart Global Tech",
    tech: ["Spring Boot", "React.js", "Azure SQL Server", "Google BigQuery"],
    highlights: [
      "AI-powered insurance claims management tool handling 2B+ cases annually",
      "Implemented multi-agent fraud detection pipeline, improving investigator efficiency by 72%",
    ],
    icon: "Database",
    order: 2,
  },
  {
    title: "OmniSearch",
    description: "NielsenIQ",
    tech: ["Java", "Spring Boot", "Angular", "MongoDB"],
    highlights: [
      "Developed a REST-based search engine for item description matching, boosting operational efficiency by 75%",
    ],
    icon: "Code2",
    order: 3,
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
        console.error("Failed to fetch projects:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="projects" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="02"
          route="/services"
          title="Service catalog"
          description={`${projects.length} services currently deployed to production.${loading ? "" : ""}`}
          accent="text-signal-amber"
        />

        <div className="grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = getIcon(project.icon)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="panel panel-hover group flex h-full flex-col p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-void-line bg-void-raised text-signal-amber">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-signal-teal">
                    <span className="status-dot" />
                    healthy
                  </span>
                </div>

                <h3 className="text-base font-semibold text-ink">{project.title}</h3>
                <p className="mt-1 font-mono text-xs text-ink-faint">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech, i) => (
                    <Badge key={i} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <ul className="mt-5 flex-1 space-y-2 border-t border-void-line pt-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-1 font-mono text-signal-amber/70">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
