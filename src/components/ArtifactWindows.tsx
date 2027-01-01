import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'
import {
  PIPELINE_MODE_ORDER,
  PIPELINE_MODES,
  SAMPLE_METRICS,
  type PipelineMode,
} from '../modules/pipelineSim/machine'
import { flagshipProjects, secondaryBuilds, type ProjectItem } from '../modules/portfolio/content'
import { PaperClip } from './DeskArtwork'
import { TiltCard } from './TiltCard'

interface ArtifactWindowsProps {
  pipelineMode: PipelineMode
  onModeChange: (mode: PipelineMode) => void
  onOpenProject: (slug: string) => void
}

function getProject(slug: string): ProjectItem {
  const found = flagshipProjects.find((p) => p.slug === slug)
  if (!found) throw new Error(`Missing project slug: ${slug}`)
  return found
}

export function ArtifactWindows({
  pipelineMode,
  onModeChange,
  onOpenProject,
}: ArtifactWindowsProps) {
  const reduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  const matRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: matRef,
    offset: ['start end', 'end start'],
  })
  const enableDrift = !reduceMotion && isDesktop
  // Multi-plane drafting-mat depth on desktop only; crisp flat alignment on tablet/mobile
  const noteOneY = useTransform(scrollYProgress, [0, 1], enableDrift ? [32, -30] : [0, 0])
  const noteOneR = useTransform(scrollYProgress, [0, 1], enableDrift ? [3.6, -1] : [0, 0])
  const noteTwoY = useTransform(scrollYProgress, [0, 1], enableDrift ? [36, -32] : [0, 0])
  const noteTwoR = useTransform(scrollYProgress, [0, 1], enableDrift ? [-3.8, 1.2] : [0, 0])
  const leftPlaneY = useTransform(scrollYProgress, [0, 1], enableDrift ? [18, -14] : [0, 0])
  const rightPlaneY = useTransform(scrollYProgress, [0, 1], enableDrift ? [26, -20] : [0, 0])

  const [ehrMode, setEhrMode] = useState<'demo' | 'sandbox'>('demo')
  const [mdView, setMdView] = useState<'clean' | 'raw'>('clean')
  const [apiState, setApiState] = useState<'valid' | 'bad'>('valid')
  const [rbacRole, setRbacRole] = useState<'guest' | 'user' | 'admin'>('user')

  const rtgs = getProject('rtgs-governance-analytics')
  const ehr = getProject('ehr-integration-dashboard')
  const md = getProject('markdown-renderer')
  const support = getProject('ai-support-assistant')
  const rbac = getProject('movie-review-system')
  const spec = PIPELINE_MODES[pipelineMode]

  const cardMetrics = SAMPLE_METRICS.filter(
    (m) => m.key === 'records' || m.key === 'critical' || m.key === 'runtime',
  )

  return (
    <section
      id="workbench"
      ref={matRef}
      aria-label="Interactive project workbench"
      className="scroll-mt-24 relative mx-auto w-full max-w-[1180px] overflow-x-clip px-4 py-12 sm:px-8 sm:py-24"
    >
      {/* Numbered craft cutting-mat grid backdrop with crisp registration crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 inset-y-8 rounded-[18px] border border-[#e7e1d5]/14 sm:inset-x-6"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,236,226,0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,236,226,0.048) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <div className="flex justify-between px-4 pt-2 font-mono text-[11px] text-[#e7e1d5]/42">
          {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map((n, i) => (
            <span key={n} className={i % 2 === 1 ? 'hidden sm:inline' : ''}>
              {n}
            </span>
          ))}
        </div>
      </div>

      {/* Section header */}
      <div className="relative z-10 mb-10 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
        <div>
          <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-[#f58266] uppercase">
            Ch. 01 · Shipped Builds
          </p>
          <h2 className="font-display-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none text-[#f0ece2]">
            On the <em className="italic text-[#eb5f3f]">cutting mat</em>
          </h2>
          <p className="mt-2 font-mono text-xs text-[#cfc9bc]">
            Five shipped builds. Click any card for notes.
          </p>
        </div>
      </div>

      {/* BAND 1 — RTGS Terminal + Torn Note + EHR Tablet */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {/* 01 · RTGS Window */}
        <motion.div style={{ y: leftPlaneY }} className="md:col-span-1 lg:col-span-5">
          <TiltCard baseRotate={-1.8} maxTilt={5.5}>
            <div className="window-shadow overflow-hidden rounded-[18px] border-[5px] border-[#f4ece0] bg-[#14161a] ring-1 ring-inset ring-black/25">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#1d2026] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#eb5f3f]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f4bc4f]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3fd497]" />
                </div>
                <span className="font-mono text-[11px] text-[#cfc9bc]">rtgs-cli · python 3.11</span>
              </div>

              <div className="flex flex-col gap-3.5 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-[#f0ece2]">{rtgs.title}</h3>
                    <p role="status" aria-live="polite" className="font-mono text-xs text-[#3fd497]">
                      <span aria-hidden="true">{spec.glyph}</span> {spec.statusText}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#eb5f3f]/45 bg-[#eb5f3f]/15 px-2.5 py-0.5 font-mono text-xs text-[#f58266]">
                    {rtgs.year}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {PIPELINE_MODE_ORDER.map((id) => {
                    const active = id === pipelineMode
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onModeChange(id)}
                        className={`keycap min-h-[36px] rounded-[6px] border px-2.5 font-mono text-xs transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                          active
                            ? 'border-[#3fd497] bg-[#3fd497]/15 text-[#f0ece2]'
                            : 'border-white/15 bg-white/5 text-[#cfc9bc] hover:border-white/35'
                        }`}
                      >
                        {PIPELINE_MODES[id].label}
                      </button>
                    )
                  })}
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-[10px] border border-white/10 bg-black/30 p-3 font-mono">
                  {cardMetrics.map((m) => (
                    <div key={m.key}>
                      <div className="text-xs text-[#9f998d]">{m.label === 'Critical wards' ? 'Critical' : m.label}</div>
                      <div
                        className={`text-sm font-semibold tabular-nums whitespace-nowrap sm:text-base ${
                          m.key === 'critical'
                            ? 'text-[#f58266]'
                            : m.key === 'runtime'
                              ? 'text-[#3fd497]'
                              : 'text-[#f0ece2]'
                        }`}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(rtgs.slug)}
                    className="keycap inline-flex min-h-[40px] items-center rounded-[8px] bg-[#c73c1f] px-3.5 text-xs font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
                  >
                    Case study
                  </button>
                  {rtgs.demo && (
                    <a
                      href={rtgs.demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] border border-white/25 px-3 text-xs text-[#f0ece2] transition-colors hover:border-[#eb5f3f] hover:text-[#f58266] [@media(pointer:coarse)]:min-h-[44px]"
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>2-min demo</span>
                    </a>
                  )}
                  {rtgs.repo.kind === 'public' && (
                    <a
                      href={rtgs.repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View code for RTGS Governance Analytics"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-[8px] border border-white/25 px-3 font-mono text-xs text-[#f0ece2] hover:border-[#eb5f3f] hover:text-[#f58266] [@media(pointer:coarse)]:min-h-[44px]"
                    >
                      <span>View code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Torn Ruled-Paper Belief Note #1 (scroll-coupled floating depth) */}
        <motion.div
          style={{ y: noteOneY, rotate: noteOneR }}
          className="relative flex flex-col items-center md:order-3 md:col-span-2 lg:order-none lg:col-span-2"
        >
          <div className="scrap-shadow relative">
            {/* Miniature vermilion push-pin */}
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#eb5f3f] to-[#8e2813] shadow-[0_2px_4px_rgba(0,0,0,0.45)] ring-1 ring-[#faf5ec]/40"
            />
            <div className="ruled-scrap w-full max-w-[210px] px-5 py-5 pt-7 text-[#211e1b] sm:px-6 sm:py-7 sm:pt-8">
              <p className="font-display-serif text-3xl leading-[1.02]">
                Fail soft,
                <br />
                <em className="italic text-[#a83118]">log loud.</em>
              </p>
            </div>
          </div>
        </motion.div>

        {/* 02 · EHR Integration Dashboard Tablet Window */}
        <motion.div style={{ y: rightPlaneY }} className="md:order-2 md:col-span-1 lg:order-none lg:col-span-5">
          <TiltCard baseRotate={1.9} maxTilt={5.5} glareTone="light">
            <div className="window-shadow overflow-hidden rounded-[18px] border-[5px] border-[#f4ece0] bg-[#faf7f2] text-[#211e1b] ring-1 ring-inset ring-[#211e1b]/10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#211e1b]/10 bg-[#eee4d4] px-4 py-2.5">
                <span className="font-mono text-[11px] font-medium text-[#46413b]">
                  FHIR R4 · Oracle Health
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-pressed={ehrMode === 'demo'}
                    onClick={() => setEhrMode('demo')}
                    className={`keycap min-h-[30px] rounded-full px-2.5 font-mono text-[11px] transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                      ehrMode === 'demo'
                        ? 'bg-[#0e6f46] text-[#faf5ec]'
                        : 'bg-white/75 text-[#46413b] hover:bg-white'
                    }`}
                  >
                    Demo
                  </button>
                  <button
                    type="button"
                    aria-pressed={ehrMode === 'sandbox'}
                    onClick={() => setEhrMode('sandbox')}
                    className={`keycap min-h-[30px] rounded-full px-2.5 font-mono text-[11px] transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                      ehrMode === 'sandbox'
                        ? 'bg-[#c73c1f] text-[#faf5ec]'
                        : 'bg-white/75 text-[#46413b] hover:bg-white'
                    }`}
                  >
                    Sandbox
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-[#211e1b]">{ehr.title}</h3>
                    <p className="text-xs text-[#666058]">Next.js 15 · TanStack Query · Jest</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-[#e6dfd2] px-2.5 py-0.5 font-mono text-xs text-[#46413b]">
                    4 domains
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-[#211e1b]/10 rounded-[10px] border border-[#211e1b]/12 bg-white px-3 py-1">
                  {[
                    { slot: '09:30', label: 'OAuth 2.0 JWT', tag: ehrMode === 'demo' ? 'Mock ok' : 'Token live', ok: true },
                    { slot: '10:00', label: 'Scheduling check', tag: 'Conflict free', ok: true },
                    { slot: '10:00', label: 'Double-book guard', tag: 'Blocked', ok: false },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-2 py-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[#666058] tabular-nums">{row.slot}</span>
                        <span className="font-medium text-[#211e1b]">{row.label}</span>
                      </div>
                      <span
                        className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                          row.ok ? 'bg-[#0e6f46]/12 text-[#0e6f46]' : 'bg-[#c73c1f]/12 text-[#a83118]'
                        }`}
                      >
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(ehr.slug)}
                    className="keycap inline-flex min-h-[40px] items-center rounded-[8px] bg-[#211e1b] px-3.5 text-xs font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
                  >
                    Case study
                  </button>
                  {ehr.repo.kind === 'public' && (
                    <a
                      href={ehr.repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View code for EHR Integration Dashboard"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-[8px] border border-[#211e1b]/20 px-3 font-mono text-xs text-[#211e1b] hover:border-[#a83118] hover:text-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
                    >
                      <span>View code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* BAND 2 — Markdown Sanitizer + Kraft Paperclip Note + Support / RBAC */}
      <div className="relative z-10 mt-10 grid grid-cols-1 items-center gap-8 sm:mt-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {/* 03 · Markdown Renderer */}
        <motion.div style={{ y: leftPlaneY }} className="md:col-span-1 lg:col-span-6">
          <TiltCard baseRotate={-1.5} maxTilt={5.2}>
            <div className="window-shadow overflow-hidden rounded-[18px] border-[5px] border-[#f4ece0] bg-[#181a1f] ring-1 ring-inset ring-black/25">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#22252b] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#cfc9bc]">
                  markdown-renderer<span className="hidden sm:inline"> · 300 KB cap</span>
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-pressed={mdView === 'clean'}
                    onClick={() => setMdView('clean')}
                    className={`keycap min-h-[30px] rounded-full px-2.5 font-mono text-[11px] transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                      mdView === 'clean'
                        ? 'bg-[#3fd497] font-semibold text-[#14161a]'
                        : 'bg-white/10 text-[#cfc9bc]'
                    }`}
                  >
                    Sanitized
                  </button>
                  <button
                    type="button"
                    aria-pressed={mdView === 'raw'}
                    onClick={() => setMdView('raw')}
                    className={`keycap min-h-[30px] rounded-full px-2.5 font-mono text-[11px] transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                      mdView === 'raw'
                        ? 'bg-[#eb5f3f] font-semibold text-[#14161a]'
                        : 'bg-white/10 text-[#cfc9bc]'
                    }`}
                  >
                    Raw XSS
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-[#f0ece2]">{md.title}</h3>
                    <p className="text-xs text-[#9f998d]">
                      Dual unified() pipelines · KaTeX · Prism caps
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-xs text-[#cfc9bc]">
                    {md.year}
                  </span>
                </div>

                <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-[10px] border border-white/10 bg-black/40 p-3.5 font-mono text-[11px] leading-relaxed sm:text-xs">
                  {mdView === 'clean' ? (
                    <>
                      <span className="text-[#3fd497]">✓ safe HTML for Word / Docs / Notion</span>
                      {'\n'}
                      <span className="text-[#f0ece2]">{'<p>Summary ready</p>\n'}</span>
                      <span className="text-[#9f998d]">{'<!-- stripped: <script>, onerror -->'}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[#f58266]">✕ untrusted AI output (blocked)</span>
                      {'\n'}
                      <span className="text-[#f0ece2]">{'<img src="x" onerror="alert(1)" />\n'}</span>
                      <span className="text-[#f58266]">{'<script>steal()</script>'}</span>
                    </>
                  )}
                </pre>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(md.slug)}
                    className="keycap inline-flex min-h-[40px] items-center rounded-[8px] bg-[#c73c1f] px-3.5 text-xs font-semibold text-[#faf5ec] transition-colors hover:bg-[#a83118] [@media(pointer:coarse)]:min-h-[44px]"
                  >
                    Case study
                  </button>
                  {md.repo.kind === 'public' && (
                    <a
                      href={md.repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View code for Markdown Renderer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-[8px] border border-white/25 px-3 font-mono text-xs text-[#f0ece2] hover:border-[#eb5f3f] hover:text-[#f58266] [@media(pointer:coarse)]:min-h-[44px]"
                    >
                      <span>View code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Torn Kraft Paperclip Note #2 (scroll-coupled floating depth) */}
        <motion.div
          style={{ y: noteTwoY, rotate: noteTwoR }}
          className="relative flex flex-col items-center md:order-3 md:col-span-2 lg:order-none lg:col-span-2"
        >
          <div className="scrap-shadow relative">
            <PaperClip className="absolute -top-5 left-4 z-20" />
            <div className="kraft-scrap w-full max-w-[205px] px-5 py-5 text-[#211e1b] sm:px-6 sm:py-7">
              <p className="font-display-serif text-3xl leading-[1.02]">
                Sanitize
                <br />
                <em className="italic">every byte.</em>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Stack: 04 Support + 05 Movie Review RBAC */}
        <motion.div style={{ y: rightPlaneY }} className="flex flex-col gap-5 md:order-2 md:col-span-1 lg:order-none lg:col-span-4">
          <TiltCard baseRotate={1.6} maxTilt={5}>
            <div className="window-shadow overflow-hidden rounded-[16px] border-[4px] border-[#f4ece0] bg-[#1e2024] p-4 ring-1 ring-inset ring-black/25">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#f0ece2]">{support.title}</h3>
                <button
                  type="button"
                  aria-pressed={apiState === 'bad'}
                  aria-label="Toggle payload validation response"
                  onClick={() => setApiState(apiState === 'valid' ? 'bad' : 'valid')}
                  className={`keycap min-h-[30px] rounded-full border px-2.5 font-mono text-[11px] font-medium transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                    apiState === 'valid'
                      ? 'border-[#3fd497]/35 bg-[#3fd497]/15 text-[#3fd497]'
                      : 'border-[#eb5f3f]/40 bg-[#eb5f3f]/18 text-[#f58266]'
                  }`}
                >
                  {apiState === 'valid' ? '200 OK' : '400 Caught'}
                </button>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[#9f998d]">
                Python · Flask · React · MongoDB
              </p>
              <p className="mt-2 rounded-[6px] bg-black/35 px-2.5 py-2 font-mono text-[11px] text-[#cfc9bc]" aria-live="polite">
                {apiState === 'valid'
                  ? '{ "prompt": "refund status" } -> validated'
                  : '{ "prompt": null } -> rejected cleanly'}
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenProject(support.slug)}
                  className="inline-flex min-h-[36px] items-center font-mono text-xs text-[#f58266] hover:underline [@media(pointer:coarse)]:min-h-[44px]"
                >
                  Open case study →
                </button>
                <span className="rounded-full border border-white/14 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[#9f998d]">
                  Private repo
                </span>
              </div>
            </div>
          </TiltCard>

          <TiltCard baseRotate={-1.4} maxTilt={5} glareTone="light">
            <div className="window-shadow overflow-hidden rounded-[16px] border-[4px] border-[#f4ece0] bg-[#f8f3ea] p-4 text-[#211e1b] ring-1 ring-inset ring-[#211e1b]/10">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold">{rbac.title}</h3>
                <span className="font-mono text-[11px] font-medium text-[#a83118]">Spring Boot</span>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                {(['guest', 'user', 'admin'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={rbacRole === r}
                    onClick={() => setRbacRole(r)}
                    className={`keycap min-h-[30px] rounded-full px-2.5 font-mono text-[11px] capitalize transition-colors [@media(pointer:coarse)]:min-h-[44px] ${
                      rbacRole === r
                        ? 'bg-[#211e1b] text-[#faf5ec]'
                        : 'bg-[#e6dccb] text-[#46413b] hover:bg-[#dcd0bb]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-[#46413b]" aria-live="polite">
                {rbacRole === 'guest' && 'GET /movies ✓ · POST /reviews ✕ · DELETE ✕'}
                {rbacRole === 'user' && 'GET /movies ✓ · POST /reviews ✓ · DELETE ✕'}
                {rbacRole === 'admin' && 'GET /movies ✓ · POST /reviews ✓ · DELETE ✓'}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenProject(rbac.slug)}
                  className="inline-flex min-h-[36px] items-center font-mono text-xs font-medium text-[#a83118] hover:underline [@media(pointer:coarse)]:min-h-[44px]"
                >
                  Open case study →
                </button>
                <span className="rounded-full border border-[#211e1b]/16 bg-[#e6dccb]/70 px-2 py-0.5 font-mono text-[11px] text-[#46413b]">
                  Private repo
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Also shipped badges */}
      <div className="relative z-10 mt-12 flex flex-wrap items-center justify-center gap-4">
        <span className="font-mono text-xs text-[#9f998d]">also shipped:</span>
        {secondaryBuilds.map((item, i) => (
          <a
            key={item.title}
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={item.summary}
            className={`inline-flex min-h-[44px] max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-2xl border-2 border-[#f4ece0]/85 bg-[#25272b] px-4 py-2 text-center text-xs text-[#f0ece2] shadow-lg transition-transform hover:-translate-y-1 hover:rotate-0 hover:border-[#eb5f3f] sm:rounded-full sm:py-0 ${
              i % 2 === 0 ? 'rotate-0 sm:-rotate-[1.2deg]' : 'rotate-0 sm:rotate-[1.4deg]'
            }`}
          >
            <span className="font-semibold">{item.title}</span>
            <span className="font-mono text-[#9f998d]">{item.stack}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#f58266]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}
