import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { flagshipProjects } from '../modules/portfolio/content'
import {
  PIPELINE_MODE_ORDER,
  PIPELINE_MODES,
  PIPELINE_STAGES,
  SAMPLE_METRICS,
  type PipelineMode,
} from '../modules/pipelineSim/machine'
import { MaskingTape } from './DeskArtwork'

interface FieldLabSheetProps {
  pipelineMode: PipelineMode
  onModeChange: (mode: PipelineMode) => void
  onOpenProject: (slug: string) => void
}

const PROOF_CARDS = [
  { v: '-40%', k: 'Manual effort cut', s: 'Multiplier AI · Python APIs' },
  { v: '630+', k: 'Wards analyzed', s: 'RTGS pipeline · < 5 min' },
  { v: '15+', k: 'Audit parameters', s: 'RCI, DRDO · Windows Reg' },
  { v: '7.9/10', k: 'B.Tech IT CGPA', s: 'GRIT · 2021–2025' },
] as const

export function FieldLabSheet({
  pipelineMode,
  onModeChange,
  onOpenProject,
}: FieldLabSheetProps) {
  const reduceMotion = useReducedMotion()
  const sheetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ['start end', 'center center'],
  })
  const sheetY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [34, 0])
  const sheetScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.975, 1])
  const traceScale = useTransform(scrollYProgress, [0.15, 0.92], reduceMotion ? [1, 1] : [0, 1])
  const [selectedStageId, setSelectedStageId] = useState<string>('insights')
  const spec = PIPELINE_MODES[pipelineMode]
  const rtgsArch = flagshipProjects.find((p) => p.slug === 'rtgs-governance-analytics')?.architecture ?? []
  const selectedDetail = rtgsArch.find((a) => a.id === selectedStageId) ?? rtgsArch[0]

  return (
    <section
      id="pipeline"
      aria-label="Verified proof and live RTGS pipeline"
      className="scroll-mt-24 mx-auto w-full max-w-[1120px] px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-[#f58266] uppercase">
            Ch. 02 · Architecture &amp; Proof
          </p>
          <h2 className="font-display-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none text-[#f0ece2]">
            Proof &amp; <em className="italic text-[#eb5f3f]">live pipeline</em>
          </h2>
          <p className="mt-2 font-mono text-xs text-[#cfc9bc]">
            Verified numbers and an interactive RTGS 5-agent walkthrough.
          </p>
        </div>
      </div>

      {/* Relocated Proof Strip (4 crisp pinned receipt tiles settling onto desk on scroll) */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {PROOF_CARDS.map((stat, i) => (
          <motion.div
            key={stat.k}
            initial={reduceMotion ? false : { opacity: 0, y: 20, rotate: i % 2 === 0 ? -2.2 : 2.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -0.6 : 0.7 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="graph-paper window-shadow relative rounded-[10px] p-5 pt-6 text-[#211e1b] transition-transform hover:-translate-y-0.5"
          >
            <MaskingTape className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2" />
            <div className="font-mono text-3xl font-semibold tabular-nums text-[#b93418] sm:text-4xl">
              {stat.v}
            </div>
            <div className="mt-1 text-sm font-semibold text-[#211e1b]">{stat.k}</div>
            <div className="mt-0.5 font-mono text-xs text-[#666058]">{stat.s}</div>
          </motion.div>
        ))}
      </div>

      {/* Relocated Live RTGS 5-Agent Schematic Sheet (slides & scales gently onto the desk on scroll) */}
      <motion.div
        ref={sheetRef}
        style={{ y: sheetY, scale: sheetScale }}
        className="leather-cover relative rounded-[22px] p-[8px] pb-[14px] will-change-transform sm:rounded-[26px] sm:p-[10px] sm:pb-[16px]"
      >
        <div className="paper-leaves rounded-[15px] sm:rounded-[18px]">
          <div className="graph-paper flex flex-col gap-5 rounded-[15px] p-6 text-[#211e1b] ring-1 ring-inset ring-[#211e1b]/8 sm:rounded-[18px] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#a83118]">
                  Interactive walkthrough · Khammam sample output
                </p>
                <h3 className="font-display-serif text-3xl text-[#211e1b] sm:text-4xl">
                  RTGS 5-Agent <em className="italic text-[#b93418]">pipeline</em>
                </h3>
              </div>

              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#c73c1f]/45 bg-[#faf5ec] px-3 py-1.5 font-mono text-xs leading-snug text-[#a83118] sm:rounded-full sm:py-1"
              >
                <span aria-hidden="true">{spec.glyph}</span>
                <span>{spec.statusText}</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {PIPELINE_MODE_ORDER.map((id) => {
                const item = PIPELINE_MODES[id]
                const active = id === pipelineMode
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onModeChange(id)}
                    className={`keycap min-h-[40px] whitespace-nowrap rounded-full border px-2 font-mono text-[11px] transition-colors sm:px-3.5 sm:text-xs [@media(pointer:coarse)]:min-h-[44px] ${
                      active
                        ? 'border-[#a83118] bg-[#c73c1f] text-[#faf5ec]'
                        : 'border-[#211e1b]/25 bg-[#faf5ec]/90 text-[#46413b] hover:border-[#c73c1f] hover:text-[#a83118]'
                    }`}
                  >
                    <span aria-hidden="true">{item.glyph}</span> {item.label}
                  </button>
                )
              })}
            </div>

            {/* Scroll-linked hairline trace running across the 5-stage pipeline */}
            <div aria-hidden="true" className="h-[2px] w-full overflow-hidden rounded-full bg-[#c73c1f]/14">
              <motion.div
                style={{ scaleX: traceScale, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#c73c1f]/70"
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
              {PIPELINE_STAGES.map((stage) => {
                const active = spec.activeStageIds.includes(stage.id)
                const selected = stage.id === selectedStageId
                const isInsights = stage.id === 'insights'
                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    aria-pressed={selected}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`flex min-h-[48px] cursor-pointer flex-row items-center gap-3 rounded-[8px] border-2 p-3 text-left transition-colors sm:flex-col sm:items-stretch sm:justify-between sm:gap-2 sm:p-3.5 ${
                      selected
                        ? 'border-[#b93418] bg-[#faf5ec] ring-2 ring-[#b93418]/25 sm:-translate-y-0.5'
                        : active
                          ? 'border-[#c73c1f]/75 bg-[#faf5ec] shadow-sm sm:hover:-translate-y-0.5'
                          : 'border-[#211e1b]/18 bg-[#efe5d4]/70 opacity-65 hover:opacity-90'
                    }`}
                  >
                    <div className="flex shrink-0 items-center justify-between gap-1.5 font-mono text-xs text-[#a83118]">
                      <span className="tabular-nums">{stage.index}</span>
                      <span className="flex items-center gap-1">
                        {isInsights && pipelineMode === 'fallback' && (
                          <span aria-hidden="true">↺</span>
                        )}
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-transform ${selected ? 'scale-125 bg-[#b93418]' : active ? 'bg-[#0e6f46]' : 'bg-[#211e1b]/25'}`}
                        />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#211e1b]">{stage.title}</div>
                      <div className="text-xs text-[#46413b]">{stage.sublabel}</div>
                    </div>
                    <div className="shrink-0 font-mono text-xs font-medium text-[#a83118] tabular-nums">
                      {isInsights && pipelineMode === 'fallback' ? 'Pure Python' : stage.meta}
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Miniature Stage Inspector Slip */}
            <AnimatePresence mode="wait">
              {selectedDetail && (
                <motion.div
                  key={selectedDetail.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[8px] border border-dashed border-[#b93418]/40 bg-[#faf5ec]/90 px-3.5 py-2.5 text-xs text-[#46413b]"
                >
                  <span className="rounded bg-[#b93418]/12 px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#a83118]">
                    {selectedDetail.label}
                  </span>
                  <span className="leading-relaxed">{selectedDetail.detail}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Live sample telemetry strip */}
            <div className="grid grid-cols-2 gap-2 border-t border-[#c73c1f]/25 pt-4 sm:grid-cols-5">
              {SAMPLE_METRICS.map((m) => {
                const active = spec.highlightMetricKey === m.key
                return (
                  <div
                    key={m.key}
                    className={`rounded-[6px] border px-3 py-2 last:col-span-2 sm:last:col-span-1 ${
                      active
                        ? 'border-[#c73c1f]/60 bg-[#faf5ec]'
                        : 'border-[#211e1b]/10 bg-[#faf5ec]/65'
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#666058]">{m.label}</div>
                    <div className={`font-mono text-lg font-semibold tabular-nums ${active ? 'text-[#b93418]' : 'text-[#211e1b]'}`}>
                      {m.value}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="max-w-[65ch] text-xs leading-relaxed text-[#46413b] sm:text-sm">
                {spec.summary}
              </p>
              <button
                type="button"
                onClick={() => onOpenProject('rtgs-governance-analytics')}
                className="keycap inline-flex min-h-[42px] items-center rounded-full bg-[#211e1b] px-4 font-mono text-xs text-[#faf5ec] transition-colors hover:bg-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
              >
                Open full notes →
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
