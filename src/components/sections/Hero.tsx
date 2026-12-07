import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react'
import DepthText from '@/components/reactbits/DepthText'
import DitherVeil from '@/components/reactbits/DitherVeil'
import SpecularButton from '@/components/reactbits/SpecularButton'
import BorderGlow from '@/components/reactbits/BorderGlow'
import Magnet from '@/components/reactbits/Magnet'
import GlareHover from '@/components/reactbits/GlareHover'
import { getProfile } from '@/services/portfolioService'
import type { Profile } from '@/types/portfolio'

const fallbackProfile: Profile = {
  name: 'Vishal Kumar',
  title: 'Full Stack Engineer',
  description:
    'Building scalable, distributed cloud-native systems and AI-powered applications.',
  resumeUrl: '',
}

export function Hero() {
  const [profile, setProfile] = useState<Profile>(fallbackProfile)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProfile()
        if (data) setProfile(data)
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      }
    }
    fetchData()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-visible pb-24 pt-28 md:pt-32"
    >
      <div className="container relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.9fr] lg:gap-14">
          {/* Left column: Identity & DepthText centerpiece */}
          <div className="flex flex-col items-start">
            {/* DepthText 3D Extruded Hero Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="w-full"
            >
              <h1 className="sr-only">{profile.name}</h1>
              <DepthText
                text={profile.name}
                layers={20}
                depth={2.1}
                faceColor="#F5F1E8"
                depthColor="#CCFF00"
                gradientDepth={true}
                tilt={7}
                pointerTracking={true}
                smoothing={0.14}
                perspective={950}
                autoOrbit={true}
                orbitSpeed={0.28}
                hoverPush={0.35}
                fontSize="clamp(2.85rem, 6vw, 5.15rem)"
                fontWeight={800}
                shadow={true}
                intro={true}
                className="font-display leading-[1.04] tracking-tight"
              />
            </motion.div>

            {/* Signature Neo-Brutalist Acid-Lime Role Block */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-5"
            >
              <span className="inline-block border-2 border-void-line bg-signal-lime px-3.5 py-1.5 font-mono text-base font-bold italic text-void shadow-brutal-sm md:text-lg">
                {profile.title}
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-6 max-w-xl font-mono text-sm italic leading-relaxed text-ink-muted md:text-base"
            >
              {profile.description}
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnet padding={36} magnetStrength={2.8} scale={1.02}>
                <SpecularButton
                  size="md"
                  radius={2}
                  tint="#CCFF00"
                  tintOpacity={0.96}
                  blur={10}
                  textColor="#0E0E10"
                  lineColor="#00F0FF"
                  baseColor="#CCFF00"
                  intensity={1.1}
                  glow={0.55}
                  onClick={() => scrollTo('contact')}
                  className="border-2 border-void-line font-mono text-sm font-bold shadow-brutal-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>get in touch</span>
                </SpecularButton>
              </Magnet>

              <Magnet padding={36} magnetStrength={2.8} scale={1.02}>
                <SpecularButton
                  size="md"
                  radius={2}
                  tint="#151518"
                  tintOpacity={0.94}
                  blur={12}
                  textColor="#F5F1E8"
                  lineColor="#00F0FF"
                  baseColor="#FF2E9B"
                  intensity={1.05}
                  glow={0.55}
                  onClick={() => scrollTo('projects')}
                  className="border-2 border-void-line font-mono text-sm font-semibold shadow-brutal-sm"
                >
                  <span>view projects</span>
                  <ArrowUpRight className="h-4 w-4 text-signal-cyan" />
                </SpecularButton>
              </Magnet>

              {profile.resumeUrl && (
                <Magnet padding={32} magnetStrength={2.8} scale={1.02}>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-void-line bg-void-surface px-5 py-3.5 font-mono text-sm font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-signal-cyan hover:text-void"
                  >
                    <FileText className="h-4 w-4" />
                    <span>resume</span>
                  </a>
                </Magnet>
              )}
            </motion.div>

            {/* Neo-Brutalist Social Links with Magnet + GlareHover */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {[
                {
                  icon: Github,
                  label: 'github',
                  href: 'https://github.com/nightmare99',
                  external: true,
                  accentBg: 'bg-signal-lime text-void',
                  glare: '#CCFF00',
                  hoverShadow: 'hover:shadow-[5px_5px_0_0_#CCFF00]',
                },
                {
                  icon: Linkedin,
                  label: 'linkedin',
                  href: 'https://www.linkedin.com/in/mnq-/',
                  external: true,
                  accentBg: 'bg-signal-cyan text-void',
                  glare: '#00F0FF',
                  hoverShadow: 'hover:shadow-[5px_5px_0_0_#00F0FF]',
                },
                {
                  icon: Mail,
                  label: 'email',
                  href: 'mailto:vishal.s.kumar99@gmail.com',
                  external: false,
                  accentBg: 'bg-signal-pink text-void',
                  glare: '#FF2E9B',
                  hoverShadow: 'hover:shadow-[5px_5px_0_0_#FF2E9B]',
                },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <Magnet key={social.label} padding={24} magnetStrength={3.2} scale={1.02}>
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className="block no-underline"
                    >
                      <GlareHover
                        width="auto"
                        height="auto"
                        background="#151518"
                        borderRadius="2px"
                        borderColor="#F5F1E8"
                        glareColor={social.glare}
                        glareOpacity={0.35}
                        className={`!border-2 shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${social.hoverShadow}`}
                      >
                        <span className="flex items-center">
                          <span
                            className={`flex h-9 w-9 items-center justify-center border-r-2 border-void-line ${social.accentBg}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="px-3 font-mono text-xs font-semibold text-ink">
                            {social.label}
                          </span>
                        </span>
                      </GlareHover>
                    </a>
                  </Magnet>
                )
              })}
            </motion.div>
          </div>

          {/* Right column: Bezel-less DitherVeil Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mx-auto w-full max-w-[395px] lg:ml-auto lg:mr-0"
          >
            <BorderGlow
              backgroundColor="#0E0E10"
              colors={['#CCFF00', '#00F0FF', '#FF2E9B']}
              glowColor="72 100 50"
              borderRadius={2}
              glowRadius={28}
              glowIntensity={0.75}
              animated={true}
              className="!border-2 !border-void-line transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-void">
                <DitherVeil
                  src="/portrait.png"
                  fit="cover"
                  pattern="atkinson"
                  pixelSize={2}
                  levels={2}
                  palette="duotone"
                  inkColor="#0E0E10"
                  paperColor="#F5F1E8"
                  contrast={1.04}
                  brightness={0.18}
                  revealRadius={85}
                  softness={0.35}
                  linger={0.85}
                  rimColor="#CCFF00"
                  rim={0.07}
                  wander={false}
                  clickBurst={false}
                  className="h-full w-full cursor-crosshair"
                />
              </div>
            </BorderGlow>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        onClick={() => scrollTo('experience')}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-faint transition-colors hover:text-signal-lime"
        aria-label="Scroll to Experience section"
      >
        <span>scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-signal-lime" />
        </motion.span>
      </motion.button>
    </section>
  )
}
