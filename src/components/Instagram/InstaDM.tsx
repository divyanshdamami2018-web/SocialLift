import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ChevronLeft, RotateCcw, Check, Send } from 'lucide-react'
import { site } from '../../data/site'
import { dmScript } from '../../data/content'
import { fadeUp, stagger, viewportOnce, springPop } from '../../animations/variants'
import { SectionLabel } from '../ui/SectionLabel'
import { RevealWords } from '../ui/RevealWords'
import { Button } from '../ui/Button'
import { Sticker } from '../ui/Sticker'
import { InstagramIcon } from '../ui/icons'
import { logoMarkSrc } from '../ui/Logo'
import { cn } from '../../utils/cn'

const handle = site.instagramHandle
const profileUrl = site.socials.instagram ?? `https://www.instagram.com/${handle}/`
const dmUrl = `https://ig.me/m/${handle}`

/* ---------- the giant handle: letters hop on hover / tap, click copies ---------- */
function HopHandle() {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const chars = `@${handle}`.split('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`@${handle}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.open(profileUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="relative inline-block">
      <motion.button
        ref={ref}
        type="button"
        onClick={copy}
        initial="rest"
        animate={seen ? 'hop' : 'rest'}
        whileHover="hop"
        whileTap="hop"
        aria-label={`Copy Instagram handle @${handle}`}
        className="display block cursor-copy whitespace-nowrap text-left text-[clamp(2.3rem,14vw,7.2rem)] leading-none tracking-[-0.05em] text-paper"
      >
        {chars.map((c, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={{
              rest: { y: 0, rotate: 0 },
              hop: (k: number) => ({
                y: [0, -18, 0],
                rotate: [0, k % 2 ? 6 : -6, 0],
                transition: { duration: 0.5, delay: k * 0.035, ease: 'easeOut' },
              }),
            }}
            className={cn('inline-block', c === '@' && 'serif-i pr-[0.04em] text-sun', c === '.' && 'text-pink', c === '8' && 'text-sun')}
          >
            {c}
          </motion.span>
        ))}
      </motion.button>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ scale: 0, rotate: -20, y: 10 }}
            animate={{ scale: 1, rotate: -8, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={springPop}
            className="absolute -top-6 right-0 sm:-right-6"
          >
            <Sticker tone="sun" rotate={-8} className="ring-2 ring-ink">
              <Check className="size-4" strokeWidth={3} /> copied!
            </Sticker>
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Handle copied to clipboard' : ''}
      </span>
    </div>
  )
}

/* ---------- DM thread that types itself out ---------- */
function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      className="ml-auto flex w-fit gap-1 rounded-full bg-paper/10 px-3.5 py-3"
      aria-hidden
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          className="size-1.5 rounded-full bg-paper"
        />
      ))}
    </motion.div>
  )
}

function DMPhone() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.45 })
  const [shown, setShown] = useState(reduce ? dmScript.length : 0)
  const [typing, setTyping] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (inView) setStarted(true)
  }, [inView])

  // step through the script: SocialLift replies get a typing indicator first
  useEffect(() => {
    if (!started || reduce || shown >= dmScript.length) return
    const next = dmScript[shown]
    if (next.from === 'us') {
      setTyping(true)
      const t1 = window.setTimeout(() => {
        setTyping(false)
        setShown((s) => s + 1)
      }, 1100)
      return () => window.clearTimeout(t1)
    }
    const t2 = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 400 : 900)
    return () => window.clearTimeout(t2)
  }, [started, shown, reduce])

  const done = shown >= dmScript.length

  return (
    <div ref={ref} className="relative mx-auto w-[min(100%,370px)]">
      <div className="relative overflow-hidden rounded-[46px] bg-ink p-2.5 shadow-[0_50px_90px_-30px_rgb(0_0_0/0.6)] ring-1 ring-paper/15">
        <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[38px] bg-[#0b0d1d] sm:h-[600px]">
          {/* notch */}
          <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

          {/* header */}
          <div className="flex items-center gap-3 border-b border-paper/10 px-4 pb-3 pt-11 text-paper">
            <ChevronLeft className="size-5 opacity-70" aria-hidden />
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[conic-gradient(from_200deg,var(--color-blue),var(--color-pink),var(--color-orange),var(--color-sun),var(--color-blue))] p-[2px]">
              <span className="grid size-full place-items-center rounded-full bg-paper">
                <img src={logoMarkSrc} alt="" className="w-[70%]" width={240} height={212} />
              </span>
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-sm font-bold">{handle}</span>
              <span className="block truncate text-[11px] text-paper/55">SocialLift · {site.location}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setShown(0)
                setTyping(false)
                setStarted(true)
              }}
              aria-label="Replay conversation"
              className="grid size-9 place-items-center rounded-full bg-paper/10 transition-colors hover:bg-paper/20"
            >
              <RotateCcw className="size-4" />
            </button>
          </div>

          {/* messages */}
          <ol className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3.5 py-4" aria-label={`Example chat with @${handle}`}>
            <AnimatePresence initial={false}>
              {dmScript.slice(0, shown).map((m, i) => {
                const us = m.from === 'us'
                return (
                  <motion.li
                    key={`${i}-${m.text}`}
                    layout
                    initial={{ opacity: 0, scale: 0.6, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    style={{ originX: us ? 1 : 0, originY: 1 }}
                    className={cn('relative max-w-[82%]', us ? 'ml-auto' : 'mr-auto', m.reaction && 'mb-3')}
                  >
                    <p
                      className={cn(
                        'rounded-[22px] px-4 py-2.5 text-[0.92rem] font-medium leading-snug',
                        us
                          ? 'rounded-br-md bg-[linear-gradient(135deg,var(--color-blue),#7b3cf0_60%,var(--color-pink))] text-paper'
                          : 'rounded-bl-md bg-paper/10 text-paper',
                      )}
                    >
                      {m.handle ? (
                        <>
                          {m.text.split(`@${handle}`)[0]}
                          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="font-extrabold text-sun underline decoration-2 underline-offset-2">
                            @{handle}
                          </a>
                          {m.text.split(`@${handle}`)[1]}
                        </>
                      ) : (
                        m.text
                      )}
                    </p>
                    {m.reaction && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.4, 1] }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="absolute -bottom-3.5 right-3 grid size-6 place-items-center rounded-full bg-ink-2 text-xs ring-2 ring-[#0b0d1d]"
                        aria-label="reacted with a heart"
                      >
                        {m.reaction}
                      </motion.span>
                    )}
                  </motion.li>
                )
              })}
              {typing && (
                <motion.li key="typing" layout className="list-none">
                  <TypingDots />
                </motion.li>
              )}
            </AnimatePresence>
            {done && (
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-1 text-right text-[10px] font-semibold text-paper/45">
                Seen just now
              </motion.li>
            )}
          </ol>

          {/* composer = real DM link */}
          <a
            href={dmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-3 mb-4 flex items-center gap-2 rounded-full bg-paper/10 py-1.5 pl-1.5 pr-4 text-sm text-paper/60 ring-1 ring-paper/10 transition-colors hover:bg-paper/15"
          >
            <span className="grid size-8 place-items-center rounded-full bg-blue text-paper">
              <InstagramIcon className="size-4" />
            </span>
            <span className="flex-1">Message @{handle}…</span>
            <Send className="size-4 text-sun transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  )
}

export function InstaDM() {
  return (
    <section id="instagram" aria-labelledby="insta-title" className="graph-paper-dark relative overflow-clip bg-blue py-24 text-paper sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-1/3 size-[460px] rounded-full bg-pink/40 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[380px] rounded-full bg-sky/40 blur-[110px]" />

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="lg:col-span-7">
          <motion.div variants={fadeUp}>
            <SectionLabel n="06" dark>
              Instagram
            </SectionLabel>
          </motion.div>
          <h2 id="insta-title" className="display mt-6 text-[clamp(2.8rem,7.4vw,6.8rem)]">
            <RevealWords text="Slide into" />{' '}
            <span className="serif-i block text-sun">
              <RevealWords text="our DMs." />
            </span>
          </h2>

          <motion.div variants={fadeUp} className="mt-10">
            <p className="eyebrow mb-2 text-paper/60">Tap the handle to copy it</p>
            <HopHandle />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
            Reels, behind-the-scenes and the occasional meme that hits a little too close to home. Follow along — and if
            your brand needs a glow-up, the DMs are open.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={profileUrl} external variant="paper" size="lg" icon={<InstagramIcon className="size-[48%]" />}>
              Follow @{handle}
            </Button>
            <Button href={dmUrl} external variant="sun" size="lg" icon={<Send className="size-[42%]" />}>
              DM us
            </Button>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-3" aria-label="What you'll find there">
            {[
              { t: 'Reels drop here', tone: 'sun' as const, r: -5 },
              { t: 'Memes with a brief', tone: 'pink' as const, r: 4 },
              { t: 'BTS from shoots', tone: 'ink' as const, r: -3 },
            ].map((s) => (
              <li key={s.t}>
                <Sticker tone={s.tone} rotate={s.r} className="text-sm sm:text-base">
                  {s.t}
                </Sticker>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 70, rotate: 6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2.5 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          className="relative lg:col-span-5"
        >
          <DMPhone />
          <Sticker tone="sun" rotate={-10} className="absolute -left-2 top-16 ring-2 ring-ink sm:-left-8">
            DMs open ✌
          </Sticker>
          <Sticker tone="orange" rotate={8} className="absolute -right-1 bottom-24 sm:-right-6">
            Hinglish OK
          </Sticker>
        </motion.div>
      </div>
    </section>
  )
}
