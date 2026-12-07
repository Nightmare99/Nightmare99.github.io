import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Building2 } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import BorderGlow from '@/components/reactbits/BorderGlow'
import Counter from '@/components/reactbits/Counter'
import GlareHover from '@/components/reactbits/GlareHover'
import { getEducation } from '@/services/portfolioService'
import type { Education as EducationType } from '@/types/portfolio'

const fallbackEducation: EducationType[] = [
  {
    degree: 'Master of Technology',
    field: 'Software Engineering',
    institution: 'BITS Pilani, IND',
    period: 'July 2022 – May 2024',
    cgpa: '8.40',
    order: 1,
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'Vellore Institute of Technology, IND',
    period: 'July 2017 – May 2021',
    cgpa: '9.13',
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
        console.error('Failed to fetch education:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="education" className="relative py-24 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow={loading ? 'syncing /build-log' : '/build-log'}
          title="Build"
          accentTitle="log"
          description="Postgraduate and undergraduate credentials — every build passed."
          accent="cyan"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {education.map((edu, index) => {
            const numericCgpa = Number.parseFloat(edu.cgpa)
            const isValidNumber = !Number.isNaN(numericCgpa)
            const isFirst = index === 0

            return (
              <motion.div
                key={`${edu.institution}-${index}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <BorderGlow
                  backgroundColor="rgba(21, 21, 24, 0.9)"
                  colors={
                    isFirst
                      ? ['#00F0FF', '#CCFF00', '#FF2E9B']
                      : ['#CCFF00', '#FF2E9B', '#00F0FF']
                  }
                  glowColor={isFirst ? '184 100 50' : '72 100 50'}
                  borderRadius={2}
                  glowRadius={26}
                  glowIntensity={0.65}
                  className="h-full !border-2 !border-void-line shadow-brutal backdrop-blur-xl"
                >
                  <div className="flex h-full flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <div
                          className={`flex h-11 w-11 items-center justify-center border-2 border-void-line text-void ${
                            isFirst ? 'bg-signal-cyan' : 'bg-signal-lime'
                          }`}
                        >
                          <GraduationCap className="h-5 w-5" />
                        </div>

                        <GlareHover
                          width="auto"
                          height="auto"
                          background="#1C1C20"
                          borderRadius="2px"
                          borderColor="#F5F1E8"
                          glareColor={isFirst ? '#00F0FF' : '#CCFF00'}
                          glareOpacity={0.4}
                          className="!border-2 px-4 py-2 shadow-brutal-sm"
                        >
                          <div className="flex flex-col items-end">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-faint">
                              CGPA
                            </span>
                            {isValidNumber ? (
                              <Counter
                                value={numericCgpa}
                                decimals={2}
                                fontSize="1.45rem"
                                fontWeight={700}
                                textColor={isFirst ? '#00F0FF' : '#CCFF00'}
                                className="font-mono"
                              />
                            ) : (
                              <span className="font-mono text-xl font-bold text-signal-cyan">
                                {edu.cgpa}
                              </span>
                            )}
                          </div>
                        </GlareHover>
                      </div>

                      <div className="mb-1 flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase text-signal-cyan">
                        <span className="status-blip text-signal-cyan" />
                        build passed
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-ink md:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 font-mono text-sm text-ink-muted">{edu.field}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t-2 border-void-line/20 pt-5 font-mono text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5 text-ink">
                        <Building2 className="h-3.5 w-3.5 text-signal-lime" />
                        {edu.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-signal-cyan" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </BorderGlow>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
