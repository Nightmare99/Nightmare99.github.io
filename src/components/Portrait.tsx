import { useRef, type PointerEvent } from 'react'
import { motion, useReducedMotion, useSpring } from 'framer-motion'

interface PortraitProps {
  name: string
}

/**
 * Center-stage full-ASCII cutout portrait with subtle architectural orbital
 * rings, smooth bottom alpha dissolve, and gentle spring-damped pointer parallax.
 */
export function Portrait({ name }: PortraitProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const px = useSpring(0, { stiffness: 110, damping: 22 })
  const py = useSpring(0, { stiffness: 110, damping: 22 })

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse' || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    px.set(((event.clientX - rect.left) / rect.width - 0.5) * 16)
    py.set(((event.clientY - rect.top) / rect.height - 0.5) * 10)
  }

  function handleLeave() {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto aspect-[1122/1160] w-[min(320px,80vw)] select-none sm:w-[min(410px,62vw)] lg:w-[min(480px,58svh,38vw)] xl:w-[min(560px,64svh,40vw)]"
    >
      {/* Subtle architectural concentric orbital reticle behind the ASCII silhouette */}
      <svg
        viewBox="0 0 600 620"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[8%] h-[116%] w-[116%]"
        fill="none"
      >
        <circle cx="300" cy="308" r="208" fill="#52efd3" fillOpacity="0.065" />
        <circle
          cx="300"
          cy="308"
          r="208"
          stroke="#52efd3"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="308"
          r="236"
          stroke="#9ab4be"
          strokeOpacity="0.22"
          strokeDasharray="2 7"
          strokeWidth="1.5"
        />
        <g transform="rotate(-19 300 326)">
          <ellipse
            cx="300"
            cy="326"
            rx="272"
            ry="94"
            stroke="#52efd3"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="572" cy="326" r="4" fill="#52efd3" />
          <circle cx="28" cy="326" r="2.5" fill="#f2f5f6" fillOpacity="0.7" />
        </g>
        <path
          d="M300 42v26M300 548v26M36 308h26M538 308h26"
          stroke="#52efd3"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
      </svg>

      {/* Pure full-ASCII cutout with smooth bottom alpha dissolve */}
      <motion.div
        style={{
          ...(reduced ? {} : { x: px, y: py }),
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)',
        }}
        className="pointer-events-none relative z-10 h-full w-full"
      >
        <img
          src="/vishal-ascii.webp"
          alt={`ASCII art portrait of ${name}`}
          width={1122}
          height={1160}
          className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_55px_rgba(0,0,0,0.75)]"
          draggable={false}
        />
      </motion.div>
    </div>
  )
}
