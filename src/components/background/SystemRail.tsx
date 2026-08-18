import { cn } from "@/lib/utils"
import { useScrollStore, type SectionId } from "@/lib/scrollStore"

interface RailNode {
  id: SectionId
  route: string
  label: string
  textClass: string
  bgClass: string
}

// Colors mirror each section's own accent (see SectionHeading `accent` prop
// in each section file) so the rail marker matches what you land on.
const NODES: RailNode[] = [
  { id: "home", route: "/", label: "Home", textClass: "text-signal-cyan", bgClass: "bg-signal-cyan" },
  { id: "experience", route: "/experience", label: "Experience", textClass: "text-signal-cyan", bgClass: "bg-signal-cyan" },
  { id: "projects", route: "/projects", label: "Projects", textClass: "text-signal-pink", bgClass: "bg-signal-pink" },
  { id: "skills", route: "/skills", label: "Skills", textClass: "text-signal-pink", bgClass: "bg-signal-pink" },
  { id: "education", route: "/education", label: "Education", textClass: "text-signal-cyan", bgClass: "bg-signal-cyan" },
  { id: "achievements", route: "/achievements", label: "Achievements", textClass: "text-signal-pink", bgClass: "bg-signal-pink" },
  { id: "contact", route: "/contact", label: "Contact", textClass: "text-signal-cyan", bgClass: "bg-signal-cyan" },
]

/**
 * Fixed vertical "system map" reduced to its essentials: a schematic rail of
 * section markers with a connecting trace. Doubles as quick navigation.
 * Hidden below lg — there isn't enough side gutter for it on narrower pages.
 */
export function SystemRail() {
  const activeSection = useScrollStore((s) => s.activeSection)

  const scrollTo = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end lg:flex"
      aria-label="Section map"
    >
      {NODES.map((node, i) => {
        const isActive = activeSection === node.id
        return (
          <div key={node.id} className="flex flex-col items-end">
            <button
              onClick={() => scrollTo(node.id)}
              className="group flex items-center gap-3 py-1.5"
              aria-label={`Go to ${node.label}`}
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={cn(
                  "font-mono text-[0.65rem] uppercase tracking-wide transition-opacity duration-200",
                  isActive
                    ? cn("opacity-100 font-semibold", node.textClass)
                    : "text-ink-faint opacity-0 group-hover:opacity-100"
                )}
              >
                {node.route}
              </span>
              <span
                className={cn(
                  "h-2.5 w-2.5 flex-shrink-0 border-2 border-void-line transition-colors",
                  isActive ? node.bgClass : "bg-void-raised group-hover:bg-ink-faint"
                )}
              />
            </button>
            {i < NODES.length - 1 && <span className="h-5 w-0.5 bg-void-line" />}
          </div>
        )
      })}
    </nav>
  )
}
