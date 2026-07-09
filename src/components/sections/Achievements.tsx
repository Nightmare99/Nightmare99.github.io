import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { PanelHeader } from "@/components/ui/panel-header"
import { SectionHeading } from "@/components/ui/section-heading"
import { getAchievements } from "@/services/portfolioService"
import { getIcon } from "@/lib/iconMap"
import type { Achievement as AchievementType } from "@/types/portfolio"

const fallbackAchievements: AchievementType[] = [
  {
    icon: "Trophy",
    title: "Bravo Award",
    description: "Org-wide recognition for outstanding work",
    organization: "Walmart Global Tech",
    date: "Aug '25",
    color: "from-blue-600 to-pink-600",
    order: 1,
  },
  {
    icon: "Rocket",
    title: "Disruptor Award",
    description: "Recognition for exemplary innovation",
    organization: "Walmart Global Tech",
    date: "Mar '25",
    color: "from-blue-600 to-pink-600",
    order: 2,
  },
  {
    icon: "Award",
    title: "HackFest 2024 Winner",
    description: "Organization-wide hackathon",
    organization: "NielsenIQ",
    date: "Apr '24",
    color: "from-blue-600 to-pink-600",
    order: 3,
  },
  {
    icon: "Zap",
    title: "HackFest 2023 Winner",
    description: "Organization-wide hackathon",
    organization: "NielsenIQ",
    date: "Oct '23",
    color: "from-blue-600 to-pink-600",
    order: 4,
  },
]

export function Achievements() {
  const [achievements, setAchievements] = useState<AchievementType[]>(fallbackAchievements)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAchievements()
        if (data && data.length > 0) setAchievements(data)
      } catch (error) {
        console.error("Failed to fetch achievements:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="achievements" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="05"
          route="/events"
          title="Event stream"
          description="Notable events emitted onto the timeline, most recent first."
          accent="text-signal-rose"
        />

        <div className="panel mx-auto max-w-4xl">
          <PanelHeader path="GET /events?tail=4" status={loading ? "202 fetching" : "200 OK"} />
          <div className="divide-y divide-void-line">
            {achievements.map((achievement, index) => {
              const Icon = getIcon(achievement.icon)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="flex items-center gap-4 p-5 font-mono text-sm"
                >
                  <span className="hidden text-xs text-ink-faint sm:inline">{achievement.date}</span>
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm border border-signal-rose/30 bg-signal-rose/10 text-signal-rose">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-ink">
                      <span className="text-signal-rose">event.emit</span>(
                      <span className="text-ink">"{achievement.title}"</span>)
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {achievement.description} — {achievement.organization}
                    </p>
                  </div>
                  <span className="ml-auto flex-shrink-0 text-xs text-signal-teal sm:hidden">
                    {achievement.date}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
