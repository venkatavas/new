import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, Eraser } from 'lucide-react'
import { profile } from '../modules/portfolio/content'
import { copyText } from '../modules/clipboard/copyText'
import { ChalkDoodle, SignatureMark } from './DeskArtwork'

const FIT_ITEMS = [
  'Production REST APIs & data pipelines',
  'Tests, logs, and clean failure paths',
  'Full-time SWE role (India · IST)',
] as const

const INK_WELLS = [
  { id: 'vermilion', label: 'Vermilion ink', hex: '#b93418' },
  { id: 'carbon', label: 'Carbon ink', hex: '#211e1b' },
  { id: 'forest', label: 'Forest ink', hex: '#0e6f46' },
] as const

export function ClosingNotebook() {
  const reduceMotion = useReducedMotion()
  const [checked, setChecked] = useState<boolean[]>([true, true, true])
  const [inkHex, setInkHex] = useState<string>(INK_WELLS[0].hex)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const [hasInk, setHasInk] = useState(false)
  const allMatched = checked.every(Boolean)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timerRef = useRef<number | null>(null)
  const drawingRef = useRef(false)
  const lastRef = useRef<{ x: number; y: number } | null>(null)

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const nextW = Math.round(rect.width * dpr)
    const nextH = Math.round(rect.height * dpr)
    if (canvas.width === nextW && canvas.height === nextH) return
    canvas.width = nextW
    canvas.height = nextH
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.strokeStyle = inkHex
    ctx.fillStyle = inkHex
    ctx.lineWidth = 2.6
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [inkHex])

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    ctx.strokeStyle = inkHex
    ctx.fillStyle = inkHex
  }, [inkHex])

  useEffect(() => {
    syncCanvasSize()
    const canvas = canvasRef.current
    if (!canvas || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(syncCanvasSize)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [syncCanvasSize])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  function handleDown(e: React.PointerEvent<HTMLCanvasElement>) {
    syncCanvasSize()
    e.currentTarget.setPointerCapture(e.pointerId)
    drawingRef.current = true
    const pt = getPoint(e)
    lastRef.current = pt
    const ctx = canvasRef.current?.getContext('2d')
    if (ctx) {
      ctx.beginPath()
      ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2)
      ctx.fill()
      if (!hasInk) setHasInk(true)
    }
  }

  function handleMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    const ctx = canvasRef.current?.getContext('2d')
    const prev = lastRef.current
    if (!ctx || !prev) return
    const next = getPoint(e)
    ctx.beginPath()
    ctx.moveTo(prev.x, prev.y)
    ctx.lineTo(next.x, next.y)
    ctx.stroke()
    lastRef.current = next
    if (!hasInk) setHasInk(true)
  }

  function handleUp() {
    drawingRef.current = false
    lastRef.current = null
  }

  function clearCanvas() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.restore()
    setHasInk(false)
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
      className="relative w-full overflow-x-clip border-t border-[#f0ece2]/10 pt-14 pb-12 sm:pt-20 sm:pb-14"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 68% 58% at 50% 88%, rgba(199, 60, 31, 0.14), transparent 68%), radial-gradient(ellipse 80% 50% at 50% 10%, rgba(250, 245, 236, 0.045), transparent 62%)',
      }}
    >
      {/* Fading blueprint drafting grid behind closing spread */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240, 236, 226, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(240, 236, 226, 0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 88% 85% at 50% 50%, black 22%, transparent 96%)',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 85% at 50% 50%, black 22%, transparent 96%)',
        }}
      />

      {/* Corner registration crosshairs & balanced wide-screen chalk doodles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="600" cy="210" r="340" fill="none" stroke="#f0ece2" strokeOpacity="0.045" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M48 44 H72 M60 32 V56" stroke="#c73c1f" strokeOpacity="0.28" strokeWidth="1.2" />
        <path d="M1128 44 H1152 M1140 32 V56" stroke="#c73c1f" strokeOpacity="0.28" strokeWidth="1.2" />
        <path d="M48 376 H72 M60 364 V388" stroke="#c73c1f" strokeOpacity="0.28" strokeWidth="1.2" />
        <path d="M1128 376 H1152 M1140 364 V388" stroke="#c73c1f" strokeOpacity="0.28" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-4 sm:px-8">
        <div className="relative mx-auto max-w-[820px]">
          <ChalkDoodle
            kind="packet"
            className="pointer-events-none absolute -left-24 top-10 hidden h-16 w-16 -rotate-6 opacity-65 lg:block"
          />
          <ChalkDoodle
            kind="git"
            className="pointer-events-none absolute -left-20 bottom-14 hidden h-14 w-14 rotate-6 opacity-55 xl:block"
          />
          <ChalkDoodle
            kind="breaker"
            className="pointer-events-none absolute -right-24 top-16 hidden h-16 w-16 rotate-6 opacity-65 lg:block"
          />
          <ChalkDoodle
            kind="regtree"
            className="pointer-events-none absolute -right-20 bottom-12 hidden h-14 w-14 -rotate-6 opacity-55 xl:block"
          />

        {/* Cream Rounded Closing Card with physical paper fiber & top rim */}
        <div className="paper-grain paper-leaves grid grid-cols-1 gap-7 rounded-[26px] bg-[#f4ece0] p-7 text-[#211e1b] shadow-[0_28px_62px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.82)] md:grid-cols-12 md:items-center sm:p-9">
          {/* Left Checklist + Contact Stamps */}
          <div className="flex flex-col gap-5 md:col-span-6">
            <div>
              <h2 className="font-display-serif text-4xl leading-none text-[#b93418] sm:text-5xl">
                Good fit check
              </h2>
              <div className="mt-2 h-[2px] w-full bg-[#c73c1f]/35" />
            </div>

            <div className="flex flex-col divide-y divide-dashed divide-[#c73c1f]/35">
              {FIT_ITEMS.map((label, i) => {
                const isOn = checked[i]
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() =>
                      setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
                    }
                    className="flex min-h-[44px] items-center gap-3 py-2 text-left text-sm font-medium text-[#a83118] transition-opacity hover:opacity-80 sm:text-base"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#b93418] transition-colors ${
                        isOn ? 'bg-[#b93418] text-[#faf5ec]' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      {isOn && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence>
              {allMatched && (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#0e6f46]/35 bg-[#0e6f46]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0e6f46]"
                >
                  <Check className="h-3 w-3 stroke-[2.6]" aria-hidden="true" />
                  <span>3/3 match — let’s talk</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="keycap inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border-2 border-[#b93418] bg-[#faf5ec] px-4 font-mono text-xs font-medium text-[#a83118] transition-colors hover:bg-[#f2e2cf]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0e6f46]" aria-hidden="true" />
                    <span className="text-[#0e6f46]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="keycap inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[#c73c1f] px-4 text-xs font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>

            <p role="status" aria-live="polite" className="min-h-[1rem] font-mono text-xs text-[#a83118]">
              {copyState === 'copied' && 'Copied email address to clipboard.'}
              {copyState === 'fallback' && `Clipboard blocked — copy: ${profile.email}`}
            </p>

            <div className="flex items-center gap-4 font-mono text-xs text-[#46413b]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right HiDPI Interactive Vermilion Ink Pad */}
          <div className="flex flex-col gap-2 md:col-span-6">
            <div className="dot-pad relative overflow-hidden rounded-[20px] border-[4px] border-[#c73c1f] ring-1 ring-inset ring-[#faf5ec]/70">
              <canvas
                ref={canvasRef}
                onPointerDown={handleDown}
                onPointerMove={handleMove}
                onPointerUp={handleUp}
                onPointerCancel={handleUp}
                aria-label="Interactive ink pad — sketch a DAG or note with mouse or touch"
                className="block h-[240px] w-full touch-none cursor-crosshair sm:h-[268px]"
              />
              {!hasInk && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 px-4 text-center">
                  <span className="font-display-serif text-3xl italic text-[#b93418]">
                    sketch a DAG or note
                  </span>
                  <span className="font-mono text-[11px] text-[#46413b]">
                    (local ink pad · resets on refresh)
                  </span>
                </div>
              )}
              {/* Miniature 3-color fountain-pen ink wells */}
              <div
                role="group"
                aria-label="Ink color"
                className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full border border-[#211e1b]/14 bg-[#faf5ec]/92 px-2 py-1 shadow-sm"
              >
                {INK_WELLS.map((well) => {
                  const active = well.hex === inkHex
                  return (
                    <button
                      key={well.id}
                      type="button"
                      aria-label={well.label}
                      aria-pressed={active}
                      onClick={() => setInkHex(well.hex)}
                      className={`h-4 w-4 cursor-pointer rounded-full transition-transform ${
                        active ? 'scale-110 ring-2 ring-[#211e1b]/55 ring-offset-1 ring-offset-[#faf5ec]' : 'opacity-75 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: well.hex }}
                    />
                  )
                })}
              </div>

              {hasInk && (
                <button
                  type="button"
                  onClick={clearCanvas}
                  aria-label="Clear sketch"
                  className="keycap absolute right-2.5 bottom-2.5 inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#211e1b]/90 px-3 font-mono text-[11px] text-[#faf5ec] hover:bg-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
                >
                  <Eraser className="h-3 w-3" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Full-width calm vermilion engineering marquee (click smooth-scrolls to top) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className="footer-marquee group relative z-10 mt-14 block w-full overflow-hidden border-y border-[#c73c1f]/32 bg-[#161716]/78 py-3.5 text-left transition-colors hover:border-[#eb5f3f]/65 hover:bg-[#1a1817]/90"
      >
        <div className="footer-marquee-track flex w-max items-center gap-7 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-[#cfc9bc]">
          {[0, 1].map((dup) => (
            <span key={dup} aria-hidden={dup === 1} className="flex items-center gap-7">
              <span className="text-[#f58266] group-hover:text-[#faf5ec]">↑ BACK TO TOP</span>
              <span className="text-[#c73c1f]">·</span>
              <span>PYTHON 3.11+</span>
              <span className="text-[#c73c1f]">·</span>
              <span>REST APIS</span>
              <span className="text-[#c73c1f]">·</span>
              <span>FHIR R4</span>
              <span className="text-[#c73c1f]">·</span>
              <span>5-AGENT ETL</span>
              <span className="text-[#c73c1f]">·</span>
              <span>−40% MANUAL OPS</span>
              <span className="text-[#c73c1f]">·</span>
              <span>630+ WARDS</span>
              <span className="text-[#c73c1f]">·</span>
              <span>RCI DRDO</span>
              <span className="text-[#c73c1f]">·</span>
              <span>SPRING BOOT RBAC</span>
              <span className="text-[#c73c1f]">·</span>
              <span>REHYPE-SANITIZE</span>
              <span className="text-[#c73c1f]">·</span>
              <span>IST GMT +5:30</span>
              <span className="text-[#c73c1f]">·</span>
            </span>
          ))}
        </div>
      </button>

      {/* Clean framed closing colophon + full-name signature */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1060px] flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <ChalkDoodle kind="terminal" className="h-10 w-10 shrink-0 opacity-85" />
          <div className="font-mono text-xs leading-relaxed text-[#cfc9bc]">
            <div className="text-[#f58266]">END OF FOLIO · 001</div>
            <div className="text-[11px] text-[#9f998d]">React 19 · TypeScript · Tailwind · IST (GMT +5:30)</div>
          </div>
        </div>

        <SignatureMark tone="dark" decorative />

        <div className="flex flex-col items-center gap-1 font-mono text-[11px] text-[#9f998d] sm:items-end">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a
            href="#top"
            className="text-[#f58266] transition-colors hover:text-[#faf5ec]"
          >
            Return to cover ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
