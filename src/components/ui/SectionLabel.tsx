import { cn } from '../../utils/cn'

/** "(03) — Our Work" style label used to open each section. */
export function SectionLabel({ n, children, className, dark }: { n: string; children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={cn('eyebrow flex items-center gap-3', dark ? 'text-paper/70' : 'text-muted', className)}>
      <span className={cn('rounded-full px-2 py-0.5 tabular-nums', dark ? 'bg-paper text-ink' : 'bg-ink text-paper')}>{n}</span>
      <span aria-hidden className={cn('h-px w-10', dark ? 'bg-paper/40' : 'bg-ink/30')} />
      {children}
    </p>
  )
}
