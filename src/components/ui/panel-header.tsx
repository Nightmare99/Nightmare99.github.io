import { cn } from "@/lib/utils"

interface PanelHeaderProps {
  /** e.g. "GET /experience" */
  path: string
  /** e.g. "200 OK" */
  status?: string
  className?: string
}

/**
 * Terminal/HTTP-request-styled chrome used atop each section panel.
 * Reinforces the "system map" conceit: every section reads as a route
 * being inspected, with a status code standing in for a section eyebrow.
 * Styled as a flat sticker label slapped on the panel — solid fill,
 * hard bottom border, no gradient.
 */
export function PanelHeader({ path, status = "200 OK", className }: PanelHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b-2 border-void-line bg-signal-lime px-4 py-2.5 font-mono text-xs text-void",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
        </span>
        <span className="ml-2 font-semibold">{path}</span>
      </div>
      <span className="font-semibold">{status}</span>
    </div>
  )
}
