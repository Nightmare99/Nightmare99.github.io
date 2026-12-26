import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { getContact } from '@/services/portfolioService'
import { usePortfolioData } from '@/hooks/usePortfolioData'
import { fallbackContact } from '@/data/fallbacks'
import { getIcon } from '@/lib/iconMap'
import { HERO_WAVE_VIDEO_URL } from './Hero'

export function Contact() {
  const contact = usePortfolioData(getContact, fallbackContact)
  const [copied, setCopied] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const info = contact.contactInfo?.length ? contact.contactInfo : fallbackContact.contactInfo
  const socials = contact.socialLinks?.length ? contact.socialLinks : fallbackContact.socialLinks
  const email = info.find((item) => item.href?.startsWith('mailto:')) ?? fallbackContact.contactInfo[0]

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.playsInline = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause()
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.05 }
    )
    observer.observe(v)
    return () => observer.disconnect()
  }, [])

  function handleCopy() {
    if (!navigator.clipboard) return
    navigator.clipboard.writeText(email.value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden bg-[#050709] pt-24 sm:pt-32 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <video
          ref={videoRef}
          src={HERO_WAVE_VIDEO_URL}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full -scale-y-100 object-cover opacity-[0.42] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050709] via-[#050709]/55 to-[#050709]/82" />
      </div>

      <div className="container-map relative z-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono-meta text-[#52efd3]">[07]</span>
          <span className="h-px w-8 bg-white/15" aria-hidden="true" />
          <span className="font-mono-meta text-[#8e9aa4]">Direct Line</span>
        </div>

        <h2 className="text-[clamp(2.8rem,8.5vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#f2f5f6]">
          Let&apos;s{' '}
          <em className="font-serif-accent font-normal text-[#52efd3]">build</em>{' '}
          something lasting.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4 sm:mt-12">
          <a
            href={email.href ?? undefined}
            className="group inline-flex max-w-full items-center gap-3 text-[clamp(1.15rem,3.4vw,3.1rem)] font-medium tracking-[-0.03em] text-[#f2f5f6] transition-colors hover:text-[#52efd3]"
          >
            <span className="break-all sm:break-normal">{email.value}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-[0.9em] w-[0.9em] shrink-0 text-[#52efd3] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="btn-ghost !min-h-[42px] !px-4 !text-[13px]"
          >
            {copied ? (
              <>
                <Check size={15} className="text-[#52efd3]" aria-hidden="true" />
                <span className="text-[#52efd3]">Copied</span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] text-[#98a6b0]">
          {info
            .filter((item) => item !== email)
            .map((item) => {
              const Icon = getIcon(item.icon)
              return (
                <span key={item.label} className="inline-flex items-center gap-2.5">
                  <Icon size={16} className="text-[#52efd3]" aria-hidden="true" />
                  {item.href ? (
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#f2f5f6]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </span>
              )
            })}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] py-7 text-[14px] text-[#8d9ba5] sm:mt-28">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} Vishal Kumar</span>
            {socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[#c7d2d9] transition-colors hover:text-[#52efd3]"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
            <a
              href="https://nightmare99.github.io/blog/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[#c7d2d9] transition-colors hover:text-[#52efd3]"
            >
              <span>Blog</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <a
            href="#home"
            className="pressable group inline-flex min-h-[44px] items-center gap-2 text-[#c7d2d9] transition-colors hover:text-[#52efd3]"
          >
            <span>Back to top</span>
            <ArrowUp
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </footer>
      </div>
    </section>
  )
}
