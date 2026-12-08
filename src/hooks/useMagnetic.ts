import { useRef, type PointerEvent } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

/** Element drifts toward the pointer while hovered (fine pointers only; CSS handles touch). */
export function useMagnetic<T extends HTMLElement>(strength = 0.32) {
  const ref = useRef<T>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.6 })
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.6 })

  const onPointerMove = (e: PointerEvent<T>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) * strength)
    my.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onPointerLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return { ref, style: { x, y }, handlers: { onPointerMove, onPointerLeave } }
}
