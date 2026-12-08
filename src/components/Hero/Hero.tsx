import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { memes } from '../../data/content'
import { site } from '../../data/site'
import { stagger, fadeUp, easeOutExpo, springPop } from '../../animations/variants'
import { RevealWords } from '../ui/RevealWords'
import { Button } from '../ui/Button'
import { Sticker } from '../ui/Sticker'
import { Spark, SquiggleArrow } from '../ui/icons'
import { logoMarkSrc } from '../ui/Logo'
import { scrollToId } from '../../utils/scroll'
import { useFinePointer, useIsDesktop } from '../../hooks/useMediaQuery'

/** Layer that drifts with the pointer by `depth`. */
function useDepth(px: MotionValue<number>, py: MotionValue<number>, depth: number) {
  const x = useTransform(px, (v) => v * depth)
  const y = useTransform(py, (v) => v * depth)
  return { x, y }
}

function RotatingSeal({ className }: { className?: string }) {
  const text = '• ELEVATE BRANDS • AMPLIFY IMPACT • SOCIALLIFT '
  return (
    <div className={className}>
      <div className="relative grid size-full place-items-center rounded-full bg-paper-3 ring-2 ring-ink">
        <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full" aria-hidden>
          <defs>
            <path id="seal-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
          </defs>
          <text className="fill-ink" style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 15.2, letterSpacing: 3.1 }}>
            <textPath href="#seal-circle">{text}</textPath>
          </text>
        </svg>
        <img src={logoMarkSrc} alt="" className="w-[46%]" width={240} height={212} />
      </div>
    </div>
  )
}

export function Hero() {
  const fine = useFinePointer()
  const desktop = useIsDesktop()
  const sectionRef = useRef<HTMLElement>(null)

  // pointer parallax (desktop mouse only)
  const px = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  const py = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  const onMove = (e: React.PointerEvent) => {
    if (!fine || e.pointerType !== 'mouse') return
    px.set(e.clientX / window.innerWidth - 0.5)
    py.set(e.clientY / window.innerHeight - 0.5)
  }
  const card = useDepth(px, py, -18)
  const cut = useDepth(px, py, 34)
  const pills = useDepth(px, py, 26)
  const seal = useDepth(px, py, -30)

  // scroll parallax
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const collageY = useTransform(scrollYProgress, [0, 1], [0, desktop ? -120 : -30])
  const headY = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-clip pb-10 pt-28 sm:pt-36 lg:min-h-[100svh] lg:pb-14 lg:pt-40"
    >
      {/* soft colour fields behind the collage */}
      <div aria-hidden className="pointer-events-none absolute -right-[12vw] top-[8vh] -z-10 size-[58vw] max-w-[820px] rounded-full bg-sun/45 blur-[90px] lg:size-[46vw]" />
      <div aria-hidden className="pointer-events-none absolute -left-[10vw] bottom-[-10vh] -z-10 size-[40vw] rounded-full bg-sky/15 blur-[100px]" />

      <div className="container-x relative">
        <motion.div initial="hidden" animate="show" variants={stagger(0.08, 0.15)} style={{ y: headY }} className="relative z-10">
          <motion.p variants={fadeUp} className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/70 sm:mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-paper">
              <span className="size-2 rounded-full bg-sun" data-anim-loop style={{ animation: 'rec-blink 1.4s steps(1) infinite' }} />
              <span className="hidden sm:inline">Creative studio · </span>
              {site.location}
            </span>
            <span>Reels · Social · Websites</span>
          </motion.p>

          <h1 id="hero-title" className="display text-[clamp(3.25rem,13.6vw,5.4rem)] uppercase sm:text-[clamp(4rem,10.5vw,7.5rem)] lg:text-[clamp(4.5rem,7.4vw,9.25rem)]">
            <span className="block">
              <RevealWords text="We make brands" />
            </span>{' '}
            <span className="block pl-[6vw] lg:pl-[7vw]">
              <span className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
                <motion.span
                  variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease: easeOutExpo } } }}
                  className="serif-i lift-gradient-text inline-block pr-[0.12em] normal-case text-[1.18em] leading-[0.85]"
                >
                  impossible
                </motion.span>
              </span>
            </span>{' '}
            <span className="block">
              <RevealWords text="to" />{' '}
              <span className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
                <motion.span
                  variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease: easeOutExpo } } }}
                  className="marker inline-block"
                >
                  ignore.
                </motion.span>
              </span>
            </span>
          </h1>

          <div className="mt-8 grid gap-7 sm:mt-10 lg:mt-12 lg:max-w-[52%]">
            <motion.p variants={fadeUp} className="max-w-[34rem] text-[1.05rem] leading-relaxed text-ink-2 sm:text-lg">
              From scroll-stopping content to powerful digital experiences, we help businesses build their presence,
              connect with people, and grow online.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                variant="ink"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('contact')
                }}
              >
                Let’s Build Your Brand
              </Button>
              <Button
                size="lg"
                variant="outline"
                href="#work"
                icon={<ArrowDown className="size-[42%]" strokeWidth={2.5} />}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('work')
                }}
              >
                Explore Our Work
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* ---------------- Collage ---------------- */}
        <motion.div
          style={{ y: collageY }}
          className="relative mx-auto mt-14 aspect-[4/4.6] w-[min(92vw,460px)] sm:mt-16 lg:absolute lg:right-[clamp(1.15rem,4vw,3rem)] lg:top-[-2rem] lg:mt-0 lg:aspect-auto lg:h-[min(78vh,690px)] lg:w-[min(36vw,520px)]"
        >
          {/* main meme card */}
          <motion.figure
            style={card}
            initial={{ opacity: 0, y: 80, rotate: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, rotate: 4, scale: 1 }}
            transition={{ ...springPop, delay: 0.55 }}
            className="absolute right-[2%] top-[2%] w-[78%] lg:top-[6%]"
          >
            <img
              src={memes.sarkar.src}
              width={memes.sarkar.w}
              height={memes.sarkar.h}
              alt={memes.sarkar.alt}
              fetchPriority="high"
              decoding="async"
              className="sticker-shadow block h-auto w-full rounded-[22px]"
            />
          </motion.figure>

          {/* dollar cut-out sticker */}
          <motion.div
            style={cut}
            initial={{ opacity: 0, x: -60, rotate: -20 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={{ ...springPop, delay: 0.85 }}
            className="absolute bottom-[0%] left-[-4%] w-[52%] lg:bottom-[2%] lg:left-[-8%]"
          >
            <img
              src={memes.dollar.src}
              width={memes.dollar.w}
              height={memes.dollar.h}
              alt={memes.dollar.alt}
              decoding="async"
              className="sticker-shadow block h-auto w-full"
            />
          </motion.div>

          {/* stickers */}
          <motion.div style={pills} className="pointer-events-none absolute inset-0">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...springPop, delay: 1.05 }}
              className="absolute left-[2%] top-[8%] lg:left-[2%] lg:top-[50%]"
            >
              <Sticker tone="orange" rotate={-12}>
                Reels <Spark className="size-3.5" />
              </Sticker>
            </motion.span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...springPop, delay: 1.15 }}
              className="absolute right-[-3%] top-[58%] lg:right-[-6%]"
            >
              <Sticker tone="blue" rotate={9}>
                Hinglish hooks
              </Sticker>
            </motion.span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...springPop, delay: 1.25 }}
              className="absolute bottom-[6%] right-[8%]"
            >
              <a
                href={site.socials.instagram ?? '#instagram'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow SocialLift on Instagram, @${site.instagramHandle}`}
                className="pointer-events-auto inline-block transition-transform duration-300 hover:-translate-y-1 hover:rotate-3"
              >
                <Sticker tone="sun" rotate={-5} className="ring-2 ring-ink">
                  @{site.instagramHandle}
                </Sticker>
              </a>
            </motion.span>
          </motion.div>

          <motion.div
            style={seal}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ ...springPop, delay: 1.3 }}
            className="absolute -top-6 right-[-2%] hidden size-28 lg:block xl:size-32"
          >
            <RotatingSeal className="size-full" />
          </motion.div>
        </motion.div>

        {/* ---------------- Fact strip ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: easeOutExpo }}
          className="relative z-10 mt-12 flex flex-col gap-5 border-t-2 border-ink pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-[clamp(3rem,9vh,6rem)] lg:max-w-[58%]"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:flex sm:gap-8">
            <div>
              <dt className="eyebrow text-[0.65rem] text-muted">Reels from</dt>
              <dd className="display text-2xl tracking-[-0.03em]">₹1,400</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.65rem] text-muted">Limited offer</dt>
              <dd className="display text-2xl tracking-[-0.03em]">₹12,000 + free website</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="eyebrow text-[0.65rem] text-muted">Platforms</dt>
              <dd className="display text-2xl tracking-[-0.03em]">Instagram + Facebook</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => scrollToId('services')}
            className="group hidden items-center gap-2 text-sm font-bold sm:inline-flex"
            aria-label="Scroll to services"
          >
            <SquiggleArrow className="w-14 rotate-[20deg] text-blue transition-transform duration-500 group-hover:translate-x-1" />
            Scroll
          </button>
        </motion.div>
      </div>
    </section>
  )
}
