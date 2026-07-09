import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { GraduationCap, CheckCircle2 } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { getEducation } from "@/services/portfolioService"
import type { Education as EducationType } from "@/types/portfolio"

const fallbackEducation: EducationType[] = [
  {
    degree: "Master of Technology",
    field: "Software Engineering",
    institution: "BITS Pilani, IND",
    period: "July 2022 – May 2024",
    cgpa: "8.40",
    order: 1,
  },
  {
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "Vellore Institute of Technology, IND",
    period: "July 2017 – May 2021",
    cgpa: "9.13",
    order: 2,
  },
]

export function Education() {
  const [education, setEducation] = useState<EducationType[]>(fallbackEducation)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getEducation()
        if (data && data.length > 0) setEducation(data)
      } catch (error) {
        console.error("Failed to fetch education:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="education" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="04"
          route="/build-log"
          title="Build log"
          description={loading ? "fetching build history..." : "Every build in this pipeline passed."}
          accent="text-signal-teal"
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="panel panel-hover flex items-start gap-4 p-5"
            >
              <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-sm border border-signal-teal/30 bg-signal-teal/10 text-signal-teal">
                <CheckCircle2 className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    <GraduationCap className="h-4 w-4 text-ink-faint" />
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs text-signal-teal">build passed</span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{edu.field}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-faint">
                  <span>{edu.institution}</span>
                  <span>{edu.period}</span>
                  <span className="text-signal-teal">score: {edu.cgpa}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
