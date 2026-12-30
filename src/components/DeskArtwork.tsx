import type { ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

/* Woodblock-style engineering stamp tiles down left & right rails */
const STAMP_GLYPHS: readonly { label: string; invert?: boolean; path: ReactNode }[] = [
  {
    label: 'Terminal',
    invert: true,
    path: (
      <>
        <rect x="6" y="7" width="28" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <line x1="6" y1="14" x2="34" y2="14" stroke="currentColor" strokeWidth="1.8" />
        <polyline points="12,21 16,24.5 12,28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="19" y1="28" x2="26" y2="28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    label: 'DAG Graph',
    path: (
      <>
        <circle cx="11" cy="20" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="28" cy="11" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="28" cy="29" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <path d="M14.2 18.2L24.8 12.8M14.2 21.8L24.8 27.2" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'FHIR Cross',
    invert: true,
    path: (
      <>
        <path d="M16 9h8v7h7v8h-7v7h-8v-7H9v-8h7V9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="2.2" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Database',
    path: (
      <>
        <ellipse cx="20" cy="11" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <path d="M10 11v18c0 2.2 4.5 4 10 4s10-1.8 10-4V11" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <path d="M10 20c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke="currentColor" strokeWidth="1.9" />
      </>
    ),
  },
  {
    label: 'Sanitize Shield',
    invert: true,
    path: (
      <>
        <path d="M20 7l11 4.5V20c0 6.5-4.7 11.4-11 13.5C13.7 31.4 9 26.5 9 20v-8.5L20 7z" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        <polyline points="15,20 18.5,23.5 25.5,16.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    label: 'Code Braces',
    path: (
      <>
        <path d="M15 9c-3 0-4 2-4 5v3c0 2-1.5 3-3 3 1.5 0 3 1 3 3v3c0 3 1 5 4 5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M25 9c3 0 4 2 4 5v3c0 2 1.5 3 3 3-1.5 0-3 1-3 3v3c0 3-1 5-4 5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Git Branch',
    invert: true,
    path: (
      <>
        <circle cx="13" cy="11" r="3" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="13" cy="29" r="3" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="27" cy="17" r="3" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <line x1="13" y1="14" x2="13" y2="26" stroke="currentColor" strokeWidth="2.1" />
        <path d="M16 29c8 0 11-4 11-9" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </>
    ),
  },
  {
    label: 'Audit Pulse',
    path: (
      <>
        <rect x="7" y="7" width="26" height="26" rx="5" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <polyline points="10,21 15,21 18,14 22,27 25,18 30,21" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
]

export function StampRail({ side }: { side: 'left' | 'right' }) {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  // Smooth 0.45x opposite-direction scroll parallax wrapping seamlessly per 384px cycle
  const y = useTransform(scrollY, (v) => {
    if (reduceMotion) return 0
    const cycle = 384
    const shift = (v * 0.45) % cycle
    return side === 'left' ? -shift : shift - cycle
  })

  const ordered = side === 'left' ? STAMP_GLYPHS : [...STAMP_GLYPHS].reverse()
  // 4 copies per half = 1536px per half (3072px track), zero cutoff even on 1440px tall screens
  const half = [...ordered, ...ordered, ...ordered, ...ordered]
  const tiles = [...half, ...half]

  return (
    <aside
      aria-hidden="true"
      className={`rail-frame pointer-events-auto fixed top-0 bottom-0 z-[var(--z-rail)] hidden w-[var(--rail-w)] overflow-hidden xl:block ${
        side === 'left' ? 'left-0 border-r border-white/10' : 'right-0 border-l border-white/10'
      }`}
    >
      <motion.div
        style={{ y }}
        className="flex flex-col gap-2 py-2 will-change-transform"
      >
        {tiles.map((glyph, i) => (
          <div
            key={`${side}-${glyph.label}-${i}`}
            className={`mx-auto flex h-[40px] w-[40px] items-center justify-center rounded-[5px] border transition-transform hover:scale-105 ${
              glyph.invert
                ? 'border-[#9c2b14] bg-[#c73c1f] text-[#171615]'
                : 'border-[#c73c1f]/65 bg-[#1b1b1a] text-[#eb5f3f]'
            }`}
          >
            <svg viewBox="0 0 40 40" className="h-8 w-8">
              {glyph.path}
            </svg>
          </div>
        ))}
      </motion.div>
    </aside>
  )
}

/* Slim mobile/tablet scroll-coupled micro-rail along top-under-dock / bottom edge */
export function MobileScrollTrack() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  if (reduceMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[var(--z-rail)] h-[3px] bg-[#f4ece0]/10 xl:hidden"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#c73c1f] via-[#eb5f3f] to-[#f4bc4f]"
      />
    </div>
  )
}

/* Vermilion "PV" inspection chop seal (replaces generic smiley marks) */
export function PVChop({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[4px] border-[1.8px] border-current font-mono text-[11px] font-semibold leading-none tracking-tight ${className}`}
    >
      PV
    </span>
  )
}

/* Font-shift-proof full-name drafting signature ("Parsha Venkata Vas" + PV chop) */
export function SignatureMark({
  className = '',
  tone = 'light',
  decorative = false,
}: {
  className?: string
  tone?: 'light' | 'dark'
  decorative?: boolean
}) {
  const colorClass = tone === 'light' ? 'text-[#b93418]' : 'text-[#eb5f3f]'
  return (
    <div
      aria-hidden={decorative ? true : undefined}
      className={`inline-flex max-w-full flex-col gap-1 ${colorClass} ${className}`}
    >
      <div className="inline-flex items-center gap-2.5">
        <span className="font-display-serif text-[clamp(1.9rem,3.2vw,2.55rem)] italic leading-none tracking-[-0.015em]">
          Parsha Venkata Vas
        </span>
        <PVChop className="h-6 w-7" />
      </div>
      <span
        aria-hidden="true"
        className="h-[2px] w-full rounded-full bg-current opacity-65"
        style={{ clipPath: 'polygon(0 25%, 35% 0%, 72% 45%, 100% 20%, 100% 100%, 0 100%)' }}
      />
    </div>
  )
}

/* Backend-native chalk marginalia (replaces rubber duck/mug/plane/smilies) */
type DoodleKind = 'breaker' | 'backoff' | 'packet' | 'terminal' | 'json' | 'regtree' | 'git'

const CHALK_PATHS: Record<DoodleKind, ReactNode> = {
  breaker: (
    <>
      <circle cx="14" cy="40" r="5" strokeWidth="2.2" />
      <circle cx="64" cy="40" r="5" strokeWidth="2.2" />
      <line x1="19" y1="40" x2="50" y2="22" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M54 20 L62 29" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="39" y1="54" x2="39" y2="66" strokeWidth="1.8" />
      <line x1="27" y1="60" x2="51" y2="60" strokeWidth="1.8" />
    </>
  ),
  backoff: (
    <>
      <polyline points="8,62 20,62 20,52 34,52 34,38 50,38 50,18 68,18" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="8" y1="68" x2="70" y2="68" strokeWidth="1.5" opacity="0.6" />
      <circle cx="50" cy="18" r="2.6" fill="currentColor" />
    </>
  ),
  packet: (
    <>
      <rect x="10" y="22" width="46" height="32" rx="4" strokeWidth="2.1" />
      <polyline points="12,24 33,40 54,24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 38 H72 M67 32 L73 38 L67 44" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  terminal: (
    <>
      <rect x="10" y="14" width="58" height="44" rx="6" strokeWidth="2.2" />
      <line x1="10" y1="25" x2="68" y2="25" strokeWidth="1.7" />
      <polyline points="21,36 28,42 21,48" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="34" y1="48" x2="48" y2="48" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 64 H54" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  json: (
    <>
      <path d="M25 14 C17 14, 15 19, 15 26 L15 32 C15 37, 11 39, 8 39 C11 39, 15 41, 15 46 L15 52 C15 59, 17 64, 25 64" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M53 14 C61 14, 63 19, 63 26 L63 32 C63 37, 67 39, 70 39 C67 39, 63 41, 63 46 L63 52 C63 59, 61 64, 53 64" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="31" cy="39" r="2.2" fill="currentColor" />
      <line x1="39" y1="34" x2="39" y2="45" strokeWidth="2" strokeLinecap="round" />
      <circle cx="47" cy="39" r="2.2" fill="currentColor" />
    </>
  ),
  regtree: (
    <>
      <rect x="12" y="14" width="16" height="12" rx="2" strokeWidth="2" />
      <path d="M20 26 V58 M20 40 H44 M20 58 H44" strokeWidth="2" strokeLinecap="round" />
      <rect x="44" y="34" width="22" height="12" rx="2" strokeWidth="2" />
      <rect x="44" y="52" width="22" height="12" rx="2" strokeWidth="2" />
    </>
  ),
  git: (
    <>
      <circle cx="24" cy="18" r="6" strokeWidth="2.2" />
      <circle cx="24" cy="58" r="6" strokeWidth="2.2" />
      <circle cx="56" cy="34" r="6" strokeWidth="2.2" />
      <line x1="24" y1="24" x2="24" y2="52" strokeWidth="2.2" />
      <path d="M30 58 C48 58, 56 50, 56 40" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
}

export function ChalkDoodle({
  kind,
  className = '',
}: {
  kind: DoodleKind
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 78 76"
      fill="none"
      stroke="currentColor"
      className={`pointer-events-none select-none text-[#e7e1d5]/72 ${className}`}
      aria-hidden="true"
    >
      {CHALK_PATHS[kind]}
    </svg>
  )
}

/* Crisp SVG Paperclip accent pinned to torn paper scraps */
export function PaperClip({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 54"
      fill="none"
      className={`pointer-events-none h-11 w-6 text-[#85827c] drop-shadow-sm ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 18 V39 C8 46, 20 46, 20 39 V13 C20 5, 6 5, 6 13 V36 C6 41, 14 41, 14 36 V16"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Textured translucent drafting masking tape pinning index cards */
export function MaskingTape({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-5 w-16 shadow-sm ${className}`}
      style={{
        backgroundColor: 'rgba(235, 226, 207, 0.66)',
        backgroundImage:
          'repeating-linear-gradient(125deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 6px)',
        clipPath: 'polygon(0 6%, 4% 0%, 96% 2%, 100% 10%, 98% 92%, 94% 100%, 4% 98%, 0 90%)',
      }}
    />
  )
}
