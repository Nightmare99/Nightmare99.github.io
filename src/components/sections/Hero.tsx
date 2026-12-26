import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, FileText, Github, Globe2, Linkedin, Mail } from 'lucide-react'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { getProfile } from '@/services/portfolioService'
import { fallbackProfile } from '@/data/fallbacks'
import { Portrait } from '../Portrait'

// MotionSites media shelf #50 — Particle Wave (monochrome dotted 3D wave on pure black)
export const HERO_WAVE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_135039_b04d00db-6ee2-4e2a-a7f5-b2dfd3d24fd2.mp4'

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
})

function ChennaiClock() {
  const [time, setTime] = useState(() => istFormatter.format(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(istFormatter.format(new Date())), 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="font-mono-meta inline-flex items-center gap-2 text-[#9aa7b0]">
      <Globe2 size={14} aria-hidden="true" className="text-[#52efd3]" />
      <span>Chennai, IN</span>
      <span className="text-white/25">/</span>
      <span className="tabular-nums text-[#f2f5f6]">{time} IST</span>
    </div>
  )
}

export function Hero() {
  const profile = usePortfolioData(getProfile, fallbackProfile)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoReady, setVideoReady] = useState(false)

  const taglineLead = profile.taglineLead ?? fallbackProfile.taglineLead ?? 'Full Stack ×'
  const taglineAccent = profile.taglineAccent ?? fallbackProfile.taglineAccent ?? 'Applied AI'
  const metrics = profile.heroMetrics?.length
    ? profile.heroMetrics
    : (fallbackProfile.heroMetrics ?? [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.playsInline = true

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const markReady = () => setVideoReady(true)

    if (v.readyState >= 2) markReady()
    else v.addEventListener('loadeddata', markReady, { once: true })

    if (reduced) {
      v.pause()
      return () => v.removeEventListener('loadeddata', markReady)
    }

    v.play().catch(() => {})

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.05 }
    )
    observer.observe(v)

    return () => {
      v.removeEventListener('loadeddata', markReady)
      observer.disconnect()
    }
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[84px] lg:pt-[96px]"
    >
      {/* Ambient MotionSites Particle Wave background video */}
      <div className="hero-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          src={HERO_WAVE_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className={`hero-video ${videoReady ? 'is-ready' : ''}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(5,7,9,0.08)_0%,rgba(5,7,9,0.68)_68%,#050709_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050709] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050709] via-[#050709]/80 to-transparent" />
      </div>

      {/* Center-stage editorial hero composition */}
      <div className="container-map relative z-10 flex flex-1 flex-col justify-between pt-6 sm:pt-8 lg:pt-10">
        {/* Giant monumental metallic wordmark behind the ASCII portrait */}
        <h1 className="w-full select-none overflow-hidden py-1 text-center">
          <span
            className="anim-mask hero-wordmark block whitespace-nowrap text-[clamp(2.8rem,11.8vw,11.2rem)] font-bold uppercase leading-[0.86] tracking-[-0.055em]"
            style={{ ['--d' as string]: '120ms' }}
          >
            {profile.name}
          </span>
        </h1>

        {/* Centerpiece ASCII Portrait + Flanked Left/Right Editorial Wings */}
        <div className="relative -mt-4 flex flex-1 flex-col items-center justify-end sm:-mt-8 lg:-mt-16 xl:-mt-20">
          {/* Center-stage pure ASCII cutout portrait */}
          <div
            className="anim-soft relative z-20"
            style={{ ['--d' as string]: '200ms' }}
          >
            <Portrait name={profile.name} />
          </div>

          {/* Left editorial wing (all copy driven by Firebase profile) */}
          <div
            className="anim-blur relative z-30 mt-5 flex max-w-[360px] flex-col items-center text-center lg:absolute lg:bottom-8 lg:left-0 lg:mt-0 lg:max-w-[285px] lg:items-start lg:text-left xl:max-w-[350px]"
            style={{ ['--d' as string]: '320ms' }}
          >
            <p className="text-[clamp(1.4rem,2.3vw,2.15rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#edf3f6]">
              {taglineLead}{' '}
              <em className="font-serif-accent text-[1.15em] text-[#52efd3]">
                {taglineAccent}
              </em>
              .
            </p>
            <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#98a6b0] sm:text-[15.5px]">
              {profile.description}
            </p>
          </div>

          {/* Right CTA wing */}
          <div
            className="anim-soft relative z-30 mt-6 flex w-full max-w-[360px] flex-col items-center gap-3 pb-7 lg:absolute lg:bottom-8 lg:right-0 lg:mt-0 lg:w-auto lg:max-w-[290px] lg:items-end lg:pb-0 xl:max-w-[340px]"
            style={{ ['--d' as string]: '400ms' }}
          >
            <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center lg:w-auto lg:flex-col lg:items-end xl:flex-row">
              <a href="#projects" className="btn-chrome group w-full sm:w-auto">
                <span>Explore work</span>
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 place-items-center rounded-full bg-[#06100e] text-[#52efd3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                >
                  <ArrowDownRight size={14} />
                </span>
              </a>

              <a href="#contact" className="btn-ghost group w-full sm:w-auto">
                <span>Get in touch</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-[#52efd3] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="pressable group inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#98a6b0] hover:text-[#52efd3]"
              >
                <FileText size={14} aria-hidden="true" />
                <span>View Résumé</span>
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom pinned proof bar */}
      <div
        className="anim-soft relative z-20 border-t border-white/[0.09] bg-[#050709]/80 backdrop-blur-md"
        style={{ ['--d' as string]: '500ms' }}
      >
        <div className="container-map flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-8">
            {metrics.map((metric, idx) => (
              <div key={metric.label} className="flex items-center gap-6">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-px bg-white/[0.11] sm:block"
                  />
                )}
                <div>
                  <div className="tabular-nums text-[19px] font-semibold leading-none tracking-[-0.03em] text-[#f2f5f6] sm:text-[21px]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-[11.5px] leading-snug text-[#8c9aa4] sm:text-[12.5px]">
                    {metric.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-3 lg:border-t-0 lg:pt-0">
            <ChennaiClock />
            <div className="flex items-center gap-1">
              <a
                href="https://github.com/nightmare99"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="pressable grid h-10 w-10 place-items-center rounded-full border border-transparent text-[#b4bfc7] hover:border-white/15 hover:bg-white/[0.04] hover:text-[#52efd3]"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/mnq-/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="pressable grid h-10 w-10 place-items-center rounded-full border border-transparent text-[#b4bfc7] hover:border-white/15 hover:bg-white/[0.04] hover:text-[#52efd3]"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:vishal.s.kumar99@gmail.com"
                aria-label="Email Vishal Kumar"
                className="pressable grid h-10 w-10 place-items-center rounded-full border border-transparent text-[#b4bfc7] hover:border-white/15 hover:bg-white/[0.04] hover:text-[#52efd3]"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
