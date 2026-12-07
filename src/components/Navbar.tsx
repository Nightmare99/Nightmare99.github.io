import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Magnet from '@/components/reactbits/Magnet'
import { useScrollStore, type SectionId } from '@/lib/scrollStore'
import { cn } from '@/lib/utils'

const navItems: { id: SectionId; label: string; route: string }[] = [
  { id: 'home', label: 'Home', route: '/' },
  { id: 'experience', label: 'Experience', route: '/experience' },
  { id: 'projects', label: 'Projects', route: '/projects' },
  { id: 'skills', label: 'Skills', route: '/skills' },
  { id: 'education', label: 'Education', route: '/education' },
  { id: 'achievements', label: 'Awards', route: '/achievements' },
  { id: 'contact', label: 'Contact', route: '/contact' },
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const activeSection = useScrollStore((s) => s.activeSection)

  const scrollToSection = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto flex max-w-6xl items-stretch justify-between border-2 border-void-line bg-void-surface/95 shadow-brutal-sm backdrop-blur-xl"
        >
          {/* Left: Perfectly aligned square brutalist VK logo + wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-3 border-r-2 border-void-line px-3.5 py-2.5 text-left transition-colors hover:bg-void-raised focus-visible:outline-none"
            aria-label="Back to top"
          >
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center border-2 border-void-line bg-signal-lime font-mono text-xs font-extrabold leading-none tracking-tight text-void transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
              VK
            </span>
            <span className="hidden font-mono text-xs font-bold tracking-tight text-ink sm:inline">
              vishal.kumar
            </span>
          </button>

          {/* Center: Desktop sharp neo-brutalist nav segments */}
          <div className="hidden flex-1 items-stretch justify-center lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative flex items-center justify-center px-3.5 font-mono text-xs font-semibold tracking-tight transition-colors xl:px-4',
                    isActive
                      ? 'text-void'
                      : 'text-ink-muted hover:bg-void-raised/80 hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="brutal-nav-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-y-0 inset-x-0 z-0 bg-signal-lime"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right: Blog CTA + Mobile Menu Toggle */}
          <div className="flex items-stretch">
            <div className="hidden border-l-2 border-void-line bg-void-raised sm:flex sm:items-stretch">
              <Magnet
                padding={24}
                magnetStrength={3.5}
                scale={1.01}
                style={{ display: 'flex' }}
                wrapperClassName="h-full items-stretch"
                innerClassName="flex h-full items-stretch"
              >
                <a
                  href="https://nightmare99.github.io/blog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center gap-1.5 bg-void-raised px-4 font-mono text-xs font-bold leading-none text-ink transition-colors hover:bg-signal-cyan hover:text-void"
                >
                  <span>blog</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnet>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex items-center justify-center border-l-2 border-void-line bg-void-raised px-3.5 text-ink transition-colors hover:bg-signal-lime hover:text-void lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Neo-Brutalist Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-4 top-[4.5rem] z-40 border-2 border-void-line bg-void-surface/95 shadow-brutal backdrop-blur-xl md:inset-x-8 lg:hidden"
          >
            <div className="divide-y divide-void-line/20">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      'flex w-full items-center justify-between px-4 py-3 text-left font-mono text-xs font-semibold transition-colors',
                      isActive
                        ? 'bg-signal-lime text-void'
                        : 'text-ink-muted hover:bg-void-raised hover:text-ink'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className={isActive ? 'text-void/70' : 'text-ink-faint'}>
                        {String(idx).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span className={isActive ? 'text-void/70' : 'text-ink-faint'}>
                      {item.route}
                    </span>
                  </button>
                )
              })}
              <a
                href="https://nightmare99.github.io/blog/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between bg-void-raised px-4 py-3 font-mono text-xs font-bold text-signal-cyan sm:hidden"
              >
                <span>blog</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
