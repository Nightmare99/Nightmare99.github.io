/**
 * Subtle darkening overlay between the WebGL canvas (z-0) and DOM content
 * (z-10). Keeps text legible over the busy system-map scene without fully
 * obscuring it — heavier at the edges, lighter in the reading column.
 */
export function SceneOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5]"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse 70% 55% at 50% 40%, rgba(5,7,10,0.35) 0%, rgba(5,7,10,0.72) 65%, rgba(5,7,10,0.92) 100%)",
      }}
    />
  )
}
