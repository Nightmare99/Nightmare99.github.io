import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SECTION_ORDER, useScrollStore, type SectionId } from '@/lib/scrollStore'

const NAV_LABELS: Record<SectionId, string> = {
  home: 'Home',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  education: 'Education',
  achievements: 'Awards',
  contact: 'Contact',
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const active = useScrollStore((s) => s.activeSection)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024 && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <nav
          aria-label="Primary"
          className="container-map flex items-center justify-between gap-4"
        >
          {/* Left: Monogram mark */}
          <a
            href="#home"
            aria-label="Vishal Kumar — Home"
            onClick={() => setOpen(false)}
            className="liquid-glass pressable grid h-11 w-11 place-items-center rounded-full"
          >
            <img src="/favicon.svg" alt="" width="24" height="18" className="h-[17px] w-auto" />
          </a>

          {/* Center: Liquid-glass floating pill nav (desktop) */}
          <div className="liquid-glass hidden items-center gap-0.5 rounded-full p-1.5 lg:flex">
            {SECTION_ORDER.map((id) => {
              const isActive = active === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 xl:px-4 ${
                    isActive ? 'text-[#f2f5f6]' : 'text-[#9aa7b0] hover:text-[#f2f5f6]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.11]"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{NAV_LABELS[id]}</span>
                </a>
              )
            })}
          </div>

          {/* Right: Blog CTA + Mobile burger */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://nightmare99.github.io/blog/"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost group !min-h-[42px] !px-4 !text-[13px]"
            >
              <span>Blog</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-[#52efd3] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => setOpen((v) => !v)}
              className="liquid-glass pressable grid h-11 w-11 place-items-center rounded-full text-[#f2f5f6] lg:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen frosted navigation drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050709]/92 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
            data-lenis-prevent
          >
            <div className="flex flex-col gap-1">
              {SECTION_ORDER.map((id, idx) => {
                const isActive = active === id
                return (
                  <motion.a
                    key={id}
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: reduced ? 0 : idx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`flex min-h-[54px] items-center justify-between border-b border-white/[0.08] text-[26px] font-medium tracking-[-0.03em] transition-colors ${
                      isActive ? 'text-[#52efd3]' : 'text-[#f2f5f6]'
                    }`}
                  >
                    <span>{NAV_LABELS[id]}</span>
                    <span className="font-mono-meta text-white/35">
                      0{idx + 1}
                    </span>
                  </motion.a>
                )
              })}
            </div>

            <div className="flex items-center justify-between pt-6 text-sm text-[#8d99a3]">
              <span>Chennai, India</span>
              <a
                href="mailto:vishal.s.kumar99@gmail.com"
                onClick={() => setOpen(false)}
                className="text-[#52efd3]"
              >
                vishal.s.kumar99@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
