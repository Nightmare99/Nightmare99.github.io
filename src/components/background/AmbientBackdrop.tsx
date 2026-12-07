import GradientASCII from '@/components/reactbits/GradientASCII'

/**
 * Full-viewport ambient visual canvas powered by React Bits GradientASCII,
 * tuned to the neo-brutalist void / acid-lime / signal-cyan / hot-pink palette.
 * Scrambles ASCII glyphs under the pointer and ripples on click without
 * cluttering foreground content.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      <GradientASCII
        colors={['#0E0E10', '#6B8E00', '#00F0FF', '#FF2E9B']}
        shape="horizon"
        characters=" .:-=+*x#%@"
        cellSize={14}
        density={0.82}
        glyphOpacity={0.85}
        glow={0.55}
        depthOfField={0.25}
        flicker={0.18}
        softness={0.62}
        scale={1.08}
        flow={0.44}
        speed={0.42}
        gradientOpacity={0.36}
        grain={0.08}
        mouseInteraction={true}
        scrambleRadius={0.22}
        clickEffect="wave"
        intro={true}
        fontFamily='"Victor Mono", ui-monospace, monospace'
        className="h-full w-full opacity-90"
      />

      {/* Atmospheric void vignette for crisp neo-brutalist legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 72% at 50% 38%, rgba(14, 14, 16, 0.22) 0%, rgba(14, 14, 16, 0.64) 68%, rgba(8, 8, 10, 0.9) 100%)',
        }}
      />
    </div>
  )
}
