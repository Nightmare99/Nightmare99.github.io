import { SECTION_ORDER, useScrollStore, type SectionId } from '@/lib/scrollStore'

const LABELS: Record<SectionId, string> = {
  home: 'Home',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  education: 'Education',
  achievements: 'Awards',
  contact: 'Contact',
}

export function SectionSidebar() {
  const active = useScrollStore((s) => s.activeSection)

  return (
    <aside
      aria-label="Section map"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-0.5 2xl:flex"
    >
      {SECTION_ORDER.map((id) => {
        const isCurrent = active === id
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={LABELS[id]}
            aria-current={isCurrent ? 'location' : undefined}
            className="system-rail-link group"
          >
            <span className="system-rail-bar" />
            <span
              className={`font-mono-meta rounded px-2 py-0.5 transition-opacity duration-150 ${
                isCurrent
                  ? 'bg-[#050709]/85 text-[#52efd3] opacity-100'
                  : 'bg-[#050709]/85 text-[#b4bfc7] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            >
              {LABELS[id]}
            </span>
          </a>
        )
      })}
    </aside>
  )
}
