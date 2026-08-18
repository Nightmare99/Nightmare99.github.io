import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PanelHeader } from "@/components/ui/panel-header"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContact } from "@/services/portfolioService"
import { getIcon } from "@/lib/iconMap"
import type { ContactInfo as ContactInfoType, SocialLink as SocialLinkType } from "@/types/portfolio"

const fallbackContactInfo: ContactInfoType[] = [
  {
    icon: "Mail",
    label: "Email",
    value: "vishal.s.kumar99@gmail.com",
    href: "mailto:vishal.s.kumar99@gmail.com",
  },
  {
    icon: "Phone",
    label: "Phone",
    value: "+91 9840476167",
    href: "tel:+919840476167",
  },
  {
    icon: "MapPin",
    label: "Location",
    value: "Chennai, India",
    href: null,
  },
]

const fallbackSocialLinks: SocialLinkType[] = [
  {
    icon: "Github",
    label: "GitHub",
    href: "https://github.com/nightmare99",
  },
  {
    icon: "Linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mnq-/",
  },
]

export function Contact() {
  const [contactInfo, setContactInfo] = useState<ContactInfoType[]>(fallbackContactInfo)
  const [socialLinks, setSocialLinks] = useState<SocialLinkType[]>(fallbackSocialLinks)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getContact()
        if (data) {
          if (data.contactInfo?.length > 0) setContactInfo(data.contactInfo)
          if (data.socialLinks?.length > 0) setSocialLinks(data.socialLinks)
        }
      } catch (error) {
        console.error("Failed to fetch contact:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="contact" className="relative py-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <SectionHeading
          index="06"
          route="/contact"
          title="Open a connection"
          description="Reaching out initiates a handshake — I usually respond within a day."
          align="center"
          accent="text-signal-cyan"
        />

        <div className="panel mx-auto max-w-3xl">
          <PanelHeader path="POST /contact" status={loading ? "202 fetching" : "101 Switching Protocols"} />

          <div className="p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {contactInfo.map((info, index) => {
                const Icon = getIcon(info.icon)
                const content = (
                  <>
                    <Icon className="h-4 w-4 text-signal-cyan" />
                    <span className="mt-2 font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
                      {info.label}
                    </span>
                    <span className="mt-1 w-full truncate text-center text-[0.7rem] text-ink">{info.value}</span>
                  </>
                )
                return info.href ? (
                  <a
                    key={index}
                    href={info.href}
                    className="panel panel-hover flex flex-col items-center px-4 py-5 text-center"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={index}
                    className="panel flex flex-col items-center px-4 py-5 text-center"
                  >
                    {content}
                  </div>
                )
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 flex flex-col items-center gap-6 border-t-2 border-void-line pt-8 text-center"
            >
              <div className="flex gap-3">
                {socialLinks.map((link, index) => {
                  const Icon = getIcon(link.icon)
                  return (
                    <Button
                      key={index}
                      variant="secondary"
                      size="lg"
                      onClick={() => window.open(link.href, "_blank")}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      {link.label}
                    </Button>
                  )
                })}
              </div>
              <Button size="lg" onClick={() => (window.location.href = "mailto:vishal.s.kumar99@gmail.com")}>
                <Mail className="mr-2 h-4 w-4" />
                send email
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center font-mono text-xs text-ink-faint"
        >
          <p>© 2025 Vishal Kumar — connection closed gracefully.</p>
        </motion.footer>
      </div>
    </section>
  )
}
