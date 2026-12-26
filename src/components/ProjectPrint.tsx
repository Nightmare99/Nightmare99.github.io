/**
 * Dark architectural blueprint schematics tailored to Vishal's flagship platforms:
 * 0: Clanker — radial terminal agent & MCP wavefield topology
 * 1: RAP — layered isometric BI & agentic report planes
 * 2: Prudence — intersecting multi-agent fraud verification orbital lattice
 */
const SCHEMATICS = [
  { code: 'SYS-01 // TERMINAL AGENT', accent: '#52efd3', tint: 'rgba(82, 239, 211, 0.08)' },
  { code: 'SYS-02 // AGENTIC BI', accent: '#7cd4f8', tint: 'rgba(124, 212, 248, 0.08)' },
  { code: 'SYS-03 // FRAUD GRAPH', accent: '#9bb4ff', tint: 'rgba(155, 180, 255, 0.08)' },
]

export function ProjectPrint({ variant }: { variant: number }) {
  const spec = SCHEMATICS[variant % SCHEMATICS.length]

  return (
    <div
      className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#06090d] lg:aspect-auto lg:h-full lg:min-h-[360px]"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, ${spec.tint} 0%, rgba(6,9,13,0) 68%)`,
      }}
    >
      <div className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between">
        <span className="font-mono-meta text-[10px]" style={{ color: spec.accent }}>
          {spec.code}
        </span>
        <span className="font-mono-meta text-[10px] text-white/30">
          SCALE 1:1
        </span>
      </div>

      <svg
        aria-hidden="true"
        viewBox="-250 -200 500 400"
        fill="none"
        stroke={spec.accent}
        className="h-full w-full p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        <circle r="168" strokeOpacity="0.22" strokeDasharray="2 7" />
        <path d="M-230 0h460M0-185v370" strokeOpacity="0.14" />

        <g className="origin-center transition-transform duration-700 ease-out group-hover:rotate-[-3deg]">
          {variant % 3 === 0 &&
            Array.from({ length: 34 }, (_, row) => (
              <polyline
                key={row}
                strokeWidth="1"
                strokeOpacity={0.18 + (row / 34) * 0.55}
                points={Array.from({ length: 68 }, (_, col) => {
                  const r = Math.hypot(col - 34, (row - 17) * 1.65)
                  const x = (col - 34) * 5.8
                  const y =
                    (row - 14) * 6.1 -
                    (118 * Math.cos(r / 4.2)) / (1 + (r * r) / 88)
                  return `${x.toFixed(1)},${y.toFixed(1)}`
                }).join(' ')}
              />
            ))}

          {variant % 3 === 1 &&
            Array.from({ length: 7 }, (_, i) => (
              <g
                key={i}
                transform={`translate(0 ${88 - i * 29}) scale(1 0.5) rotate(45)`}
              >
                <rect
                  x="-106"
                  y="-106"
                  width="212"
                  height="212"
                  fill="#06090d"
                  fillOpacity="0.88"
                  strokeWidth={i === 6 ? 1.8 : 1}
                  strokeOpacity={0.28 + i * 0.1}
                />
                {Array.from({ length: 13 }, (_, j) => (
                  <path
                    key={j}
                    d={`M${j * 16 - 96} -106v212`}
                    strokeOpacity={0.12 + i * 0.03}
                  />
                ))}
                {i === 6 && (
                  <path
                    d="M-106 106V-106H106L0 0Z"
                    fill={spec.accent}
                    fillOpacity="0.14"
                    stroke="none"
                  />
                )}
              </g>
            ))}

          {variant % 3 === 2 &&
            Array.from({ length: 56 }, (_, i) => (
              <ellipse
                key={i}
                rx="172"
                ry="62"
                strokeWidth="0.9"
                strokeOpacity={0.14 + (i % 7) * 0.055}
                transform={`rotate(${i * 3.21}) skewX(${28 * Math.sin((i / 56) * Math.PI * 4)})`}
              />
            ))}
        </g>
      </svg>
    </div>
  )
}
