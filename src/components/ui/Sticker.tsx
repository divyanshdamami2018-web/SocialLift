import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../utils/cn'

type Props = HTMLMotionProps<'span'> & {
  tone?: 'sun' | 'blue' | 'orange' | 'pink' | 'ink' | 'paper' | 'mint'
  rotate?: number
}

const tones = {
  sun: 'bg-sun text-ink',
  blue: 'bg-blue text-paper',
  orange: 'bg-orange text-ink',
  pink: 'bg-pink text-paper',
  ink: 'bg-ink text-sun',
  paper: 'bg-paper-3 text-ink ring-2 ring-ink',
  mint: 'bg-mint text-ink',
}

/** Rotated pill label — the "Support / Connection" sticker language from the reference. */
export function Sticker({ tone = 'sun', rotate = -6, className, children, ...rest }: Props) {
  return (
    <motion.span
      style={{ rotate }}
      className={cn(
        'display inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[clamp(0.9rem,1.4vw,1.2rem)] tracking-[-0.02em] shadow-[0_10px_24px_-8px_rgb(14_17_38/0.35)]',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </motion.span>
  )
}
