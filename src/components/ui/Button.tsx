import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode, MouseEventHandler } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'
import { cn } from '../../utils/cn'

type Variant = 'ink' | 'sun' | 'blue' | 'outline' | 'paper'

const variants: Record<Variant, { base: string; dot: string }> = {
  ink: { base: 'bg-ink text-paper hover:bg-ink-2', dot: 'bg-sun text-ink' },
  sun: { base: 'bg-sun text-ink hover:bg-sun-2', dot: 'bg-ink text-sun' },
  blue: { base: 'bg-blue text-paper hover:bg-blue-2', dot: 'bg-paper text-blue' },
  outline: { base: 'bg-transparent text-ink ring-2 ring-ink hover:bg-ink hover:text-paper', dot: 'bg-ink text-paper' },
  paper: { base: 'bg-paper text-ink hover:bg-paper-3', dot: 'bg-blue text-paper' },
}

type Props = {
  children: ReactNode
  variant?: Variant
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  icon?: ReactNode
  className?: string
  size?: 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
  external?: boolean
  magnetic?: boolean
  ariaLabel?: string
}

/**
 * Pill CTA with a rolling label and an icon "dot". Magnetic on mouse, plain on touch.
 * Renders <a> when `href` is set, <button> otherwise.
 */
export function Button({
  children,
  variant = 'ink',
  href,
  onClick,
  icon,
  className,
  size = 'md',
  type = 'button',
  disabled,
  external,
  magnetic = true,
  ariaLabel,
}: Props) {
  const m = useMagnetic<HTMLSpanElement>(magnetic ? 0.28 : 0)
  const v = variants[variant]
  const pad = size === 'lg' ? 'pl-7 pr-2 py-2 text-base sm:text-lg gap-4' : 'pl-5 pr-1.5 py-1.5 text-sm sm:text-[0.95rem] gap-3'
  const dot = size === 'lg' ? 'size-11 sm:size-12' : 'size-9'

  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
      <span className={cn('grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45', dot, v.dot)}>
        {icon ?? <ArrowUpRight className="size-[45%]" strokeWidth={2.5} />}
      </span>
    </>
  )

  const cls = cn(
    'group relative inline-flex items-center whitespace-nowrap rounded-full font-bold tracking-[-0.01em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    pad,
    v.base,
    className,
  )

  return (
    <motion.span ref={m.ref} style={m.style} {...m.handlers} className="inline-flex">
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className={cls}
          aria-label={ariaLabel}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </motion.span>
  )
}
