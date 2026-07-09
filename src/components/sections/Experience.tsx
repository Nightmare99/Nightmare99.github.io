import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { PanelHeader } from "@/components/ui/panel-header"
import { SectionHeading } from "@/components/ui/section-heading"
import { getExperiences } from "@/services/portfolioService"
import { parsePeriod, formatDuration } from "@/lib/period"
import type { Experience as ExperienceType } from "@/types/portfolio"

// Fallback data in case Firestore is unavailable
const fallbackExperiences: ExperienceType[] = [
  {
    title: "Software Engineer 3",
    company: "Walmart Global Tech",
    location: "Chennai, IND",
    period: "Feb 2025 – Present",
    achievements: [
      "Developed a full-stack web application Prudence to detect insurance claim frauds using AI Agents (Pydantic AI), improving detection speed by 60%",
      "Built a web-based report generation tool RAP to create insightful dashboards with AI chatbot support, used by 1000+ internal users",
      "Wrote Functional and E2E tests using Playwright, achieving 75% overall test coverage",
    ],
    order: 1,
  },
  {
    title: "Mid-level Software Engineer",
    company: "NielsenIQ",
    location: "Chennai, IND",
    period: "Jan 2021 – Jan 2025",
    achievements: [
      "Minerva Engine – Developed a multi-AI capable web framework (REST API) to integrate GenAI experiences with OGRDS search apps using Java and FastAPI (Python)",
      "OmniSearch – Built a full-stack internal search platform using Angular + Spring Boot, improving operations performance by 75%",
      "Led redesign of RD Cross Coding UI using Angular, MongoDB, and Java",
      "Authored JUnit tests to help achieve 75% coverage in legacy systems",
      "Resolved log4j vulnerabilities, ensuring 100% compliance with updated security standards",
      "Migrated internal DB from Couchbase → MongoDB, cutting cloud costs by 10%",
    ],
    order: 2,
  },
]

const BAR_COLORS = ["bg-signal-teal", "bg-signal-blue", "bg-signal-violet", "bg-signal-amber"]

export function Experience() {
  const [experiences, setExperiences] = useState<ExperienceType[]>(fallbackExperiences)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getExperiences()
        if (data && data.length > 0) setExperiences(data)
      } catch (error) {
        console.error("Failed to fetch experiences:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Compute relative durations for the waterfall bars (longest tenure = full width).
  const parsed = experiences.map((exp) => parsePeriod(exp.period))
  const maxMonths = Math.max(...parsed.map((p) => p.months), 1)

  return (
    <section id="experience" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="01"
          route="/experience"
          title="Runtime history"
          description="A trace of roles executed in production, longest-running span first."
        />

        <div className="panel mx-auto max-w-4xl">
          <PanelHeader path="GET /experience" status={loading ? "202 fetching" : "200 OK"} />

          <div className="divide-y divide-void-line">
            {experiences.map((exp, index) => {
              const { months, isPresent } = parsed[index]
              const widthPct = Math.max(8, (months / maxMonths) * 100)
              const barColor = BAR_COLORS[index % BAR_COLORS.length]

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="p-6 md:p-8"
                >
                  <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{exp.title}</h3>
                      <p className="font-mono text-sm text-signal-teal">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-ink-faint">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Waterfall duration bar */}
                  <div className="mb-5 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-void-line">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: index * 0.08 + 0.15, ease: "easeOut" }}
                        className={`h-full rounded-full ${barColor} ${isPresent ? "animate-pulse" : ""}`}
                      />
                    </div>
                    <span className="whitespace-nowrap font-mono text-xs text-ink-faint">
                      {formatDuration(months)}
                      {isPresent && <span className="ml-1 text-signal-teal">● live</span>}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                        <span className="mt-1 font-mono text-signal-teal/70">›</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
