import LineSidebar from '@/components/reactbits/LineSidebar'
import { SECTION_ORDER, useScrollStore, type SectionId } from '@/lib/scrollStore'

const SECTION_LABELS: Record<SectionId, string> = {
  home: 'Home',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  education: 'Education',
  achievements: 'Awards',
  contact: 'Contact',
}

/**
 * Scroll-synced cursor-proximity navigation sidebar powered by React Bits LineSidebar.
 * Displayed on extra-large screens along the left margin.
 */
export function SectionSidebar() {
  const activeSection = useScrollStore((s) => s.activeSection)
  const activeIdx = Math.max(0, SECTION_ORDER.indexOf(activeSection))

  const handleSelect = (index: number) => {
    const id = SECTION_ORDER[index]
    if (!id) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <aside
      aria-label="Section map"
      className="pointer-events-auto fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
    >
      <LineSidebar
        items={SECTION_ORDER.map((id) => SECTION_LABELS[id])}
        accentColor="#CCFF00"
        textColor="rgba(245, 241, 232, 0.52)"
        markerColor="rgba(245, 241, 232, 0.45)"
        showIndex={true}
        showMarker={true}
        proximityRadius={90}
        maxShift={16}
        falloff="smooth"
        markerLength={26}
        markerGap={8}
        tickScale={0.45}
        itemGap={16}
        fontSize={0.78}
        defaultActive={activeIdx}
        onItemClick={handleSelect}
        className="font-mono"
      />
    </aside>
  )
}
