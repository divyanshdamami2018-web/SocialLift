import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { memes } from '../../data/content'
import { offer, plans, rateCard, terms, quotationNote } from '../../data/pricing'
import { fadeUp, stagger, viewportOnce, springPop } from '../../animations/variants'
import { SectionLabel } from '../ui/SectionLabel'
import { RevealWords } from '../ui/RevealWords'
import { Button } from '../ui/Button'
import { Sticker } from '../ui/Sticker'
import { WhatsAppIcon, Spark } from '../ui/icons'
import { scrollToId } from '../../utils/scroll'
import { preselectService } from '../../utils/events'
import { whatsappLink, offerWhatsappText } from '../../utils/whatsapp'
import { cn } from '../../utils/cn'

function Starburst({ className }: { className?: string }) {
  const pts = Array.from({ length: 28 }, (_, i) => {
    const r = i % 2 ? 41 : 50
    const a = (i / 28) * Math.PI * 2
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`
  }).join(' ')
  return (
    <div className={cn('grid place-items-center', className)}>
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden>
        <polygon points={pts} className="fill-pink" />
      </svg>
      <span className="display relative rotate-[-12deg] text-center text-[0.95rem] uppercase leading-[0.95] text-paper sm:text-lg">
        Free
        <br />
        website
      </span>
    </div>
  )
}

function OfferTicket() {
  const claim = (e: React.MouseEvent) => {
    e.preventDefault()
    preselectService('₹12,000 offer + free website')
    scrollToId('contact')
  }
  const confirmList = offer.toBeConfirmed
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: -1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ ...springPop, stiffness: 120, damping: 16 }}
      className="relative"
    >
      <Starburst className="absolute -right-3 -top-12 z-10 size-28 sm:-right-6 sm:-top-14 sm:size-36" />
      <div className="relative grid overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_40px_80px_-30px_rgb(14_17_38/0.55)] md:grid-cols-[1.1fr_auto_1fr]">
        {/* left: the price */}
        <div className="relative p-7 sm:p-10">
          <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1.5 text-sun">
            <Spark className="size-3" /> {offer.validity}
          </p>
          <p className="display mt-6 text-[clamp(4.2rem,11vw,8.5rem)] leading-[0.8] tracking-[-0.06em] text-sun">{offer.price}</p>
          <p className="display mt-2 text-2xl uppercase tracking-[-0.02em] sm:text-3xl">
            {offer.label}
            {offer.period && <span className="text-paper/60"> · {offer.period}</span>}
          </p>
          <p className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
            <span className="text-sun">+</span> {offer.bonus}
          </p>
          {offer.validUntil && <p className="mt-2 text-sm text-paper/60">Offer ends {offer.validUntil}.</p>}
        </div>

        {/* perforation */}
        <div aria-hidden className="relative hidden w-0 md:block">
          <span className="absolute -top-5 left-1/2 size-10 -translate-x-1/2 rounded-full bg-sun" />
          <span className="absolute -bottom-5 left-1/2 size-10 -translate-x-1/2 rounded-full bg-sun" />
          <span className="absolute inset-y-8 left-1/2 border-l-2 border-dashed border-paper/25" />
        </div>
        <div aria-hidden className="relative h-0 md:hidden">
          <span className="absolute -left-5 top-1/2 size-10 -translate-y-1/2 rounded-full bg-sun" />
          <span className="absolute -right-5 top-1/2 size-10 -translate-y-1/2 rounded-full bg-sun" />
          <span className="absolute inset-x-8 top-1/2 border-t-2 border-dashed border-paper/25" />
        </div>

        {/* right: inclusions + CTA */}
        <div className="flex flex-col p-7 sm:p-10">
          <p className="eyebrow text-paper/60">What’s in it</p>
          <ul className="mt-4 space-y-3">
            {offer.includes.map((x) => (
              <li key={x} className="flex items-start gap-3 text-lg font-semibold">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sun text-ink">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" variant="sun" href="#contact" onClick={claim}>
              CLAIM YOUR OFFER
            </Button>
            <a
              href={whatsappLink(offerWhatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-paper/85 underline decoration-paper/30 underline-offset-4 hover:text-sun"
            >
              <WhatsAppIcon className="size-5" /> or ask on WhatsApp
            </a>
          </div>
          {confirmList.length > 0 && (
            <p className="mt-auto pt-8 text-xs leading-relaxed text-paper/55">
              <span className="font-bold text-paper/75">Good to know:</span> {confirmList.join(', ').toLowerCase()} are confirmed
              with you on a quick call before any payment. Standard terms below apply.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function Pricing() {
  const memeRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: memeRef, offset: ['start end', 'end start'] })
  const memeY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const bubbleRotate = useTransform(scrollYProgress, [0, 1], [-18, 10])

  return (
    <section id="packages" aria-labelledby="packages-title" className="relative">
      {/* ---------- yellow offer block ---------- */}
      <div className="relative overflow-clip bg-sun py-24 sm:py-32">
        <div aria-hidden className="graph-paper absolute inset-0 opacity-30 mix-blend-multiply" style={{ backgroundColor: 'transparent' }} />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="lg:col-span-7">
              <motion.div variants={fadeUp}>
                <SectionLabel n="04">Packages & offer</SectionLabel>
              </motion.div>
              <h2 id="packages-title" className="display mt-6 text-[clamp(2.7rem,7.2vw,6.8rem)] uppercase">
                <RevealWords text="Your brand deserves more than" />{' '}
                <span className="serif-i normal-case text-blue">
                  <RevealWords text="just posts." />
                </span>
              </h2>
              <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
                Get your digital presence moving with a powerful combination of professional social media content, creative
                strategy, and an interactive website offer.
              </motion.p>
            </motion.div>

            <div ref={memeRef} className="relative mx-auto w-[min(82vw,400px)] lg:col-span-5 lg:mr-0">
              <motion.figure
                style={{ y: memeY }}
                initial={{ opacity: 0, rotate: 8, scale: 0.9 }}
                whileInView={{ opacity: 1, rotate: 3, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={springPop}
              >
                <img
                  src={memes.bhagwan.src}
                  width={memes.bhagwan.w}
                  height={memes.bhagwan.h}
                  alt={memes.bhagwan.alt}
                  loading="lazy"
                  decoding="async"
                  className="sticker-shadow block h-auto w-full rounded-[22px]"
                />
              </motion.figure>
              <motion.div
                style={{ rotate: bubbleRotate }}
                className="absolute -bottom-6 -left-6 grid size-28 place-items-center rounded-full bg-blue text-center text-paper shadow-xl ring-4 ring-sun sm:-left-12 sm:size-32"
              >
                <span className="display text-[1.35rem] leading-[0.95] sm:text-2xl">
                  …posts?
                  <br />
                  <span className="serif-i text-base">seriously?</span>
                </span>
              </motion.div>
            </div>
          </div>

          <div className="mt-20 sm:mt-24">
            <OfferTicket />
          </div>
        </div>
      </div>

      {/* ---------- verified rate card ---------- */}
      <div className="relative bg-paper py-24 sm:py-28">
        <div className="container-x">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <motion.p variants={fadeUp} className="eyebrow text-muted">
                The full rate card
              </motion.p>
              <h3 className="display mt-3 text-[clamp(2.2rem,5vw,4.4rem)]">
                <RevealWords text="Monthly plans" /> <span className="serif-i text-orange"><RevealWords text="& per-reel work" /></span>
              </h3>
            </div>
            <motion.p variants={fadeUp} className="max-w-sm text-sm text-muted">
              {quotationNote}
            </motion.p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* monthly plans as two contrasting tickets */}
            {plans.map((p, i) => {
              const dark = p.id === 'premium'
              return (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'relative flex flex-col rounded-[28px] p-7 ring-2 ring-ink sm:p-8 lg:col-span-4',
                    dark ? 'bg-blue text-paper' : 'bg-paper-3 text-ink',
                  )}
                >
                  {dark && (
                    <Sticker tone="sun" rotate={6} className="absolute -top-4 right-6 text-base ring-2 ring-ink">
                      More reels
                    </Sticker>
                  )}
                  <p className="eyebrow opacity-70">Social media management</p>
                  <h4 className="display mt-2 text-4xl">{p.name}</h4>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="display text-6xl tracking-[-0.05em]">{p.price}</span>
                    <span className="text-sm font-semibold opacity-70">{p.period}</span>
                  </p>
                  <ul className={cn('mt-6 space-y-2.5 border-t-2 border-dashed pt-6', dark ? 'border-paper/30' : 'border-ink/20')}>
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.95rem] font-semibold">
                        <Check className={cn('mt-0.5 size-4 shrink-0', dark ? 'text-sun' : 'text-blue')} strokeWidth={3} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Button
                      variant={dark ? 'sun' : 'ink'}
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault()
                        preselectService('Social media management')
                        scrollToId('contact')
                      }}
                    >
                      Choose {p.name}
                    </Button>
                  </div>
                </motion.article>
              )
            })}

            {/* per-reel receipt */}
            <motion.article
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[28px] bg-paper-2 p-7 sm:p-8 lg:col-span-4"
            >
              <p className="eyebrow text-muted">Per reel · one-off</p>
              <h4 className="display mt-2 text-4xl">Reels on demand</h4>
              <ul className="mt-6 divide-y-2 divide-dashed divide-ink/15">
                {rateCard.map((r) => (
                  <li key={r.service} className="py-4 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="text-lg font-extrabold">{r.service}</span>
                      <span className="display text-2xl tracking-[-0.03em]">{r.price}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{r.unit}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{r.includes}</p>
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>

          {/* fine print */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="mt-10 grid gap-6 rounded-[28px] border-2 border-dashed border-ink/25 p-6 sm:p-8 lg:grid-cols-[auto_1fr]"
          >
            <p className="display text-2xl lg:w-56">
              The fine print <span className="serif-i block text-lg text-muted">(we keep it honest)</span>
            </p>
            <ul className="grid gap-x-8 gap-y-3 text-sm leading-relaxed text-ink-2 md:grid-cols-2">
              {terms.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
