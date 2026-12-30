import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, Download } from 'lucide-react'
import { profile } from '../modules/portfolio/content'
import heroInkSketch from '../assets/hero-ink-sketch.png'
import { TiltCard } from './TiltCard'

const THESIS_PHRASES = [
  'stays reliable',
  'fails softly',
  'reads clearly',
  'ships tested',
] as const

const PACKET_PINGS = [
  '200 OK',
  'DAG ✓',
  'FALLBACK OK',
  'CACHE HIT',
  'RETRY 1/3',
  'SQL PASS',
] as const

const STAMP_STATES = [
  { top: 'PV · ENGINEER', mid: 'PV', bot: 'VERIFIED' },
  { top: 'BUILD STATUS', mid: '200', bot: 'SHIPPED OK' },
  { top: 'PYTHON · JAVA', mid: '3.11', bot: 'TESTED' },
  { top: 'INDIA · IST', mid: 'OPEN', bot: 'FULL-TIME' },
] as const

interface Ping {
  id: number
  label: string
  x: number
  y: number
  special?: boolean
}

let pingSeq = 0

export function HeroNotebook() {
  const reduceMotion = useReducedMotion()
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end start'],
  })
  const deskY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 42])
  const deskScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.965])
  const deskOpacity = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.86])

  const [idx, setIdx] = useState(0)
  const [stampIdx, setStampIdx] = useState(0)
  const [pings, setPings] = useState<Ping[]>([])
  const [sketchBump, setSketchBump] = useState(0)
  const timersRef = useRef<Set<number>>(new Set())

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((tid) => window.clearTimeout(tid))
      timers.clear()
    }
  }, [])

  function cyclePhrase() {
    setIdx((i) => (i + 1) % THESIS_PHRASES.length)
  }

  function cycleStamp() {
    setStampIdx((i) => (i + 1) % STAMP_STATES.length)
  }

  function handleSketchTap(e: React.PointerEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX ? e.clientX - rect.left : rect.width * 0.5
    const y = e.clientY ? e.clientY - rect.top : rect.height * 0.45
    const id = ++pingSeq
    const special = id % 5 === 0
    const label = special ? 'ALL 5 AGENTS ✓' : PACKET_PINGS[id % PACKET_PINGS.length]
    setSketchBump((n) => n + 1)
    setPings((prev) => [...prev.slice(-4), { id, label, x, y, special }])
    const tid = window.setTimeout(() => {
      timersRef.current.delete(tid)
      setPings((prev) => prev.filter((p) => p.id !== id))
    }, 950)
    timersRef.current.add(tid)
  }

  const stamp = STAMP_STATES[stampIdx]

  return (
    <motion.div
      ref={outerRef}
      style={{ y: deskY, scale: deskScale, opacity: deskOpacity }}
      className="mx-auto w-full max-w-[1060px] will-change-transform"
    >
      <TiltCard baseRotate={0} maxTilt={2} glareTone="light" className="mx-auto w-full">
      <div className="relative mx-auto w-full">
        {/* Stacked Physical Backing Folios (Drafting board + Offset cream index sheet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -rotate-[1.5deg] scale-[1.008] rounded-[22px] border border-[#f0ece2]/12 bg-[#141514] shadow-[0_38px_76px_-24px_rgba(0,0,0,0.88)] sm:translate-y-2.5 sm:rounded-[26px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rotate-[1deg] rounded-[20px] bg-[var(--paper-300)] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.58)] ring-1 ring-[#211e1b]/22 sm:translate-x-2.5 sm:translate-y-2 sm:rounded-[24px]"
        />

        {/* Top-right machined drafting scale peeking cleanly above cover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 right-10 hidden h-9 w-56 flex-col justify-between rounded-t-[4px] border border-b-0 border-[#f0ece2]/24 bg-[#252624] px-3 pt-1.5 font-mono text-[10px] leading-none text-[#cfc9bc]/90 shadow-lg lg:flex"
        >
          <div className="flex w-full items-center justify-between">
            <span>0</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40mm</span>
          </div>
          <div
            className="h-2 w-full opacity-45"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #f0ece2 0 1px, transparent 1px 10px)',
            }}
          />
        </div>

        {/* Main Stitched Leather-Spined Field Cover Folio */}
        <div className="paper-leaves relative flex overflow-hidden rounded-[20px] shadow-[0_34px_74px_-22px_rgba(0,0,0,0.82)] sm:rounded-[24px]">
          {/* Vertical Vermilion Stitched Book Spine */}
          <div
            aria-hidden="true"
            className="book-spine relative hidden w-12 shrink-0 flex-col items-center justify-between py-6 sm:flex"
          >
            <span className="h-10 w-px border-l border-dashed border-[#faf5ec]/45" />
            <span
              className="select-none font-mono text-[10px] font-semibold tracking-[0.22em] text-[#faf5ec]/85"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              FIELD NOTEBOOK · 001
            </span>
            <span className="h-10 w-px border-l border-dashed border-[#faf5ec]/45" />
          </div>

          {/* Graph-Paper Open Cover Spread (grid fades gently into warm cream behind the ink sketch) */}
          <div className="hero-graph-paper relative flex min-h-[clamp(24rem,62svh,36rem)] flex-1 flex-col justify-between overflow-hidden px-5 py-6 text-[#211e1b] shadow-[inset_0_0_54px_rgba(33,30,27,0.055)] ring-1 ring-inset ring-[#211e1b]/10 sm:px-10 sm:py-9 lg:px-12 lg:py-10">
            {/* Three stitched thread notches along left spine edge */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-4 flex-col justify-evenly sm:flex">
              <span className="h-[2px] w-2.5 bg-[#a83118]/40" />
              <span className="h-[2px] w-2.5 bg-[#a83118]/40" />
              <span className="h-[2px] w-2.5 bg-[#a83118]/40" />
            </div>

            {/* Corner registration crosshairs */}
            <svg viewBox="0 0 16 16" className="pointer-events-none absolute top-4 right-5 h-4 w-4 text-[#b93418]/45" aria-hidden="true">
              <path d="M8 0 V16 M0 8 H16" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <svg viewBox="0 0 16 16" className="pointer-events-none absolute bottom-4 right-5 h-4 w-4 text-[#b93418]/45" aria-hidden="true">
              <path d="M8 0 V16 M0 8 H16" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            {/* Archival Top Folio Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#c73c1f]/28 pb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#a83118]">
              <span>Folio No. 001 · Backend Systems</span>
              <span className="hidden sm:inline">Python · Java · Full-Stack</span>
              <span className="rounded-full border border-[#0e6f46]/35 bg-[#0e6f46]/10 px-2.5 py-0.5 text-[11px] normal-case tracking-normal font-medium text-[#0e6f46]">
                ● Open to full-time roles
              </span>
            </div>

            {/* Balanced 2-Column Open Spread: Refined Name + Thesis (left) | Full 4:3 Interactive Ink Workbench (right) */}
            <div className="relative z-10 grid grid-cols-1 items-center gap-6 py-5 sm:py-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
              <div className="flex flex-col gap-3">
                {/* Refined Notebook Signature & Role */}
                <div className="flex flex-col gap-1">
                  <p className="font-display-serif text-[clamp(1.8rem,2.8vw,2.35rem)] leading-none tracking-[-0.02em] text-[#211e1b]">
                    Parsha <em className="italic text-[#b93418]">Venkata</em> Vas
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666058]">
                    Software Engineer · India (IST)
                  </p>
                </div>

                {/* Clear 3-Second Interactive Thesis Statement */}
                <h1 className="mt-1 font-display-serif text-[clamp(2.5rem,4.9vw,4.15rem)] leading-[0.98] tracking-[-0.025em] text-[#211e1b] text-balance">
                  Software built so it{' '}
                  <motion.button
                    type="button"
                    onClick={cyclePhrase}
                    whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                    title="Tap to cycle principle"
                    className="inline-grid cursor-pointer items-baseline text-left italic text-[#b93418] transition-colors hover:text-[#8e2813]"
                  >
                    {/* Zero-CLS invisible sizer holding widest phrase */}
                    <span className="col-start-1 row-start-1 invisible select-none" aria-hidden="true">
                      stays reliable
                    </span>
                    <motion.span
                      key={THESIS_PHRASES[idx]}
                      aria-live="polite"
                      initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="col-start-1 row-start-1"
                    >
                      {THESIS_PHRASES[idx]}
                    </motion.span>
                    <motion.svg
                      key={`wave-${idx}`}
                      viewBox="0 0 180 10"
                      fill="none"
                      preserveAspectRatio="none"
                      className="col-start-1 row-start-2 h-[7px] w-full text-[#c73c1f]/75"
                      aria-hidden="true"
                      initial={reduceMotion ? false : { pathLength: 0.3, opacity: 0.5 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.32 }}
                    >
                      <path
                        d="M1 6 Q12 1, 23 6 T45 6 T67 6 T89 6 T111 6 T133 6 T155 6 L179 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  </motion.button>
                </h1>

                {/* Bio moved cleanly inside left column for spacious editorial rhythm */}
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[#46413b] sm:text-[15px]">
                  Interned at <strong className="font-semibold text-[#211e1b]">Multiplier AI</strong> (−40% manual ops) and <strong className="font-semibold text-[#211e1b]">RCI, DRDO</strong> (15+ Windows Registry checks). B.Tech IT, 2025.
                </p>

                {/* Primary CTAs */}
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <motion.a
                    href="#workbench"
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    className="keycap inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] bg-[#c73c1f] px-5 text-sm font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118]"
                  >
                    <span>Open workbench</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    className="keycap inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[#211e1b]/32 bg-[#faf5ec]/92 px-4 font-mono text-xs font-medium text-[#211e1b] transition-colors hover:border-[#b93418] hover:text-[#a83118]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume PDF</span>
                  </motion.a>
                </div>
              </div>

              {/* Elevated 4:3 Interactive Vermilion Ink Workbench filling the right side of the open spread */}
              <div className="relative flex flex-col items-center justify-center">
                <button
                  type="button"
                  onPointerDown={handleSketchTap}
                  aria-label="Send a test packet ping through the notebook illustration"
                  className="group relative w-full max-w-[440px] cursor-pointer rounded-[12px] p-1 text-left focus-visible:outline-[#a83118] lg:max-w-full"
                >
                  <motion.img
                    key={sketchBump}
                    src={heroInkSketch}
                    alt=""
                    aria-hidden="true"
                    width={920}
                    height={669}
                    initial={sketchBump === 0 ? { opacity: 0, y: 10 } : { scale: 0.975, rotate: -0.6 }}
                    animate={{ opacity: 0.96, y: 0, scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    className="pointer-events-none block h-auto w-full select-none"
                  />

                  {/* Floating monospace packet pings emitted on click/tap (desktop + mobile) */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <AnimatePresence>
                      {pings.map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ opacity: 1, y: 0, scale: 0.85 }}
                          animate={{ opacity: 0, y: -44, scale: 1.05 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          style={{ left: Math.max(16, p.x - 36), top: Math.max(8, p.y - 14) }}
                          className={`absolute rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold shadow-sm whitespace-nowrap ${
                            p.special
                              ? 'border-[#0e6f46]/55 bg-[#0e6f46] text-[#faf5ec]'
                              : 'border-[#b93418]/45 bg-[#faf5ec]/95 text-[#a83118]'
                          }`}
                        >
                          {p.label}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                </button>

                <span className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#a83118]/78">
                  TAP ILLUSTRATION TO PING
                </span>
              </div>
            </div>

            {/* Bottom Interactive Metadata Bar + Clickable PV Inspection Stamp */}
            <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[#211e1b]/14 pt-3 font-mono text-[10px] tracking-[0.08em] text-[#666058]">
              <span>CLICK THESIS · PING SKETCH · DRAG TAGS BELOW</span>

              <motion.button
                type="button"
                onClick={cycleStamp}
                whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: -6 }}
                whileTap={reduceMotion ? undefined : { scale: 0.9, rotate: -14 }}
                aria-label="Cycle inspection stamp"
                className="flex h-16 w-16 shrink-0 -rotate-12 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#b93418]/60 bg-[#faf5ec]/80 text-center text-[#b93418] shadow-sm transition-colors hover:border-[#b93418] hover:bg-[#faf5ec] sm:h-[72px] sm:w-[72px]"
              >
                <span className="flex h-[84%] w-[84%] flex-col items-center justify-center rounded-full border border-dashed border-[#b93418]/45 leading-tight">
                  <span className="text-[6px] tracking-[0.08em] sm:text-[6.5px]">{stamp.top}</span>
                  <span className="font-bold text-xs tracking-normal sm:text-sm">{stamp.mid}</span>
                  <span className="text-[6px] tracking-[0.06em] sm:text-[6.5px]">{stamp.bot}</span>
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      </TiltCard>
    </motion.div>
  )
}
