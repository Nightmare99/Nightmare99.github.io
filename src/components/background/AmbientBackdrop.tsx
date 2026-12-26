export function AmbientBackdrop() {
  return (
    <>
      {/* Flat architectural blueprint grid + container guide hairlines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      >
        <defs>
          <pattern id="blueprint-grid" width="96" height="96" patternUnits="userSpaceOnUse">
            <path
              d="M96 0H0V96"
              stroke="#9ab8c4"
              strokeOpacity="0.055"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M46 48h4m-2-2v4"
              stroke="#52efd3"
              strokeOpacity="0.11"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
      </svg>

      {/* Architectural vertical container edge lines (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-[1] hidden w-[min(calc(100%-var(--gutter)*2),1380px)] -translate-x-1/2 border-x border-white/[0.045] xl:block"
      />

      {/* Film grain overlay unifying ambient video, photography, and UI */}
      <div aria-hidden="true" className="film-grain" />
    </>
  )
}
