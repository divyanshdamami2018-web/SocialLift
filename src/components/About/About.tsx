import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { principles } from '../../data/content'
import { site } from '../../data/site'
import { fadeUp, stagger, viewportOnce } from '../../animations/variants'
import { SectionLabel } from '../ui/SectionLabel'
import { LogoFull } from '../ui/Logo'
import { Sticker } from '../ui/Sticker'
import { cn } from '../../utils/cn'

type Token = { t: string; style?: 'serif' | 'marker' | 'grad' | 'blue' }

const manifesto: Token[] = [
  { t: 'We’re' },
  { t: 'SocialLift', style: 'grad' },
  { t: '— a creative studio from' },
  { t: 'Udaipur', style: 'serif' },
  { t: 'that thinks in hooks, frames and feeds. We mix' },
  { t: 'creative thinking,', style: 'marker' },
  { t: 'digital strategy', style: 'blue' },
  { t: 'and' },
  { t: 'technology', style: 'serif' },
  { t: 'so brands look, sound and grow like they' },
  { t: 'mean it.', style: 'marker' },
]

function Word({ children, range, progress, className }: { children: string; range: [number, number]; progress: MotionValue<number>; className?: string }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={cn('inline-block', className)}>
      {children}
      {' '}
    </motion.span>
  )
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })

  // flatten tokens to words, keeping each token's style
  const words = manifesto.flatMap((tok) => tok.t.split(' ').map((w) => ({ w, style: tok.style })))
  const styleCls = (s?: Token['style']) =>
    s === 'serif' ? 'serif-i' : s === 'marker' ? 'marker' : s === 'grad' ? 'lift-gradient-text' : s === 'blue' ? 'text-blue' : ''

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip py-24 sm:py-32">
      <div className="container-x">
        <SectionLabel n="05">About SocialLift</SectionLabel>
        <h2 id="about-title" className="sr-only">
          About SocialLift
        </h2>

        <p ref={ref} className="display mt-10 max-w-[18ch] text-[clamp(2.3rem,6.4vw,6.2rem)] leading-[0.95] tracking-[-0.045em] sm:max-w-none">
          {words.map((x, i) => {
            const start = i / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, Math.min(1, start + 2 / words.length)]} className={styleCls(x.style)}>
                {x.w}
              </Word>
            )
          })}
        </p>

        <div className="mt-20 grid gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          {/* logo plate */}
          <motion.div
            initial={{ opacity: 0, rotate: -6, y: 40 }}
            whileInView={{ opacity: 1, rotate: -2, y: 0 }}
            viewport={viewportOnce}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative rounded-[36px] bg-paper-3 p-8 shadow-[0_30px_60px_-30px_rgb(14_17_38/0.35)] ring-2 ring-ink sm:p-10">
              <LogoFull className="mx-auto h-auto w-full max-w-[320px]" />
            </div>
            <Sticker tone="ink" rotate={-8} className="absolute -left-3 -top-5 text-base">
              {site.location}
            </Sticker>
            <Sticker tone="orange" rotate={7} className="absolute -bottom-5 right-4 text-base">
              Reels · Social · Web
            </Sticker>
          </motion.div>

          {/* principles + what we're not */}
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.1)} className="lg:col-span-7 lg:pl-8">
            <ol className="divide-y-2 divide-ink border-y-2 border-ink">
              {principles.map((p, i) => (
                <motion.li key={p.title} variants={fadeUp} className="grid grid-cols-[3rem_1fr] gap-4 py-6 sm:grid-cols-[4rem_1fr]">
                  <span className="display text-3xl text-ink/25 sm:text-4xl">0{i + 1}</span>
                  <div>
                    <h3 className="display text-2xl tracking-[-0.03em] sm:text-3xl">{p.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-ink-2">{p.body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
            <motion.div variants={fadeUp} className="mt-8">
              <p className="eyebrow text-muted">What we’re not</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold">
                {['A post-and-pray page', 'A template factory', 'Follower sellers'].map((x) => (
                  <li key={x} className="relative text-ink/55">
                    {x}
                    <motion.span
                      aria-hidden
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 top-1/2 h-[3px] origin-left -rotate-2 bg-pink"
                    />
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
