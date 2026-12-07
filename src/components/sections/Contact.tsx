import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import BorderGlow from '@/components/reactbits/BorderGlow'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import GlareHover from '@/components/reactbits/GlareHover'
import SpecularButton from '@/components/reactbits/SpecularButton'
import Magnet from '@/components/reactbits/Magnet'
import { getContact } from '@/services/portfolioService'
import { getIcon } from '@/lib/iconMap'
import type { ContactInfo as ContactInfoType, SocialLink as SocialLinkType } from '@/types/portfolio'

const fallbackContactInfo: ContactInfoType[] = [
  {
    icon: 'Mail',
    label: 'Email',
    value: 'vishal.s.kumar99@gmail.com',
    href: 'mailto:vishal.s.kumar99@gmail.com',
  },
  {
    icon: 'Phone',
    label: 'Phone',
    value: '+91 9840476167',
    href: 'tel:+919840476167',
  },
  {
    icon: 'MapPin',
    label: 'Location',
    value: 'Chennai, India',
    href: null,
  },
]

const fallbackSocialLinks: SocialLinkType[] = [
  {
    icon: 'Github',
    label: 'GitHub',
    href: 'https://github.com/nightmare99',
  },
  {
    icon: 'Linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mnq-/',
  },
]

const SOCIAL_STYLES = [
  {
    accentBg: 'bg-signal-lime text-void',
    glare: '#CCFF00',
    hoverShadow: 'hover:shadow-[6px_6px_0_0_#CCFF00]',
  },
  {
    accentBg: 'bg-signal-cyan text-void',
    glare: '#00F0FF',
    hoverShadow: 'hover:shadow-[6px_6px_0_0_#00F0FF]',
  },
  {
    accentBg: 'bg-signal-pink text-void',
    glare: '#FF2E9B',
    hoverShadow: 'hover:shadow-[6px_6px_0_0_#FF2E9B]',
  },
]
const INFO_ACCENTS = [
  { spotlight: '#CCFF00', iconBg: 'bg-signal-lime text-void' },
  { spotlight: '#00F0FF', iconBg: 'bg-signal-cyan text-void' },
  { spotlight: '#FF2E9B', iconBg: 'bg-signal-pink text-void' },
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
        console.error('Failed to fetch contact:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const emailItem = contactInfo.find((item) => item.href?.startsWith('mailto:'))
  const primaryMailHref = emailItem?.href || 'mailto:vishal.s.kumar99@gmail.com'

  return (
    <section id="contact" className="relative pb-20 pt-24 md:pb-24 md:pt-28 lg:pt-32">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow={loading ? 'opening /contact' : '/contact'}
          title="Open a"
          accentTitle="connection"
          description="Reaching out initiates a handshake — I usually respond within a day."
          align="center"
          accent="lime"
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl"
        >
          <BorderGlow
            backgroundColor="rgba(21, 21, 24, 0.92)"
            colors={['#CCFF00', '#00F0FF', '#FF2E9B']}
            glowColor="72 100 50"
            borderRadius={2}
            glowRadius={32}
            glowIntensity={0.72}
            animated={true}
            className="!border-2 !border-void-line shadow-brutal backdrop-blur-xl"
          >
            {/* Brutalist Top Status Strip */}
            <div className="flex items-center justify-between border-b-2 border-void-line bg-void-raised px-5 py-3 font-mono text-xs">
              <span className="font-bold text-ink">POST /contact</span>
              <span className="inline-flex items-center gap-2 text-signal-cyan">
                <span className="status-blip text-signal-cyan" />
                {loading ? '202 fetching' : '101 Switching Protocols'}
              </span>
            </div>

            <div className="p-6 md:p-10">
              {/* Contact Channels Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {contactInfo.map((info, index) => {
                  const Icon = getIcon(info.icon)
                  const accent = INFO_ACCENTS[index % INFO_ACCENTS.length]
                  const inner = (
                    <SpotlightCard
                      spotlightColor={accent.spotlight}
                      intensity={0.18}
                      spotlightSize={200}
                      borderGlow={0.55}
                      className="brutal-panel-hover flex h-full flex-col items-center justify-center !rounded-[2px] !border-2 !border-void-line !bg-void-raised/90 !px-4 !py-6 text-center shadow-brutal-sm"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center border-2 border-void-line ${accent.iconBg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="mt-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                        {info.label}
                      </span>
                      <span className="mt-1.5 w-full truncate font-mono text-xs font-medium text-ink">
                        {info.value}
                      </span>
                    </SpotlightCard>
                  )

                  return info.href ? (
                    <a
                      key={`${info.label}-${index}`}
                      href={info.href}
                      className="block h-full no-underline"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={`${info.label}-${index}`} className="h-full">
                      {inner}
                    </div>
                  )
                })}
              </div>

              {/* Neo-Brutalist Social Links & Primary CTA */}
              <div className="mt-10 flex flex-col items-center gap-8 border-t-2 border-void-line/25 pt-9">
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {socialLinks.map((link, idx) => {
                    const Icon = getIcon(link.icon)
                    const style = SOCIAL_STYLES[idx % SOCIAL_STYLES.length]
                    return (
                      <Magnet key={`${link.label}-${idx}`} padding={26} magnetStrength={3.2} scale={1.02}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block no-underline"
                        >
                          <GlareHover
                            width="auto"
                            height="auto"
                            background="#1C1C20"
                            borderRadius="2px"
                            borderColor="#F5F1E8"
                            glareColor={style.glare}
                            glareOpacity={0.38}
                            className={`!border-2 shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${style.hoverShadow}`}
                          >
                            <span className="flex items-center">
                              <span
                                className={`flex h-10 w-10 items-center justify-center border-r-2 border-void-line ${style.accentBg}`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="flex items-center gap-2 px-4 font-mono text-xs font-bold text-ink">
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-ink-faint" />
                              </span>
                            </span>
                          </GlareHover>
                        </a>
                      </Magnet>
                    )
                  })}
                </div>

                <Magnet padding={40} magnetStrength={2.8} scale={1.03}>
                  <SpecularButton
                    size="lg"
                    radius={2}
                    tint="#CCFF00"
                    tintOpacity={0.96}
                    blur={10}
                    textColor="#0E0E10"
                    lineColor="#00F0FF"
                    baseColor="#CCFF00"
                    intensity={1.15}
                    glow={0.6}
                    onClick={() => {
                      window.location.href = primaryMailHref
                    }}
                    className="border-2 border-void-line font-mono text-sm font-bold shadow-brutal"
                  >
                    <Mail className="h-4 w-4" />
                    <span>send email</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </SpecularButton>
                </Magnet>
              </div>
            </div>
          </BorderGlow>
        </motion.div>

        <footer className="mx-auto mt-16 flex max-w-4xl flex-col items-center justify-between gap-2 border-t-2 border-void-line/20 pt-8 text-center font-mono text-xs text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Vishal Kumar — connection closed gracefully.</p>
          <p className="text-ink-muted">React · TypeScript · Firebase · React Bits</p>
        </footer>
      </div>
    </section>
  )
}
