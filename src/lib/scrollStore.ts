import { create } from 'zustand'

export type SectionId =
  | 'home'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'achievements'
  | 'contact'

export const SECTION_ORDER: SectionId[] = [
  'home',
  'experience',
  'projects',
  'skills',
  'education',
  'achievements',
  'contact',
]

interface ScrollState {
  /** Overall scroll progress through the document, 0..1 */
  progress: number
  /** Currently active section (largest viewport intersection) */
  activeSection: SectionId
  setProgress: (p: number) => void
  setActiveSection: (s: SectionId) => void
}

/**
 * Global scroll state shared between the DOM (Lenis smooth scroll + IntersectionObserver)
 * and the persistent Three.js canvas that lives outside the React Three Fiber tree.
 * The canvas reads this store every frame via getState() to avoid re-render overhead.
 */
export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  activeSection: 'home',
  setProgress: (p) => set({ progress: p }),
  setActiveSection: (s) => set({ activeSection: s }),
}))
