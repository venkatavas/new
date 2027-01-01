import { useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import type { ProjectItem } from '../modules/portfolio/content'

interface CaseStudyDrawerProps {
  project: ProjectItem | null
  onClose: () => void
  onSelect: (slug: string) => void
  allProjects: readonly ProjectItem[]
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelect,
  allProjects,
}: CaseStudyDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement | null
    return () => {
      const prev = triggerRef.current
      if (prev && prev.isConnected) {
        prev.focus()
      }
      triggerRef.current = null
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        dialog.showModal()
      }
      if (bodyRef.current) bodyRef.current.scrollTop = 0
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  const currentIdx = project ? allProjects.findIndex((p) => p.slug === project.slug) : -1
  const prevProject = currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null
  const nextProject = currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null

  useEffect(() => {
    if (!project) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowLeft' && prevProject) {
        e.preventDefault()
        onSelect(prevProject.slug)
      } else if (e.key === 'ArrowRight' && nextProject) {
        e.preventDefault()
        onSelect(nextProject.slug)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, prevProject, nextProject, onSelect])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="drawer-title"
      className="case-drawer"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose()
        }
      }}
    >
      {project && (
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent tabular-nums">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>
              <h2 id="drawer-title" className="font-display-serif text-3xl text-chalk sm:text-4xl">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-control text-secondary hover:border-chalk hover:text-chalk"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div ref={bodyRef} className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap items-center gap-3">
                {project.repo.kind === 'public' && (
                  <a
                    href={project.repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#c73c1f] px-4 py-2 text-sm font-semibold text-on-accent hover:bg-[#a83118] transition-colors"
                  >
                    <span>View code</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-control px-4 py-2 text-sm font-medium text-chalk hover:border-accent hover:text-accent transition-colors"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.demo.label}</span>
                  </a>
                )}
                <span className="font-mono text-xs text-muted">{project.stackLine}</span>
              </div>

              <div className="grid grid-cols-1 gap-6 border-y border-hairline py-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs text-accent">Overview</h3>
                  <p className="mt-2 text-base leading-relaxed text-secondary">{project.overview}</p>
                </div>
                <div>
                  <h3 className="font-mono text-xs text-accent">Problem</h3>
                  <p className="mt-2 text-base leading-relaxed text-secondary">{project.problem}</p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs text-muted">Architecture Flow</h3>
                <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.architecture.map((step, i) => (
                    <li
                      key={step.id}
                      className="rounded-[2px] border border-hairline bg-canvas p-3.5 last:odd:sm:col-span-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-chalk">{step.label}</span>
                        <span className="font-mono text-xs tabular-nums text-muted">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-accent">{step.sublabel}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-secondary">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="font-mono text-xs text-muted">Key Decisions</h3>
                <div className="mt-3 flex flex-col divide-y divide-hairline border-y border-hairline">
                  {project.decisions.map((decision) => (
                    <div key={decision.title} className="py-4">
                      <h4 className="text-base font-medium text-chalk">{decision.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-secondary">{decision.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs text-muted">Verified Outcomes</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {project.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-status-ok" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2px] border border-dashed border-[#c73c1f]/45 bg-canvas p-4">
                <h3 className="font-mono text-xs text-accent">What I’d change next</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{project.revisit}</p>
              </div>
            </div>
          </div>

          {/* Drawer Footer Navigation */}
          <div className="flex items-center justify-between gap-3 border-t border-hairline px-6 py-4 sm:px-8">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelect(prevProject.slug)}
                className="inline-flex min-h-[44px] min-w-0 items-center gap-2 text-sm text-secondary hover:text-chalk"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{prevProject.index} · {prevProject.title}</span>
              </button>
            ) : <span />}

            <span className="hidden shrink-0 font-mono text-[11px] text-muted sm:inline" aria-hidden="true">
              ← / →
            </span>

            {nextProject && (
              <button
                type="button"
                onClick={() => onSelect(nextProject.slug)}
                className="inline-flex min-h-[44px] min-w-0 items-center gap-2 text-sm text-secondary hover:text-chalk"
              >
                <span className="truncate text-right">{nextProject.index} · {nextProject.title}</span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
