import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { getWritingPosts } from '@/services/portfolioService'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackWritingPosts } from '@/data/fallbacks'

export function Writing() {
  const posts = usePortfolioData(getWritingPosts, fallbackWritingPosts)
  const reduced = useReducedMotion()

  return (
    <section
      id="writing"
      className="relative z-10 border-b border-white/[0.09] py-20 sm:py-28 lg:py-32"
    >
      <div className="container-map">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="06"
            eyebrow="Journal"
            title="Selected"
            italicAccent="writing"
          />

          <a
            href="https://nightmare99.github.io/blog/"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost group self-start sm:self-auto"
          >
            <span>All essays</span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="text-[#52efd3] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {posts.map((post, idx) => (
            <motion.a
              key={post.slug}
              href={post.url || `https://nightmare99.github.io/blog/${post.slug}`}
              target="_blank"
              rel="noreferrer"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="map-panel pressable group flex flex-col justify-between p-6 transition-colors duration-200 hover:border-[#52efd3]/40 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-meta text-[#52efd3]">
                  {post.category}
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-[#f2f5f6] transition-all duration-200 group-hover:border-[#52efd3]/60 group-hover:bg-[#52efd3] group-hover:text-[#05100e]"
                >
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <h3 className="mt-8 text-[clamp(1.35rem,2.3vw,1.95rem)] font-medium leading-[1.16] tracking-[-0.03em] text-[#f2f5f6] transition-colors group-hover:text-white">
                {post.title}
              </h3>

              <span className="font-mono-meta mt-7 inline-block text-white/45 transition-colors group-hover:text-[#52efd3]">
                Read essay
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
