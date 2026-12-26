import { motion, useReducedMotion } from 'framer-motion'

interface SectionHeadingProps {
  index?: string
  eyebrow?: string
  title: string
  italicAccent?: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  italicAccent,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}
    >
      {(index || eyebrow) && (
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          {index && (
            <span className="font-mono-meta text-[#52efd3]">[{index}]</span>
          )}
          <span className="h-px w-8 bg-white/15" aria-hidden="true" />
          {eyebrow && (
            <span className="font-mono-meta text-[#8e9aa4]">{eyebrow}</span>
          )}
        </div>
      )}

      <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#f2f5f6]">
        {title}{' '}
        {italicAccent && (
          <em className="font-serif-accent font-normal text-[#96a6b0]">
            {italicAccent}
          </em>
        )}
      </h2>

      {description && (
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#96a3ad] md:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
