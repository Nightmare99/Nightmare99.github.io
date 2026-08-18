import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useScrollStore, SECTION_ORDER, type SectionId } from "@/lib/scrollStore"

const navItems: { id: SectionId; label: string; route: string }[] = [
  { id: "home", label: "Home", route: "/" },
  { id: "experience", label: "Experience", route: "/experience" },
  { id: "projects", label: "Projects", route: "/projects" },
  { id: "skills", label: "Skills", route: "/skills" },
  { id: "education", label: "Education", route: "/education" },
  { id: "achievements", label: "Achievements", route: "/achievements" },
  { id: "contact", label: "Contact", route: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const activeSection = useScrollStore((s) => s.activeSection)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const activeRoute = navItems.find((n) => n.id === activeSection)?.route ?? "/"
  const activeIndex = SECTION_ORDER.indexOf(activeSection)

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b-2 transition-colors duration-300",
          isScrolled
            ? "border-void-line bg-void"
            : "border-void-line bg-void/0"
        )}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex h-14 items-center justify-between">
            <button
              onClick={() => scrollToSection("home")}
              className="group flex items-center gap-2.5 font-mono text-sm text-ink"
            >
              <span className="status-dot text-signal-lime" />
              <span className="font-bold tracking-tight">vishal.kumar</span>
              <span className="hidden text-ink-faint sm:inline">
                {activeRoute}
              </span>
            </button>

            {/* Desktop-only extras: SystemRail (lg+) already covers section nav */}
            <div className="hidden items-center gap-4 lg:flex">
              <a
                href="https://nightmare99.github.io/blog/"
                className="flex items-center gap-1 font-mono text-[0.8rem] font-semibold tracking-tight text-ink-muted transition-colors hover:text-signal-lime"
              >
                blog
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <span className="h-4 w-0.5 bg-void-line" />
              <div className="flex items-center gap-2 font-mono text-xs text-ink-faint">
                <span>node</span>
                <span className="text-signal-lime">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span>/</span>
                <span>{String(SECTION_ORDER.length).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Menu Button — covers mobile and the md..lg gap where SystemRail is hidden */}
            <button
              className="text-ink lg:hidden"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-14 left-0 right-0 z-40 border-b-2 border-void-line bg-void lg:hidden"
          >
            <div className="container mx-auto flex flex-col gap-1 px-4 py-4">
              {navItems.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 text-left font-mono text-sm font-semibold",
                    activeSection === item.id
                      ? "bg-signal-lime text-void"
                      : "text-ink-muted"
                  )}
                >
                  <span className={activeSection === item.id ? "text-void/60" : "text-ink-faint"}>
                    {String(i).padStart(2, "0")}
                  </span>
                  {item.label}
                </button>
              ))}
              <a
                href="https://nightmare99.github.io/blog/"
                className="mt-1 flex items-center gap-2 border-t-2 border-void-line px-3 pt-4 pb-2 text-left font-mono text-sm text-ink-muted"
              >
                blog
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
