import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { PanelHeader } from "@/components/ui/panel-header"
import { SectionHeading } from "@/components/ui/section-heading"
import { getSkills } from "@/services/portfolioService"
import { getIcon } from "@/lib/iconMap"
import type { SkillCategory as SkillCategoryType } from "@/types/portfolio"

const fallbackSkillCategories: SkillCategoryType[] = [
  {
    title: "Languages",
    icon: "Code",
    skills: ["Java", "JavaScript", "TypeScript", "HTML", "CSS", "Python", "Node.js", "REST APIs"],
    order: 1,
  },
  {
    title: "Frameworks",
    icon: "Layers",
    skills: [
      "Angular",
      "React",
      "J2EE",
      "Jest",
      "Spring",
      "Spring Boot",
      "JPA",
      "Hibernate",
      "JUnit",
      "FastAPI",
      "Pydantic AI",
      "FastMCP",
    ],
    order: 2,
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MongoDB", "Oracle", "SQLite", "Azure SQL Server", "AlloyDB", "BigQuery"],
    order: 3,
  },
  {
    title: "Cloud & DevOps",
    icon: "Cloud",
    skills: ["Microsoft Azure", "Google Cloud Platform (GCP)", "Docker", "Kubernetes", "CI/CD Pipelines"],
    order: 4,
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: ["Git", "Jira", "Jenkins", "Microservices", "Vibe Coding", "Windsurf", "Cursor"],
    order: 5,
  },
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
        console.error("Failed to fetch skills:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalPackages = skillCategories.reduce((acc, c) => acc + c.skills.length, 0)

  return (
    <section id="skills" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="03"
          route="/registry"
          title="Package registry"
          description={`${totalPackages} dependencies resolved across ${skillCategories.length} namespaces.`}
          accent="text-signal-pink"
        />

        <div className="panel mx-auto max-w-5xl">
          <PanelHeader path="GET /registry" status={loading ? "202 fetching" : "200 OK"} />

          <div className="grid grid-cols-1 divide-y-2 divide-void-line md:grid-cols-2 md:divide-x-2 md:divide-y-0">
            {skillCategories.map((category, index) => {
              const Icon = getIcon(category.icon)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="p-6"
                >
                  <div className="mb-4 flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-signal-pink" />
                    <h3 className="font-mono text-sm font-semibold text-ink">
                      {category.title}
                    </h3>
                    <span className="ml-auto font-mono text-[0.65rem] text-ink-faint">
                      {String(category.skills.length).padStart(2, "0")} pkgs
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[0.8rem]">
                    {category.skills.map((skill, i) => (
                      <span key={i} className="text-ink-muted">
                        <span className="text-ink-faint">├</span> {skill}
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
