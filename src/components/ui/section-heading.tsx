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
  accent = "text-signal-teal",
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
          "mb-3 flex items-center gap-3 font-mono text-xs",
          align === "center" && "justify-center"
        )}
      >
        <span className={accent}>{index}</span>
        <span className="h-px w-8 bg-void-line" />
        <span className="data-label">{route}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 max-w-xl text-ink-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
