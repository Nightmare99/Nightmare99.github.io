import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  index: string /** e.g. "02" */
  route: string /** e.g. "/experience" */
  title: string
  description?: string
  align?: "left" | "center"
  accent?: string /** tailwind text-color class for the index/route */
}

export function SectionHeading({
  index,
  route,
  title,
  description,
  align = "left",
  accent = "text-signal-cyan",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("mb-14", align === "center" && "text-center")}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3 font-mono text-xs",
          align === "center" && "justify-center"
        )}
      >
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center border-2 border-void-line bg-void-raised font-bold shadow-brutal-sm",
            accent
          )}
        >
          {index}
        </span>
        <span className="h-0.5 w-8 bg-void-line" />
        <span className="data-label">{route}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 max-w-xl italic text-ink-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
