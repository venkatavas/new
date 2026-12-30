import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

interface Pulse {
  id: number
  x: number
  y: number
}

let nextId = 0

/**
 * Subtle tactile ink-ring pulse emitted on pointer click across the desk
 * so every interaction feels alive and physically responsive.
 */
export function ClickPulse() {
  const reduceMotion = useReducedMotion()
  const [pulses, setPulses] = useState<Pulse[]>([])
  const timersRef = useRef<Set<number>>(new Set())

  useEffect(() => {
    if (reduceMotion) return
    const timers = timersRef.current
    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const id = ++nextId
      const p: Pulse = { id, x: e.clientX, y: e.clientY }
      setPulses((prev) => [...prev.slice(-4), p])
      const tid = window.setTimeout(() => {
        timers.delete(tid)
        setPulses((prev) => prev.filter((item) => item.id !== id))
      }, 520)
      timers.add(tid)
    }
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      timers.forEach((tid) => window.clearTimeout(tid))
      timers.clear()
    }
  }, [reduceMotion])

  if (reduceMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      <AnimatePresence>
        {pulses.map((p) => (
          <motion.span
            key={p.id}
            initial={{ scale: 0.25, opacity: 0.72 }}
            animate={{ scale: 2.35, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: p.x - 18, top: p.y - 18 }}
            className="absolute h-9 w-9 rounded-full border border-[#eb5f3f]"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
