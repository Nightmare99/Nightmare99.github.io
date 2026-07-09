import { useEffect } from 'react'
import { useScrollStore, SECTION_ORDER, type SectionId } from '@/lib/scrollStore'

/**
 * Observes all top-level section elements and updates the global store with
 * whichever is most visible. Used for nav highlighting and to pulse the
 * matching node in the 3D scene.
 */
export function useActiveSection() {
  useEffect(() => {
    const setActiveSection = useScrollStore.getState().setActiveSection
    const elements = SECTION_ORDER
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId)
        }
      },
      { threshold: [0.2, 0.35, 0.5, 0.65, 0.8], rootMargin: '-10% 0px -10% 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
