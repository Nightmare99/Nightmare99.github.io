import { useEffect, useRef } from "react"
import { useScrollStore } from "@/lib/scrollStore"

/**
 * Flat, static "blueprint" backdrop — a graph-paper hairline grid plus a
 * few oversized outline shapes that drift slowly with scroll. Atmosphere
 * without lighting, gradients, or 3D — replaces the old Three.js scene,
 * which fought the flat brutalist UI in front of it.
 */
export function BlueprintGrid() {
  const shapesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return useScrollStore.subscribe((state) => {
      if (shapesRef.current) {
        shapesRef.current.style.transform = `translateY(${state.progress * -140}px)`
      }
    })
  }, [])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-void" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,241,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,232,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div ref={shapesRef} className="absolute inset-0 transition-transform duration-500 ease-out">
        <div className="absolute -left-32 top-[10%] h-[420px] w-[420px] rotate-45 border-2 border-ink/[0.06]" />
        <div className="absolute -right-40 top-[52%] h-[560px] w-[560px] rounded-full border-2 border-ink/[0.05]" />
        <div className="absolute left-1/3 top-[88%] h-[280px] w-[280px] rotate-12 border-2 border-signal-cyan/[0.07]" />
        <div className="absolute -right-16 top-[20%] h-[140px] w-[140px] border-2 border-signal-pink/[0.08]" />
      </div>
    </div>
  )
}
