import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../modules/portfolio/content'
import { copyText } from '../modules/clipboard/copyText'
import { PVChop } from './DeskArtwork'
import { GitHubIcon, LinkedInIcon } from './Icons'

type SectionId = 'workbench' | 'pipeline' | 'notes'

const NAV_ITEMS: readonly { id: SectionId; label: string; href: string }[] = [
  { id: 'workbench', label: 'Work', href: '#workbench' },
  { id: 'pipeline', label: 'Pipeline', href: '#pipeline' },
  { id: 'notes', label: 'Notes', href: '#notes' },
]

function formatIstClock(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date)
  } catch {
    return 'IST'
  }
}

function HandOval({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 38"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-0.5 inset-y-0.5 h-[calc(100%-4px)] w-[calc(100%+4px)] text-[#eb5f3f]"
    >
      <motion.path
        d="M8 20 C6 7, 30 3, 52 4 C74 5, 84 11, 82 22 C80 33, 54 36, 30 34 C12 33, 5 27, 10 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: visible ? 1 : 0, opacity: visible ? 0.9 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export function Navbar() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  const [activeId, setActiveId] = useState<SectionId | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [connectOpen, setConnectOpen] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const [istTime, setIstTime] = useState(() => formatIstClock(new Date()))

  const connectWrapRef = useRef<HTMLDivElement>(null)
  const connectBtnRef = useRef<HTMLButtonElement>(null)
  const copyBtnRef = useRef<HTMLButtonElement>(null)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstClock(new Date())), 30_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const sections = (['workbench', 'pipeline', 'notes', 'connect'] as const)
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((s): s is { id: SectionId | 'connect'; el: HTMLElement } => s.el !== null)
    if (sections.length === 0) return

    function updateActive() {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y < 240) {
        setActiveId(null)
        return
      }
      // Pick the last section whose top crossed the upper reading line (works accurately on instant & smooth scrolls)
      const marker = y + window.innerHeight * 0.34
      let current: SectionId | null = null
      for (const s of sections) {
        const top = s.el.getBoundingClientRect().top + y
        if (top <= marker) {
          current = s.id === 'connect' ? null : s.id
        }
      }
      // At very bottom of page, clear section pill so Connect trigger owns focus
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        current = null
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    updateActive()
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (connectOpen) {
      window.requestAnimationFrame(() => copyBtnRef.current?.focus())
    }
  }, [connectOpen])

  useEffect(() => {
    if (!connectOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setConnectOpen(false)
        connectBtnRef.current?.focus()
      }
    }
    function onPointerDown(e: PointerEvent) {
      if (!connectWrapRef.current?.contains(e.target as Node)) {
        setConnectOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [connectOpen])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  async function handleCopyEmail() {
    const res = await copyText(profile.email)
    setCopied(res.ok ? 'copied' : 'fallback')
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => {
      setCopied('idle')
      copyTimerRef.current = null
    }, 2400)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-nav)] flex justify-center px-3 pt-4 sm:pt-5">
      {/* Subtle scroll scrim behind floating pill so cream headings never clash with the dock */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#161716]/80 via-[#161716]/32 to-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Compact Sculptural Floating Pill Dock (zero heavy full-width bar) */}
      <motion.div
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative z-10 flex max-w-full items-center gap-1 overflow-visible rounded-full border p-1.5 transition-shadow duration-300 backdrop-blur-md ${
          scrolled
            ? 'border-[#f4ece0]/22 bg-[#161716]/90 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]'
            : 'border-[#f4ece0]/14 bg-[#181918]/78 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.08)]'
        }`}
      >
        {/* Subtle scroll-progress hairline tucked cleanly along dock base */}
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-white/6"
          >
            <motion.div
              style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[#eb5f3f]"
            />
          </div>
        )}
        {/* Home PV Chop */}
        <motion.a
          href="#top"
          aria-label="Parsha Venkata Vas home"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#eb5f3f] transition-colors hover:bg-white/8 hover:text-[#faf5ec] sm:h-9 sm:w-9"
        >
          <PVChop className="h-6 w-7 text-[10px]" />
        </motion.a>

        <span className="mx-0.5 hidden h-4 w-px bg-[#f4ece0]/14 sm:block" aria-hidden="true" />

        {/* Spring-Animated Route Pills */}
        <nav aria-label="Primary sections" className="flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id
            return (
              <motion.a
                key={item.id}
                href={item.href}
                whileTap={{ scale: 0.94 }}
                onHoverStart={() => setHoveredId(item.id)}
                onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                aria-current={active ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] items-center rounded-full px-2.5 font-mono text-xs whitespace-nowrap transition-colors sm:min-h-[36px] sm:px-3.5 ${
                  active ? 'text-[#faf5ec]' : 'text-[#cfc9bc] hover:text-[#faf5ec]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#2e302e] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                  />
                )}
                {!reduceMotion && !active && <HandOval visible={hoveredId === item.id} />}
                <span className="relative z-10">{item.label}</span>
              </motion.a>
            )
          })}

          <motion.a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.94 }}
            onHoverStart={() => setHoveredId('resume')}
            onHoverEnd={() => setHoveredId((prev) => (prev === 'resume' ? null : prev))}
            onFocus={() => setHoveredId('resume')}
            onBlur={() => setHoveredId((prev) => (prev === 'resume' ? null : prev))}
            className="relative hidden min-h-[36px] items-center gap-1 rounded-full px-3 font-mono text-xs text-[#cfc9bc] whitespace-nowrap transition-colors hover:text-[#faf5ec] sm:inline-flex"
          >
            {!reduceMotion && <HandOval visible={hoveredId === 'resume'} />}
            <span className="relative z-10">Resume</span>
            <ArrowUpRight className="relative z-10 h-3 w-3 text-[#f58266]" aria-hidden="true" />
          </motion.a>
        </nav>

        {/* Tactile Vermilion Connect Trigger */}
        <div ref={connectWrapRef} className="relative ml-0.5">
          <motion.button
            ref={connectBtnRef}
            type="button"
            aria-expanded={connectOpen}
            aria-haspopup="dialog"
            aria-controls="connect-dock-card"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => setConnectOpen((v) => !v)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 font-mono text-xs font-semibold transition-colors sm:min-h-[36px] sm:px-4 ${
              connectOpen
                ? 'bg-[#a83118] text-[#faf5ec]'
                : 'bg-[#c73c1f] text-[#faf5ec] hover:bg-[#a83118]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#3fd497]" aria-hidden="true" />
            <span>Connect</span>
          </motion.button>

          <AnimatePresence>
            {connectOpen && (
              <motion.div
                id="connect-dock-card"
                role="dialog"
                aria-label="Contact options"
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="absolute right-0 top-[calc(100%+0.75rem)] z-40 w-[290px] max-w-[calc(100vw-1.5rem)] rounded-[18px] border border-[#f4ece0]/20 bg-[#16171a]/96 p-3 shadow-[0_26px_54px_-12px_rgba(0,0,0,0.88)] backdrop-blur-md"
              >
                <div className="mb-2 flex items-center justify-between px-1 font-mono text-[11px] text-[#9f998d]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3fd497]" aria-hidden="true" />
                    Open to full-time SWE
                  </span>
                  <span className="tabular-nums">{istTime} IST</span>
                </div>

                <button
                  ref={copyBtnRef}
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[10px] border border-white/12 bg-[#1f2125] px-3 font-mono text-xs text-[#f0ece2] transition-colors hover:border-[#eb5f3f]"
                >
                  <span className="truncate">
                    {copied === 'copied'
                      ? 'Email copied'
                      : copied === 'fallback'
                        ? 'Copy failed — select manually'
                        : profile.email}
                  </span>
                  {copied === 'copied' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#3fd497]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-[#9f998d]" aria-hidden="true" />
                  )}
                </button>

                <span className="sr-only" aria-live="polite">
                  {copied === 'copied' ? `Copied ${profile.email} to clipboard` : ''}
                  {copied === 'fallback' ? `Clipboard blocked. Email is ${profile.email}` : ''}
                </span>

                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-white/6 font-mono text-xs text-[#f0ece2] transition-colors hover:bg-[#c73c1f]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-white/6 font-mono text-xs text-[#f0ece2] transition-colors hover:bg-[#c73c1f]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-white/6 font-mono text-xs text-[#f0ece2] transition-colors hover:bg-[#c73c1f]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#f4ece0]/15 font-mono text-xs text-[#cfc9bc] transition-colors hover:border-[#eb5f3f] hover:text-[#faf5ec] sm:hidden"
                >
                  <span>Open Resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </header>
  )
}
