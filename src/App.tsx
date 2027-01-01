import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, MotionConfig } from 'motion/react'
import {
  capabilityLanes,
  education,
  experience,
  flagshipProjects,
} from './modules/portfolio/content'
import { parsePipelineMode, type PipelineMode } from './modules/pipelineSim/machine'
import { MaskingTape, StampRail } from './components/DeskArtwork'
import { Navbar } from './components/Navbar'
import { ClickPulse } from './components/ClickPulse'
import { HeroNotebook } from './components/HeroNotebook'
import { ArtifactWindows } from './components/ArtifactWindows'
import { FieldLabSheet } from './components/FieldLabSheet'
import { ClosingNotebook } from './components/ClosingNotebook'
import { CommandPalette } from './components/CommandPalette'

const CaseStudyDrawer = lazy(() =>
  import('./components/CaseStudyDrawer').then((m) => ({ default: m.CaseStudyDrawer })),
)

class DrawerErrorBoundary extends Component<{ children: ReactNode; onReset: () => void }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="fixed right-4 bottom-4 z-50 rounded-[10px] border border-[#f58266] bg-[#16171a] px-4 py-3 font-mono text-xs text-[#f0ece2] shadow-xl">
          <span>Could not open case study view. </span>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false })
              this.props.onReset()
            }}
            className="min-h-[44px] px-1 text-[#f58266] underline"
          >
            Dismiss
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function readInitialParams(): { mode: PipelineMode; caseSlug: string | null } {
  if (typeof window === 'undefined') return { mode: 'groq', caseSlug: null }
  const params = new URLSearchParams(window.location.search)
  return {
    mode: parsePipelineMode(params.get('mode')),
    caseSlug: params.get('case'),
  }
}

function IndexCard({
  index,
  specimenCode,
  period,
  title,
  subtitle,
  summary,
  tags,
  rotateClass,
  tapeRotateClass,
  darkBadge = false,
}: {
  index: number
  specimenCode: string
  period: string
  title: string
  subtitle: string
  summary: string
  tags: readonly string[]
  rotateClass: string
  tapeRotateClass: string
  darkBadge?: boolean
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.48, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`graph-paper window-shadow relative flex flex-col gap-3 rounded-[10px] p-6 pt-8 text-[#211e1b] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 ${rotateClass}`}
    >
      <MaskingTape className={`absolute -top-2.5 left-1/2 -translate-x-1/2 ${tapeRotateClass}`} />
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs tabular-nums text-[#a83118]">{period}</span>
        {/* Embossed archival specimen tab */}
        <span className="shrink-0 whitespace-nowrap rounded-[4px] border border-[#211e1b]/18 bg-[#faf5ec]/92 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#46413b] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(33,30,27,0.12)]">
          {specimenCode}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold leading-tight text-[#211e1b]">{title}</h3>
        <p className="mt-0.5 text-sm font-medium text-[#46413b]">{subtitle}</p>
      </div>
      <p className="text-sm leading-relaxed text-[#46413b]">{summary}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-full border bg-[#faf5ec] px-2.5 py-0.5 font-mono text-[11px] ${
              darkBadge
                ? 'border-[#211e1b]/25 text-[#211e1b]'
                : 'border-[#c73c1f]/40 text-[#a83118]'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export function App() {
  const heroStageRef = useRef<HTMLElement>(null)
  const [pipelineMode, setPipelineMode] = useState<PipelineMode>(() => readInitialParams().mode)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    const slug = readInitialParams().caseSlug
    return slug && flagshipProjects.some((p) => p.slug === slug) ? slug : null
  })

  const activeProject = activeSlug
    ? flagshipProjects.find((p) => p.slug === activeSlug) ?? null
    : null

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (pipelineMode === 'groq') params.delete('mode')
    else params.set('mode', pipelineMode)

    const currentCase = params.get('case')
    if (activeSlug) params.set('case', activeSlug)
    else params.delete('case')

    const q = params.toString()
    const nextUrl = `${window.location.pathname}${q ? `?${q}` : ''}${window.location.hash}`
    if ((currentCase || null) !== activeSlug && activeSlug) {
      window.history.pushState(null, '', nextUrl)
    } else {
      window.history.replaceState(null, '', nextUrl)
    }
  }, [pipelineMode, activeSlug])

  useEffect(() => {
    function onPopState() {
      const next = readInitialParams()
      setPipelineMode(next.mode)
      setActiveSlug(
        next.caseSlug && flagshipProjects.some((p) => p.slug === next.caseSlug)
          ? next.caseSlug
          : null,
      )
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Stealth Cmd+K / Ctrl+K / bare "/" quick-index shortcut (zero visible chrome when closed)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
        return
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !activeSlug && !paletteOpen) {
        const el = e.target as HTMLElement | null
        const tag = el?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el?.isContentEditable) return
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeSlug, paletteOpen])

  return (
    <MotionConfig reducedMotion="user">
      <ClickPulse />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="desk-surface relative min-h-dvh xl:px-[var(--rail-w)]">
        <StampRail side="left" />
        <StampRail side="right" />

        <Navbar />

        <main id="main-content" className="relative z-10">
          {/* HERO — Lamp-lit Blueprint Drafting Desk Stage + Layered Book Cover */}
          <section
            id="top"
            ref={heroStageRef}
            className="hero-desk-stage relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-3 pt-[76px] pb-6 sm:px-8 sm:pt-28 sm:pb-12"
          >
            {/* Fading millimeter drafting grid behind notebook */}
            <div aria-hidden="true" className="hero-blueprint-grid pointer-events-none absolute inset-0" />

            <div className="relative z-10 mx-auto w-full max-w-[1160px]">
              <HeroNotebook />
            </div>

            {/* Quiet desk tag strip — draggable physical chips on desktop, hidden on touch */}
            <div className="relative z-10 mx-auto mt-6 hidden w-full max-w-[1060px] items-center justify-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9f998d] sm:flex">
              <div className="flex flex-wrap items-center gap-2.5" aria-label="Draggable desk tags">
                {[
                  { label: 'PY 3.11+', accent: 'border-[#c73c1f]/50 text-[#f58266] bg-[#1e1614]/88' },
                  { label: 'FHIR R4', accent: 'border-[#3fd497]/40 text-[#3fd497] bg-[#131d19]/88' },
                  { label: '200 OK', accent: 'border-[#f4bc4f]/40 text-[#f4bc4f] bg-[#1d1912]/88' },
                ].map((tag, i) => (
                  <motion.span
                    key={tag.label}
                    drag
                    dragConstraints={heroStageRef}
                    dragElastic={0.18}
                    dragMomentum={false}
                    whileHover={{ scale: 1.07, rotate: i % 2 === 0 ? -3 : 3 }}
                    whileDrag={{ scale: 1.12, rotate: i % 2 === 0 ? 4 : -4, zIndex: 30 }}
                    className={`cursor-grab select-none rounded-full border px-2.5 py-1 text-[11px] tracking-[0.08em] shadow-md active:cursor-grabbing ${tag.accent}`}
                  >
                    {tag.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </section>

          {/* CUTTING-MAT WORKBENCH — 5 Tilted Live Interactive Software Windows */}
          <ArtifactWindows
            pipelineMode={pipelineMode}
            onModeChange={setPipelineMode}
            onOpenProject={(slug) => setActiveSlug(slug)}
          />

          {/* RELOCATED PROOF & LIVE RTGS 5-AGENT PIPELINE SHEET */}
          <FieldLabSheet
            pipelineMode={pipelineMode}
            onModeChange={setPipelineMode}
            onOpenProject={(slug) => setActiveSlug(slug)}
          />

          {/* FIELD INDEX CARDS — Experience, Education & Toolkit */}
          <section
            id="notes"
            aria-label="Experience, education, and capabilities"
            className="scroll-mt-24 mx-auto w-full max-w-[1120px] px-4 py-14 sm:px-8 sm:py-20"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-[#f58266] uppercase">
                  Ch. 03 · Experience &amp; Toolkit
                </p>
                <h2 className="font-display-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none text-[#f0ece2]">
                  Field <em className="italic text-[#eb5f3f]">index cards</em>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
              {experience.map((item, i) => (
                <IndexCard
                  key={item.org}
                  index={i}
                  specimenCode={`EXP · 0${i + 1}`}
                  period={item.period}
                  title={item.role}
                  subtitle={item.org}
                  summary={item.summary}
                  tags={item.tags}
                  rotateClass={i === 0 ? '-rotate-[0.45deg] md:-rotate-[1.4deg]' : 'rotate-[0.45deg] md:rotate-[1.2deg]'}
                  tapeRotateClass={i === 0 ? '-rotate-3' : 'rotate-2'}
                />
              ))}

              <IndexCard
                index={2}
                specimenCode="EDU · 03"
                period={education.period}
                title={education.degree}
                subtitle={education.school}
                summary={education.summary}
                tags={education.tags}
                rotateClass="-rotate-[0.35deg] md:-rotate-[0.9deg]"
                tapeRotateClass="rotate-4"
                darkBadge
              />
            </div>

            {/* Calm Editorial Core Stack Ledger */}
            <div className="mt-12 pt-7 relative">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="absolute inset-x-0 top-0 h-px bg-[#f0ece2]/16"
              />
              <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.14em] text-[#9f998d] uppercase">
                <span>Core Stack</span>
              </div>
              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
                {capabilityLanes.map((lane) => (
                  <div
                    key={lane.index}
                    className="flex flex-col gap-1.5 border-l border-[#c73c1f]/45 pl-4"
                  >
                    <dt className="flex items-center gap-2 font-mono text-xs text-[#f58266]">
                      <span className="tabular-nums text-[#9f998d]">{lane.index}</span>
                      <span>{lane.title}</span>
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#f0ece2]/90">
                      {lane.skills}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </main>

        <ClosingNotebook />
      </div>

      {activeProject && (
        <DrawerErrorBoundary onReset={() => setActiveSlug(null)}>
          <Suspense fallback={null}>
            <CaseStudyDrawer
              project={activeProject}
              onClose={() => setActiveSlug(null)}
              onSelect={(slug) => setActiveSlug(slug)}
              allProjects={flagshipProjects}
            />
          </Suspense>
        </DrawerErrorBoundary>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(slug) => setActiveSlug(slug)}
        onModeChange={setPipelineMode}
      />
    </MotionConfig>
  )
}
