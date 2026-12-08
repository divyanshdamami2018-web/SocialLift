import type { Variants, Transition } from 'framer-motion'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const

export const springPop: Transition = { type: 'spring', stiffness: 260, damping: 18, mass: 0.9 }

/** Parent that staggers word/line children. */
export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Word slides up out of an overflow-hidden mask. */
export const wordUp: Variants = {
  hidden: { y: '110%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: easeOutExpo } },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
}

/** Image wipes in from the bottom edge. */
export const clipReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0% round 22px)' },
  show: { clipPath: 'inset(0% 0% 0% 0% round 22px)', transition: { duration: 1.1, ease: easeOutExpo } },
}

export const viewportOnce = { once: true, amount: 0.3 } as const
