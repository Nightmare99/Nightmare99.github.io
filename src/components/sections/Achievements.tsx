import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import PixelCard from '@/components/reactbits/PixelCard'
import { getAchievements } from '@/services/portfolioService'
import { getIcon } from '@/lib/iconMap'
import type { Achievement as AchievementType } from '@/types/portfolio'

const fallbackAchievements: AchievementType[] = [
  {
    icon: 'Trophy',
    title: 'Bravo Award',
    description: 'Org-wide recognition for outstanding work',
    organization: 'Walmart Global Tech',
    date: "Aug '25",
    color: 'from-blue-600 to-pink-600',
    order: 1,
  },
  {
    icon: 'Rocket',
    title: 'Disruptor Award',
    description: 'Recognition for exemplary innovation',
    organization: 'Walmart Global Tech',
    date: "Mar '25",
    color: 'from-blue-600 to-pink-600',
    order: 2,
  },
  {
    icon: 'Award',
    title: 'HackFest 2024 Winner',
    description: 'Organization-wide hackathon',
    organization: 'NielsenIQ',
    date: "Apr '24",
    color: 'from-blue-600 to-pink-600',
    order: 3,
  },
  {
    icon: 'Zap',
    title: 'HackFest 2023 Winner',
    description: 'Organization-wide hackathon',
    organization: 'NielsenIQ',
    date: "Oct '23",
    color: 'from-blue-600 to-pink-600',
    order: 4,
  },
]

const CARD_PALETTES = [
  {
    colors: '#e8ff8a,#CCFF00,#88aa00',
    glow: '#CCFF00',
    iconClass: 'bg-signal-lime text-void',
    badgeClass: 'border-signal-lime bg-void-raised text-signal-lime',
    hoverClass: 'brutal-panel-hover',
  },
  {
    colors: '#ff99cc,#FF2E9B,#a81462',
    glow: '#FF2E9B',
    iconClass: 'bg-signal-pink text-void',
    badgeClass: 'border-signal-pink bg-void-raised text-signal-pink',
    hoverClass: 'brutal-panel-pink',
  },
  {
    colors: '#99f9ff,#00F0FF,#008fa0',
    glow: '#00F0FF',
    iconClass: 'bg-signal-cyan text-void',
    badgeClass: 'border-signal-cyan bg-void-raised text-signal-cyan',
    hoverClass: 'brutal-panel-cyan',
  },
  {
    colors: '#ffffff,#F5F1E8,#CCFF00',
    glow: '#CCFF00',
    iconClass: 'bg-signal-lime text-void',
    badgeClass: 'border-void-line bg-void-raised text-ink',
    hoverClass: 'brutal-panel-hover',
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
        console.error('Failed to fetch achievements:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="achievements" className="relative py-24 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow={loading ? 'syncing /events' : '/events'}
          title="Awards &"
          accentTitle="milestones"
          description="Notable recognition emitted onto the timeline — hover each card to ignite its pixel field."
          accent="pink"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
          {achievements.map((achievement, index) => {
            const Icon = getIcon(achievement.icon)
            const palette = CARD_PALETTES[index % CARD_PALETTES.length]

            return (
              <motion.div
                key={`${achievement.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <PixelCard
                  colors={palette.colors}
                  glowColor={palette.glow}
                  gap={7}
                  speed={36}
                  pixelSize={2}
                  origin="pointer"
                  opacity={0.72}
                  glow={0.5}
                  radius={2}
                  theme="dark"
                  className={`!h-full !w-full min-h-[205px] !aspect-auto !border-2 !border-void-line !bg-void-surface/92 shadow-brutal backdrop-blur-xl ${palette.hoverClass}`}
                >
                  <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center border-2 border-void-line ${palette.iconClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`border px-3 py-1 font-mono text-[0.7rem] font-bold ${palette.badgeClass}`}
                      >
                        {achievement.date}
                      </span>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-display text-xl font-bold text-ink drop-shadow-[0_2px_10px_rgba(14,14,16,0.9)]">
                        {achievement.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-muted drop-shadow-[0_1px_6px_rgba(14,14,16,0.9)]">
                        {achievement.description}
                      </p>
                      <p className="mt-2 font-mono text-xs text-ink-faint">
                        {achievement.organization}
                      </p>
                    </div>
                  </div>
                </PixelCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
