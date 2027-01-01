import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { profile } from '../modules/portfolio/content'
import { copyText } from '../modules/clipboard/copyText'
import { ChalkDoodle, SignatureMark } from './DeskArtwork'

const FIT_ITEMS = [
  {
    id: 'problems',
    label: 'Meaningful backend problems',
    hint: 'APIs, pipelines & reliable systems',
  },
  {
    id: 'craft',
    label: 'Teams that care about craft',
    hint: 'Clean code, tests & calm failure paths',
  },
  {
    id: 'role',
    label: 'Full-time SWE role',
    hint: 'India · IST — ready to ship',
  },
] as const

const COLOPHON_LINES = [
  'React 19 · TypeScript · Tailwind',
  '$ health -> 200 OK',
  '$ fallback -> ready',
  '$ coffee -> refilling',
] as const

export function ClosingNotebook() {
  const reduceMotion = useReducedMotion()
  const footerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })
  const cardY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [32, 0])
  const cardScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.97, 1])
  const [checked, setChecked] = useState<boolean[]>([true, false, false])
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const [quipIdx, setQuipIdx] = useState(0)
  const timerRef = useRef<number | null>(null)

  const matchCount = checked.filter(Boolean).length
  const allMatched = matchCount === FIT_ITEMS.length
  const [hasProblems, hasCraft, hasRole] = checked

  const pickedLabels = FIT_ITEMS.filter((_, i) => checked[i]).map((item) => item.label)
  const mailSubject =
    pickedLabels.length > 0
      ? `SWE Role — ${pickedLabels.join(' + ')}`
      : 'Hello Parsha — SWE Opportunity'
  const mailBody =
    pickedLabels.length > 0
      ? `Hi Parsha,\n\nWe're looking for:\n${pickedLabels.map((l) => `- ${l}`).join('\n')}\n\nLet's chat!`
      : 'Hi Parsha,\n\nI saw your portfolio and would love to connect.'
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  function toggleItem(index: number) {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)))
  }

  async function handleCopy() {
    const res = await copyText(profile.email)
    setCopyState(res.ok ? 'copied' : 'fallback')
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle')
      timerRef.current = null
    }, 2400)
  }

  return (
    <footer
      id="connect"
      ref={footerRef}
      className="scroll-mt-24 relative w-full overflow-x-clip border-t border-[#f0ece2]/10 pt-14 pb-12 sm:pt-20 sm:pb-14"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 68% 58% at 50% 88%, rgba(199, 60, 31, 0.12), transparent 68%)',
      }}
    >
      {/* Subtle fading grid behind closing spread */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240, 236, 226, 0.036) 1px, transparent 1px), linear-gradient(to bottom, rgba(240, 236, 226, 0.036) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 88% 85% at 50% 50%, black 22%, transparent 96%)',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 85% at 50% 50%, black 22%, transparent 96%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-4 sm:px-8">
        <div className="relative mx-auto max-w-[820px]">

        {/* Cream Rounded Closing Card — lifts onto desk on scroll and tilts gently when 3/3 match */}
        <motion.div
          style={{ y: cardY, scale: cardScale }}
          animate={reduceMotion ? undefined : { rotate: allMatched ? -0.9 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="paper-grain paper-leaves grid grid-cols-1 gap-7 rounded-[26px] bg-[#f4ece0] p-7 text-[#211e1b] shadow-[0_28px_62px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.82)] will-change-transform md:grid-cols-12 md:items-center sm:p-9"
        >
          {/* Left Human Checklist + Direct Actions */}
          <div className="flex flex-col gap-4 md:col-span-6">
            <div>
              <p className="mb-1.5 font-mono text-[11px] tracking-[0.12em] text-[#a83118] uppercase">
                Ch. 04 · Connect
              </p>
              <h2 className="font-display-serif text-4xl leading-none text-[#b93418] sm:text-5xl">
                Let’s build together
              </h2>
              <div className="mt-2 h-[2px] w-full bg-[#c73c1f]/35" />
            </div>

            <div className="flex flex-col divide-y divide-dashed divide-[#c73c1f]/30">
              {FIT_ITEMS.map((item, i) => {
                const isOn = checked[i]
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => toggleItem(i)}
                    className="group flex min-h-[48px] cursor-pointer items-start gap-3 py-2.5 text-left transition-opacity hover:opacity-85"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border-2 border-[#b93418] transition-colors ${
                        isOn ? 'bg-[#b93418] text-[#faf5ec]' : 'bg-[#faf5ec] group-hover:border-[#8e2813]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOn && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-[#211e1b] sm:text-[15px]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#666058]">
                        {item.hint}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="keycap inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border-2 border-[#b93418] bg-[#faf5ec] px-3 font-mono text-xs font-medium text-[#a83118] transition-colors hover:bg-[#f2e2cf] sm:gap-2 sm:px-3.5"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0e6f46]" aria-hidden="true" />
                    <span className="text-[#0e6f46]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={mailHref}
                title={`Subject: ${mailSubject}`}
                className="keycap inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[#c73c1f] px-3.5 text-xs font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118] sm:px-4"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email me</span>
              </a>
            </div>

            <p role="status" aria-live="polite" className="min-h-[1rem] font-mono text-[11px] text-[#a83118]">
              {copyState === 'copied' && `Copied ${profile.email} to clipboard.`}
              {copyState === 'fallback' && `Clipboard blocked — copy: ${profile.email}`}
              {copyState === 'idle' && profile.email}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#46413b]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                <Download className="h-3 w-3" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right — Progressive Vermilion Ink System Story (wired directly to the 3 checkboxes!) */}
          <div className="flex flex-col gap-2 md:col-span-6">
            <div className="dot-pad relative flex h-[248px] flex-col justify-between overflow-hidden rounded-[20px] border-[3px] border-[#c73c1f] p-4 ring-1 ring-inset ring-[#faf5ec]/75 sm:h-[296px] sm:p-5">
              {/* Header status pill */}
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.08em]">
                <span className="text-[#a83118]">BUILD CHECK · {matchCount}/3</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-semibold transition-colors ${
                    allMatched
                      ? 'bg-[#0e6f46] text-[#faf5ec]'
                      : matchCount > 0
                        ? 'bg-[#c73c1f]/14 text-[#a83118]'
                        : 'bg-[#211e1b]/8 text-[#666058]'
                  }`}
                >
                  {allMatched ? 'READY TO SHIP ✓' : matchCount === 0 ? (
                    <>
                      <span className="md:hidden">PICK ↑</span>
                      <span className="hidden md:inline">PICK ←</span>
                    </>
                  ) : 'ASSEMBLING'}
                </span>
              </div>

              {/* Live layered SVG drawing — each checkbox draws another real piece! */}
              <svg
                viewBox="0 0 320 185"
                fill="none"
                className="my-auto h-auto w-full max-w-[320px] self-center"
                aria-hidden="true"
              >
                {/* Baseline desk line */}
                <path d="M16 154 H304" stroke="#b93418" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />

                {/* Faint blueprint guide silhouettes when unchecked */}
                <rect x="26" y="64" width="96" height="72" rx="8" stroke="#b93418" strokeOpacity="0.16" strokeWidth="1.6" strokeDasharray="4 4" />
                <circle cx="174" cy="98" r="22" stroke="#b93418" strokeOpacity="0.16" strokeWidth="1.6" strokeDasharray="4 4" />
                <rect x="220" y="60" width="74" height="78" rx="8" stroke="#b93418" strokeOpacity="0.16" strokeWidth="1.6" strokeDasharray="4 4" />

                {/* LAYER 1: Meaningful backend problems -> Terminal + API route */}
                <motion.g
                  initial={false}
                  animate={{ opacity: hasProblems ? 1 : 0.14, y: hasProblems ? 0 : 4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                >
                  <rect x="26" y="64" width="96" height="72" rx="8" fill="#faf5ec" stroke="#b93418" strokeWidth="2.2" />
                  <line x1="26" y1="84" x2="122" y2="84" stroke="#b93418" strokeWidth="1.8" />
                  <circle cx="38" cy="74" r="2.2" fill="#b93418" />
                  <circle cx="47" cy="74" r="2.2" fill="#b93418" fillOpacity="0.5" />
                  <motion.path
                    d="M40 99 L49 105 L40 111 M55 111 H68"
                    stroke="#b93418"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: hasProblems ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                  />
                  <path d="M40 123 H96" stroke="#b93418" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
                </motion.g>

                {/* Connector 1 -> 2 */}
                <motion.path
                  d="M122 100 H152"
                  stroke="#b93418"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: hasProblems && hasCraft ? 1 : 0, opacity: hasProblems && hasCraft ? 1 : 0.15 }}
                  transition={{ duration: 0.28 }}
                />

                {/* LAYER 2: Teams that care about craft -> Test Shield + Verified Check + Fallback Arc */}
                <motion.g
                  initial={false}
                  animate={{ opacity: hasCraft ? 1 : 0.12, scale: hasCraft ? 1 : 0.92 }}
                  style={{ transformOrigin: '174px 98px' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                >
                  <path
                    d="M174 72 L195 81 V100 C195 114 185 123 174 128 C163 123 153 114 153 100 V81 Z"
                    fill="#faf5ec"
                    stroke="#0e6f46"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    d="M165 99 L172 106 L184 92"
                    stroke="#0e6f46"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: hasCraft ? 1 : 0 }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                  />
                  <path d="M74 136 Q174 176 257 138" stroke="#b93418" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
                </motion.g>

                {/* Connector 2 -> 3 */}
                <motion.path
                  d="M196 100 H220"
                  stroke="#0e6f46"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: hasCraft && hasRole ? 1 : 0, opacity: hasCraft && hasRole ? 1 : 0.15 }}
                  transition={{ duration: 0.28 }}
                />

                {/* LAYER 3: Full-time SWE role -> Stacked DB + Shipped Sprig */}
                <motion.g
                  initial={false}
                  animate={{ opacity: hasRole ? 1 : 0.12, y: hasRole ? 0 : 6 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                >
                  <rect x="220" y="60" width="74" height="78" rx="8" fill="#faf5ec" stroke="#b93418" strokeWidth="2.2" />
                  <ellipse cx="257" cy="84" rx="19" ry="6.5" stroke="#b93418" strokeWidth="2" />
                  <path d="M238 84 V102 C238 106 246.5 108.5 257 108.5 C267.5 108.5 276 106 276 102 V84" stroke="#b93418" strokeWidth="2" />
                  <path d="M238 102 V119 C238 123 246.5 125.5 257 125.5 C267.5 125.5 276 123 276 119 V102" stroke="#b93418" strokeWidth="2" />
                  <path d="M294 56 Q304 42 296 32 Q284 42 294 56 Z" fill="#0e6f46" fillOpacity="0.18" stroke="#0e6f46" strokeWidth="1.5" />
                  <path d="M299 58 Q312 52 310 40" stroke="#0e6f46" strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>

                {/* Celebratory ink-ring & corner sparkles popping when 3/3 */}
                <motion.g
                  initial={false}
                  animate={{ opacity: allMatched ? 1 : 0, scale: allMatched ? 1 : 0.6 }}
                  style={{ transformOrigin: '174px 40px' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <path d="M174 26 V42 M166 34 H182" stroke="#b93418" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M62 36 V46 M57 41 H67" stroke="#0e6f46" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="174" cy="98" r="30" stroke="#0e6f46" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="3 4" />
                </motion.g>
              </svg>

              {/* Dynamic bottom caption */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={matchCount}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className={`text-center font-display-serif text-2xl italic leading-tight ${
                    allMatched ? 'text-[#0e6f46]' : 'text-[#b93418]'
                  }`}
                >
                  {matchCount === 0 && 'Select what matters'}
                  {matchCount === 1 && '1 of 3 matched'}
                  {matchCount === 2 && '2 of 3 matched'}
                  {matchCount === 3 && 'Sounds like a great fit — let’s talk.'}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
        </div>
      </div>

      {/* Clean framed closing colophon + interactive terminal doodle + full-name signature */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-[1060px] flex-col items-center justify-between gap-6 border-t border-[#f0ece2]/12 px-4 pt-8 sm:flex-row sm:px-8">
        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={() => setQuipIdx((n) => (n + 1) % COLOPHON_LINES.length)}
          aria-label="Cycle footer terminal status"
          className="flex min-h-[44px] cursor-pointer flex-col items-center gap-2 rounded-[8px] px-2 text-center transition-colors hover:bg-white/[0.04] sm:flex-row sm:gap-3 sm:text-left"
        >
          <ChalkDoodle kind="terminal" className="h-9 w-9 shrink-0 opacity-85" />
          <div className="font-mono text-xs leading-relaxed text-[#cfc9bc]">
            <div className="text-[#f58266]">END OF FOLIO</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={quipIdx}
                aria-live="polite"
                initial={reduceMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.14 }}
                className="text-[11px] text-[#9f998d]"
              >
                {COLOPHON_LINES[quipIdx]}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.button>

        <SignatureMark tone="dark" decorative />

        <div className="flex flex-col items-center gap-1 font-mono text-[11px] text-[#9f998d] sm:items-end">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center text-[#f58266] transition-colors hover:text-[#faf5ec] sm:min-h-[32px]"
          >
            Return to cover ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
