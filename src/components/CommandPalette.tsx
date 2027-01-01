import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Copy, FileText, Layers, Play, Search, X } from 'lucide-react'
import { flagshipProjects, profile } from '../modules/portfolio/content'
import { PIPELINE_MODE_ORDER, PIPELINE_MODES, type PipelineMode } from '../modules/pipelineSim/machine'
import { copyText } from '../modules/clipboard/copyText'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onOpenProject: (slug: string) => void
  onModeChange: (mode: PipelineMode) => void
}

interface CommandItem {
  id: string
  group: 'Projects' | 'Pipeline' | 'Navigate' | 'Actions'
  label: string
  hint: string
  run: () => void | Promise<void>
}

export function CommandPalette({
  open,
  onClose,
  onOpenProject,
  onModeChange,
}: CommandPaletteProps) {
  const reduceMotion = useReducedMotion()
  const inputRef = useRef<HTMLInputElement>(null)
  const priorFocusRef = useRef<HTMLElement | null>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)

  const items = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = flagshipProjects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      label: `${p.index} · ${p.title}`,
      hint: p.role,
      run: () => {
        onOpenProject(p.slug)
        onClose()
      },
    }))

    const modeItems: CommandItem[] = PIPELINE_MODE_ORDER.map((modeId) => ({
      id: `mode-${modeId}`,
      group: 'Pipeline',
      label: `RTGS: ${PIPELINE_MODES[modeId].label}`,
      hint: 'Switch mode',
      run: () => {
        onModeChange(modeId)
        document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    }))

    const navItems: CommandItem[] = [
      { id: 'nav-top', group: 'Navigate', label: 'Cover spread', hint: '#top', run: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); onClose() } },
      { id: 'nav-work', group: 'Navigate', label: 'Cutting mat', hint: '#workbench', run: () => { document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' }); onClose() } },
      { id: 'nav-pipe', group: 'Navigate', label: 'Proof & pipeline', hint: '#pipeline', run: () => { document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' }); onClose() } },
      { id: 'nav-notes', group: 'Navigate', label: 'Experience & stack', hint: '#notes', run: () => { document.getElementById('notes')?.scrollIntoView({ behavior: 'smooth' }); onClose() } },
      { id: 'nav-connect', group: 'Navigate', label: 'Connect card', hint: '#connect', run: () => { document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' }); onClose() } },
    ]

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        run: async () => {
          const res = await copyText(profile.email)
          setNotice(res.ok ? `Copied ${profile.email}` : `Clipboard blocked — copy: ${profile.email}`)
          window.setTimeout(() => {
            setNotice(null)
            onClose()
          }, 900)
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: 'New tab',
        run: () => {
          window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    return [...projectItems, ...modeItems, ...navItems, ...actionItems]
  }, [onClose, onModeChange, onOpenProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      priorFocusRef.current = document.activeElement as HTMLElement | null
      setQuery('')
      setActiveIndex(0)
      setNotice(null)
      window.requestAnimationFrame(() => inputRef.current?.focus())
      return
    }
    const prev = priorFocusRef.current
    if (prev && prev.isConnected) {
      prev.focus()
    }
    priorFocusRef.current = null
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        void filtered[activeIndex].run()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, activeIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/68 px-4 pt-[12vh] backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick index"
            initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className="paper-grain w-full max-w-[540px] overflow-hidden rounded-[18px] border border-[#211e1b]/22 bg-[#f4ece0] text-[#211e1b] shadow-[0_32px_72px_-16px_rgba(0,0,0,0.82)]"
          >
            <div className="flex items-center gap-2.5 border-b border-[#c73c1f]/24 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#a83118]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, pipeline mode, or action..."
                aria-label="Search quick index"
                className="min-w-0 flex-1 bg-transparent font-mono text-sm text-[#211e1b] placeholder:text-[#666058] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick index"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#46413b] hover:bg-[#211e1b]/8 hover:text-[#211e1b]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2" role="listbox" aria-label="Commands">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-[#666058]">
                  No match for “{query}”.
                </p>
              ) : (
                filtered.map((item, i) => {
                  const selected = i === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => void item.run()}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[10px] px-3 text-left transition-colors ${
                        selected ? 'bg-[#211e1b] text-[#faf5ec]' : 'text-[#211e1b] hover:bg-[#211e1b]/6'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {item.group === 'Projects' && <Layers className="h-3.5 w-3.5 shrink-0 text-[#c73c1f]" aria-hidden="true" />}
                        {item.group === 'Pipeline' && <Play className="h-3.5 w-3.5 shrink-0 text-[#0e6f46]" aria-hidden="true" />}
                        {item.group === 'Navigate' && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />}
                        {item.id === 'act-copy' && <Copy className="h-3.5 w-3.5 shrink-0 text-[#c73c1f]" aria-hidden="true" />}
                        {item.id === 'act-resume' && <FileText className="h-3.5 w-3.5 shrink-0 text-[#c73c1f]" aria-hidden="true" />}
                        <span className="truncate text-sm font-medium">{item.label}</span>
                      </span>
                      <span className={`shrink-0 font-mono text-[11px] ${selected ? 'text-[#cfc9bc]' : 'text-[#666058]'}`}>
                        {item.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#211e1b]/12 bg-[#ebe1d1]/75 px-4 py-2 font-mono text-[11px] text-[#666058]">
              <span role="status" aria-live="polite">
                {notice ?? '↑↓ select · Enter run · Esc close'}
              </span>
              <span>Cmd+K / /</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
