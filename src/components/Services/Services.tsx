import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { services, type Service } from '../../data/content'
import { stagger, fadeUp, easeOutExpo, viewportOnce } from '../../animations/variants'
import { RevealWords } from '../ui/RevealWords'
import { SectionLabel } from '../ui/SectionLabel'
import { ServiceDemoView } from './ServiceDemos'
import { scrollToId } from '../../utils/scroll'
import { cn } from '../../utils/cn'

function ServiceDetail({ s, compact }: { s: Service; compact?: boolean }) {
  return (
    <div className={cn('grid gap-8', compact ? 'pt-2' : 'xl:grid-cols-[1.05fr_1fr] xl:items-center')}>
      <div>
        {!compact && (
          <>
            <p className="eyebrow mb-3 text-ink/60">{s.kicker}</p>
            <h3 className="display mb-5 text-[clamp(2.2rem,3.6vw,3.4rem)] tracking-[-0.04em]">{s.title}</h3>
          </>
        )}
        <p className="max-w-prose text-[1.02rem] leading-relaxed text-ink-2">{s.blurb}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {s.points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm font-semibold">
              <span className="mt-1.5 size-2 shrink-0 rotate-45" style={{ background: s.accent }} />
              {p}
            </li>
          ))}
        </ul>
        <dl className="mt-6 divide-y-2 divide-dashed divide-ink/15 border-y-2 border-ink">
          {s.price.map((p) => (
            <div key={p.label} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
              <dt className="text-sm font-semibold text-ink/70">{p.label}</dt>
              <dd className="display text-xl tracking-[-0.03em]">{p.value}</dd>
            </div>
          ))}
        </dl>
        {s.note && <p className="mt-3 text-xs leading-relaxed text-muted">{s.note}</p>}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('contact')
          }}
          className="group mt-6 inline-flex items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-blue"
        >
          Ask about {s.title.toLowerCase()}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      <div className="flex justify-center">
        <ServiceDemoView demo={s.demo} />
      </div>
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState(0)
  const [openMobile, setOpenMobile] = useState<number | null>(0)
  const current = services[active]

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        {/* heading */}
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div variants={fadeUp}>
              <SectionLabel n="01">Services</SectionLabel>
            </motion.div>
            <h2 id="services-title" className="display mt-6 text-[clamp(2.6rem,7vw,6.2rem)]">
              <RevealWords text="Everything your feed needs." />{' '}
              <span className="serif-i block text-blue">
                <RevealWords text="Nothing it doesn’t." />
              </span>
            </h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-ink-2 lg:col-span-4 lg:justify-self-end">
            Shoots, edits, monthly social management, Meta Ads and websites. Prices below are straight from our rate card — no
            “starting at” games.
          </motion.p>
        </motion.div>

        {/* desktop: index + stage */}
        <div className="hidden gap-10 lg:grid lg:grid-cols-12">
          <ol className="lg:col-span-5" role="tablist" aria-label="Services" aria-orientation="vertical">
            {services.map((s, i) => {
              const isActive = i === active
              const light = isActive && s.accent.includes('blue')
              return (
                <li key={s.id} className="border-t-2 border-ink last:border-b-2">
                  <button
                    role="tab"
                    id={`svc-tab-${s.id}`}
                    aria-selected={isActive}
                    aria-controls="svc-stage"
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      'group relative flex w-full items-center gap-5 overflow-hidden py-5 text-left transition-colors duration-300',
                      light && 'text-paper',
                    )}
                  >
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: easeOutExpo }}
                      style={{ background: s.accent, originX: 0 }}
                      className="absolute inset-0 -z-0"
                    />
                    <span className={cn('relative w-8 pl-3 text-sm font-bold tabular-nums', light ? 'text-paper/80' : 'text-ink/60')}>{s.index}</span>
                    <span className="relative flex-1">
                      <span
                        className={cn(
                          'display block text-[clamp(1.6rem,2.6vw,2.4rem)] tracking-[-0.035em] transition-transform duration-500 ease-[var(--ease-out-expo)]',
                          isActive ? 'translate-x-2' : 'group-hover:translate-x-1',
                        )}
                      >
                        {s.title}
                      </span>
                      <span className={cn('mt-0.5 block text-sm', light ? 'text-paper/85' : 'text-ink/65')}>{s.kicker}</span>
                    </span>
                    <ArrowUpRight
                      className={cn('relative mr-3 size-7 transition-transform duration-500', isActive ? 'rotate-45' : 'opacity-40')}
                      strokeWidth={2.2}
                    />
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="lg:col-span-7">
            <div
              id="svc-stage"
              role="tabpanel"
              aria-labelledby={`svc-tab-${current.id}`}
              className="sticky top-28 min-h-[540px] overflow-hidden rounded-[32px] bg-paper-3 p-8 ring-2 ring-ink xl:p-10"
            >
              <span aria-hidden className="display pointer-events-none absolute -right-6 -top-10 select-none text-[13rem] leading-none text-ink/[0.04]">
                {current.index}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: easeOutExpo }}
                  className="relative"
                >
                  <ServiceDetail s={current} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* mobile / tablet: accordion */}
        <ol className="lg:hidden">
          {services.map((s, i) => {
            const open = openMobile === i
            return (
              <li key={s.id} className="border-t-2 border-ink last:border-b-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`svc-panel-${s.id}`}
                    onClick={() => setOpenMobile(open ? null : i)}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className="size-3 shrink-0 rotate-45" style={{ background: s.accent }} />
                    <span className="flex-1">
                      <span className="display block text-[clamp(1.6rem,7vw,2.4rem)] tracking-[-0.035em]">{s.title}</span>
                      <span className="text-sm text-ink/65">{s.kicker}</span>
                    </span>
                    <Plus className={cn('size-7 shrink-0 transition-transform duration-500', open && 'rotate-45')} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`svc-panel-${s.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8">
                        <ServiceDetail s={s} compact />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
