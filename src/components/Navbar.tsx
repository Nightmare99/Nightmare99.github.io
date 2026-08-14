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
          "fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300",
          isScrolled
            ? "border-void-line bg-void/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex h-14 items-center justify-between">
            <button
              onClick={() => scrollToSection("home")}
              className="group flex items-center gap-2.5 font-mono text-sm text-ink"
            >
              <span className="status-dot text-signal-teal" />
              <span className="font-semibold tracking-tight">vishal.kumar</span>
              <span className="hidden text-ink-faint sm:inline">
                {activeRoute}
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "relative px-3 py-2 font-mono text-[0.8rem] tracking-tight transition-colors",
                    activeSection === item.id
                      ? "text-signal-teal"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  <span className="mr-1.5 text-ink-faint">
                    {String(i).padStart(2, "0")}
                  </span>
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-px h-px bg-signal-teal"
                    />
                  )}
                </button>
              ))}
              <span className="mx-1 h-4 w-px bg-void-line" />
              <a
                href="https://nightmare99.github.io/blog/"
                className="flex items-center gap-1 px-3 py-2 font-mono text-[0.8rem] tracking-tight text-ink-muted transition-colors hover:text-signal-teal"
              >
                blog
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* progress readout */}
            <div className="hidden items-center gap-2 font-mono text-xs text-ink-faint lg:flex">
              <span>node</span>
              <span className="text-signal-teal">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span>/</span>
              <span>{String(SECTION_ORDER.length).padStart(2, "0")}</span>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="text-ink md:hidden"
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
            className="fixed top-14 left-0 right-0 z-40 border-b border-void-line bg-void/97 backdrop-blur-md md:hidden"
          >
            <div className="container mx-auto flex flex-col gap-1 px-4 py-4">
              {navItems.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-sm px-3 py-3 text-left font-mono text-sm",
                    activeSection === item.id
                      ? "bg-white/5 text-signal-teal"
                      : "text-ink-muted"
                  )}
                >
                  <span className="text-ink-faint">{String(i).padStart(2, "0")}</span>
                  {item.label}
                </button>
              ))}
              <a
                href="https://nightmare99.github.io/blog/"
                className="mt-1 flex items-center gap-2 rounded-sm border-t border-void-line px-3 pt-4 pb-2 text-left font-mono text-sm text-ink-muted"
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
