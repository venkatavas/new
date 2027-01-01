import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  baseRotate?: number
  maxTilt?: number
  glareTone?: 'dark' | 'light'
}

export function TiltCard({
  children,
  className = '',
  baseRotate = 0,
  maxTilt = 5.5,
  glareTone = 'dark',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [isWide, setIsWide] = useState(
    () => (typeof window === 'undefined' ? true : window.matchMedia('(min-width: 640px)').matches),
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const onChange = (e: MediaQueryListEvent) => setIsWide(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const effectiveRotate = isWide ? baseRotate : 0

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareOpacity = useSpring(0, { stiffness: 220, damping: 28 })

  const springCfg = { stiffness: 280, damping: 26, mass: 0.5 }
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg)
  const liftY = useSpring(0, springCfg)

  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, ${
    glareTone === 'light' ? 'rgba(255, 250, 240, 0.09)' : 'rgba(255, 246, 232, 0.10)'
  }, transparent 68%)`

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || e.pointerType === 'touch') return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    mx.set(nx - 0.5)
    my.set(ny - 0.5)
    gx.set(nx * 100)
    gy.set(ny * 100)
    if (e.buttons === 0) {
      liftY.set(-5)
      glareOpacity.set(1)
    } else {
      liftY.set(0)
    }
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
    liftY.set(0)
    glareOpacity.set(0)
  }

  if (reduceMotion) {
    return (
      <div className={className} style={{ transform: effectiveRotate ? `rotate(${effectiveRotate}deg)` : undefined }}>
        {children}
      </div>
    )
  }

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onPointerCancel={handleLeave}
        style={{
          rotateX,
          rotateY,
          rotateZ: effectiveRotate,
          y: liftY,
        }}
        className={`relative ${className}`}
      >
        <div className="relative z-10">{children}</div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
          style={{
            background: glareBg,
            opacity: glareOpacity,
          }}
        />
      </motion.div>
    </div>
  )
}
