import { motion } from 'framer-motion'
import { wordUp } from '../../animations/variants'
import { cn } from '../../utils/cn'

/**
 * Splits a string into masked words that slide up. Must sit inside a parent that
 * drives `hidden` → `show` variants (see RevealGroup), so lines can be orchestrated together.
 */
export function RevealWords({ text, className, wordClass }: { text: string; className?: string; wordClass?: string }) {
  const words = text.split(' ')
  return (
    <span className={cn('inline', className)}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
          <motion.span variants={wordUp} className={cn('inline-block will-change-transform', wordClass)}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Masked block (for non-text inline pieces like image capsules). */
export function RevealBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-block overflow-hidden align-bottom', className)}>
      <motion.span variants={wordUp} className="inline-block">
        {children}
      </motion.span>
    </span>
  )
}
