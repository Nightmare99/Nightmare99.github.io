import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getProfile } from "@/services/portfolioService"
import type { Profile } from "@/types/portfolio"

const fallbackProfile: Profile = {
  name: "Vishal Kumar",
  title: "Full Stack Engineer",
  description:
    "Building scalable, distributed cloud-native systems and AI-powered applications.",
  resumeUrl: "",
}

const BOOT_LINES = [
  "resolving identity.service ...",
  "loading experience.log [2 entries]",
  "loading project.registry [3 services]",
  "linking skills.index",
  "mounting achievements.stream",
  "system online.",
]

export function Hero() {
  const [profile, setProfile] = useState<Profile>(fallbackProfile)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProfile()
        if (data) setProfile(data)
      } catch (error) {
        console.error("Failed to fetch profile:", error)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (visibleLines >= BOOT_LINES.length) return
    const timeout = setTimeout(() => setVisibleLines((v) => v + 1), 260)
    return () => clearTimeout(timeout)
  }, [visibleLines])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-14"
    >
      <div className="container relative z-10 mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          {/* Left: identity */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-2.5 font-mono text-xs text-ink-muted"
            >
              <span className="status-dot text-signal-cyan" />
              <span>system status: online</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl font-bold tracking-tight text-ink md:text-6xl lg:text-7xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-4 inline-block border-2 border-void-line bg-signal-lime px-2.5 py-1 font-mono text-lg font-semibold italic text-void shadow-brutal-sm md:text-xl"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-6 max-w-lg text-base italic text-ink-muted md:text-lg"
            >
              {profile.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Mail className="mr-2 h-4 w-4" />
                get in touch
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                view projects →
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex gap-5 text-ink-faint"
            >
              <a
                href="https://www.linkedin.com/in/mnq-/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-signal-cyan"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/nightmare99"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-signal-cyan"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:vishal.s.kumar99@gmail.com"
                className="transition-colors hover:text-signal-cyan"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Right: boot console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="panel scan-line hidden font-mono text-xs sm:block"
          >
            <div className="flex items-center gap-2 border-b-2 border-void-line bg-signal-lime px-4 py-2.5 text-void">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-void/70" />
              </span>
              <span className="ml-2 font-semibold">boot.sh</span>
            </div>
            <div className="space-y-2 px-4 py-5">
              {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                <div key={i} className="flex gap-2 text-ink-muted">
                  <span className="text-signal-cyan">$</span>
                  <span className={i === BOOT_LINES.length - 1 ? "text-signal-cyan" : ""}>
                    {line}
                  </span>
                </div>
              ))}
              {visibleLines < BOOT_LINES.length && (
                <div className="flex gap-2">
                  <span className="text-signal-cyan">$</span>
                  <span className="caret" />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        onClick={() =>
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.65rem] text-ink-faint"
        aria-label="Scroll to next section"
      >
        <span>scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  )
}
