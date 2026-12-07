import { motion } from 'framer-motion'
import ShinyText from '@/components/reactbits/ShinyText'
import GradientText from '@/components/reactbits/GradientText'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  accentTitle?: string
  description?: string
  align?: 'left' | 'center'
  accent?: 'lime' | 'cyan' | 'pink'
}

const INDEX_STYLES = {
  lime: 'bg-signal-lime text-void',
  cyan: 'bg-signal-cyan text-void',
  pink: 'bg-signal-pink text-void',
}

const GRADIENT_PALETTES = {
  lime: ['#CCFF00', '#00F0FF', '#CCFF00'],
  cyan: ['#00F0FF', '#CCFF00', '#00F0FF'],
  pink: ['#FF2E9B', '#CCFF00', '#00F0FF', '#FF2E9B'],
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentTitle,
  description,
  align = 'left',
  accent = 'lime',
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto mb-12 max-w-2xl text-center md:mb-14' : 'mb-12 max-w-2xl md:mb-14'}
    >
      <div
        className={`mb-5 inline-flex items-center border-2 border-void-line bg-void-surface/95 shadow-brutal-sm ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span
          className={`px-2.5 py-1 font-mono text-xs font-bold tracking-wider ${INDEX_STYLES[accent]}`}
        >
          {index}
        </span>
        <span className="px-3.5 py-1">
          <ShinyText
            text={eyebrow}
            color="#B5AFA6"
            shineColor="#F5F1E8"
            speed={3}
            className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em]"
          />
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
        <span>{title}</span>
        {accentTitle && (
          <>
            {' '}
            <GradientText
              colors={GRADIENT_PALETTES[accent]}
              animationSpeed={5.5}
              className="inline font-display font-bold"
            >
              {accentTitle}
            </GradientText>
          </>
        )}
      </h2>

      {description && (
        <p className="mt-4 font-mono text-sm leading-relaxed text-ink-muted md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  )
}
