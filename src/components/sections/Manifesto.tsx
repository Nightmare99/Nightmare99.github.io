import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { getProfile } from '@/services/portfolioService'
import { fallbackProfile } from '@/data/fallbacks'

function RevealWord({
  word,
  index,
  total,
  progress,
  isAccent,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
  isAccent: boolean
}) {
  const start = (index / total) * 0.72
  const end = Math.min(1, start + 0.16)
  const opacity = useTransform(progress, [start, end], [0.22, 1])

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        isAccent ? 'font-serif-accent text-[1.09em] text-[#52efd3]' : 'text-[#f2f5f6]'
      }`}
    >
      {word}
    </motion.span>
  )
}

/**
 * Scroll-linked word-by-word manifesto fill, sourced from Firebase `portfolio/profile`.
 */
export function Manifesto() {
  const profile = usePortfolioData(getProfile, fallbackProfile)
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.38'],
  })

  const statement = profile.manifesto ?? fallbackProfile.manifesto ?? ''
  const highlights = new Set(
    (profile.manifestoHighlights ?? fallbackProfile.manifestoHighlights ?? []).map((w) =>
      w.toLowerCase()
    )
  )
  const sub = profile.manifestoSub ?? fallbackProfile.manifestoSub ?? ''
  const closer = profile.manifestoCloser ?? fallbackProfile.manifestoCloser ?? ''
  const words = statement.split(/\s+/).filter(Boolean)

  return (
    <section
      aria-label="Engineering philosophy"
      className="relative z-10 border-b border-white/[0.09] bg-[#050709]"
    >
      <div className="border-b border-white/[0.07]">
        <div className="container-map flex items-center justify-between py-4">
          <span className="font-mono-meta text-white/45">
            EST. <span className="text-[#f2f5f6]">2021</span>
          </span>
          <span className="font-mono-meta hidden text-[#52efd3]/80 sm:inline">
            {profile.title}
          </span>
          <span className="font-mono-meta text-white/45">BUILT IN CHENNAI</span>
        </div>
      </div>

      <div ref={containerRef} className="container-map py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[960px]">
          <p className="text-[clamp(1.65rem,3.6vw,3.3rem)] font-medium leading-[1.2] tracking-[-0.032em]">
            {words.map((word, i) => {
              const normalized = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase()
              const isAccent = highlights.has(normalized)
              return reduced ? (
                <span
                  key={`${word}-${i}`}
                  className={`mr-[0.26em] inline-block ${
                    isAccent
                      ? 'font-serif-accent text-[1.09em] text-[#52efd3]'
                      : 'text-[#f2f5f6]'
                  }`}
                >
                  {word}
                </span>
              ) : (
                <RevealWord
                  key={`${word}-${i}`}
                  word={word}
                  index={i}
                  total={words.length}
                  progress={scrollYProgress}
                  isAccent={isAccent}
                />
              )
            })}
          </p>

          {(sub || closer) && (
            <p className="mt-10 max-w-xl text-[16px] leading-relaxed text-[#8d9ba5] sm:mt-14 sm:text-[18px]">
              {sub}{' '}
              {closer && (
                <em className="font-serif-accent text-[1.14em] text-[#d9e4ea]">
                  {closer}
                </em>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
