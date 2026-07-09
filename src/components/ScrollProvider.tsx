import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useScrollStore } from '@/lib/scrollStore'

/**
 * Mounts a Lenis smooth-scroll instance on the window and pipes overall
 * scroll progress into the global store every frame, which the persistent
 * Three.js canvas reads to drive the camera. Section-level active state is
 * tracked separately via IntersectionObserver in useActiveSection.
 */
export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const rafRef = useRef<number>()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    })

    const setProgress = useScrollStore.getState().setProgress

    lenis.on('scroll', ({ scroll, limit }: { scroll: number; limit: number }) => {
      setProgress(limit > 0 ? scroll / limit : 0)
    })

    function raf(time: number) {
      lenis.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }
    rafRef.current = requestAnimationFrame(raf)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
