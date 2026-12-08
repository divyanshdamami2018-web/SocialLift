import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { memes, processSteps, type Meme } from '../../data/content'
import { gsap } from '../../animations/gsap'
import { fadeUp, stagger, viewportOnce, clipReveal } from '../../animations/variants'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { SectionLabel } from '../ui/SectionLabel'
import { Sticker } from '../ui/Sticker'
import { RevealWords } from '../ui/RevealWords'
import { cn } from '../../utils/cn'

type Step = (typeof processSteps)[number]

function MemeCard({ meme, rotate, className }: { meme: Meme; rotate: number; className?: string }) {
  return (
    <motion.figure variants={clipReveal} style={{ rotate }} className={cn('sticker-shadow overflow-hidden rounded-[22px]', className)}>
      <img src={meme.src} width={meme.w} height={meme.h} alt={meme.alt} loading="lazy" decoding="async" className="block h-auto w-full" />
    </motion.figure>
  )
}

function StepPanel({ step, i, horizontal, activeIdx }: { step: Step; i: number; horizontal: boolean; activeIdx: number }) {
  const meme = step.n === '02' ? memes.plan : step.n === '05' ? memes.ayega : null
  const isActive = horizontal ? activeIdx === i : true
  return (
    <motion.article
      data-step={step.n}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={stagger(0.08)}
      aria-labelledby={`step-${step.n}`}
      className={cn(
        'relative flex shrink-0 flex-col justify-center',
        horizontal ? (meme ? 'h-full w-[min(64vw,980px)] pr-[6vw]' : 'h-full w-[min(40vw,560px)] pr-[5vw]') : 'border-t-2 border-ink py-12',
      )}
    >
      <div className={cn('grid gap-8', meme && horizontal ? 'grid-cols-[1fr_0.9fr] items-center' : meme ? 'sm:grid-cols-[1fr_0.8fr] sm:items-center' : '')}>
        <div className={cn('transition-opacity duration-500', horizontal && !isActive && 'opacity-45')}>
          <motion.div variants={fadeUp} className="mb-4 flex items-center gap-4">
            <span
              className="display grid size-16 place-items-center rounded-full text-2xl ring-2 ring-ink sm:size-20 sm:text-3xl"
              style={{ background: step.color, color: step.n === '02' ? 'var(--color-paper)' : 'var(--color-ink)' }}
            >
              {step.n}
            </span>
            <span aria-hidden className="h-0.5 flex-1 bg-ink/20" />
          </motion.div>
          <h3 id={`step-${step.n}`} className="display text-[clamp(3rem,7vw,6.5rem)] uppercase">
            <RevealWords text={step.title} />
          </h3>
          <motion.p variants={fadeUp} className="mt-4 max-w-md text-lg leading-relaxed text-ink-2">
            {step.body}
          </motion.p>
          <motion.ul variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
            {step.tags.map((t, k) => (
              <li key={t}>
                <Sticker tone={k === 0 ? 'ink' : 'paper'} rotate={[-3, 2, -1][k]} className="text-sm sm:text-base">
                  {t}
                </Sticker>
              </li>
            ))}
          </motion.ul>
          {step.n === '05' && (
            <motion.p variants={fadeUp} className="mt-6 max-w-md text-xs leading-relaxed text-muted">
              (Meme energy, not a guarantee — reach, followers, leads and sales depend on your offer, audience, budget and
              campaign performance.)
            </motion.p>
          )}
        </div>
        {meme && <MemeCard meme={meme} rotate={step.n === '02' ? 3 : -3} className="mx-auto w-[min(92%,420px)]" />}
      </div>
    </motion.article>
  )
}

export function Process() {
  const horizontal = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(-1)

  useLayoutEffect(() => {
    if (!horizontal || !sectionRef.current || !trackRef.current) return
    const track = trackRef.current
    const ctx = gsap.context(() => {
      const dist = () => track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${dist()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
            // active step = the last panel whose left edge has passed 55% of the viewport
            const panels = track.querySelectorAll<HTMLElement>('[data-step]')
            let idx = -1
            panels.forEach((el, k) => {
              if (el.getBoundingClientRect().left < window.innerWidth * 0.55) idx = k
            })
            setActiveIdx((prev) => (prev === idx ? prev : idx))
          },
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [horizontal])

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className={cn('graph-paper relative overflow-clip border-y-2 border-ink', horizontal ? 'h-[100svh]' : 'py-24 sm:py-28')}
    >
      <div
        ref={trackRef}
        className={cn(horizontal ? 'flex h-full items-center pl-[clamp(1.15rem,4vw,3rem)] will-change-transform' : 'container-x')}
      >
        {/* intro panel */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.08)}
          className={cn('relative shrink-0', horizontal ? 'grid h-full w-[min(86vw,1240px)] grid-cols-[1.1fr_0.9fr] items-center gap-12 pr-[7vw]' : 'grid gap-10 pb-12 sm:grid-cols-[1.2fr_0.8fr] sm:items-center')}
        >
          <div>
            <motion.div variants={fadeUp}>
              <SectionLabel n="02">Our creative process</SectionLabel>
            </motion.div>
            <h2 id="process-title" className="display mt-6 text-[clamp(2.8rem,6.6vw,6.4rem)]">
              <RevealWords text="Success ke piche" /> <RevealWords text="mat bhago." wordClass="text-orange" />{' '}
              <span className="serif-i mt-3 block text-[0.62em] leading-none text-ink-2">
                <RevealWords text="Follow the process instead." />
              </span>
            </h2>
            <motion.p variants={fadeUp} className="mt-6 max-w-md text-lg text-ink-2">
              Five steps we run for every brand, every month. {horizontal && <span className="font-semibold">Keep scrolling →</span>}
            </motion.p>
          </div>
          <MemeCard meme={memes.bhago} rotate={-3} className="mx-auto w-[min(84%,440px)]" />
        </motion.div>

        {processSteps.map((s, i) => (
          <StepPanel key={s.n} step={s} i={i} horizontal={horizontal} activeIdx={activeIdx} />
        ))}
        {horizontal && <div className="w-[8vw] shrink-0" aria-hidden />}
      </div>

      {horizontal && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-[clamp(1.15rem,4vw,3rem)] pb-6">
          <div className="flex items-center gap-4">
            <ol className="flex gap-2" aria-hidden>
              {processSteps.map((s, i) => (
                <li
                  key={s.n}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs font-bold tabular-nums ring-2 ring-ink transition-colors duration-300',
                    i <= activeIdx ? 'bg-ink text-paper' : 'bg-paper-3 text-ink',
                  )}
                >
                  {s.n}
                </li>
              ))}
            </ol>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
              <div ref={barRef} className="h-full origin-left scale-x-0 rounded-full bg-ink" />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
