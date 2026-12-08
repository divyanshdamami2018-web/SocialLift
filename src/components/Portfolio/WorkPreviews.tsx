import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { memes, reelScenes, carouselSlides } from '../../data/content'
import { logoMarkSrc } from '../ui/Logo'
import { cn } from '../../utils/cn'

export type PreviewSize = 'tile' | 'full'

/* ---------- Meme post ---------- */
export function PostPreview({ size }: { size: PreviewSize }) {
  const m = memes.baba
  return (
    <div className={cn('relative mx-auto', size === 'full' ? 'w-[min(100%,520px)]' : 'w-full')}>
      <img
        src={m.src}
        width={m.w}
        height={m.h}
        alt={m.alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-[18px] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
      />
    </div>
  )
}

/* ---------- Text-led reel (stories-style progress, tap to skip) ---------- */
export function ReelPreview({ size, playing }: { size: PreviewSize; playing: boolean }) {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const run = playing && inView
  const SCENE_MS = 1900

  useEffect(() => {
    if (!run) return
    const id = window.setTimeout(() => setI((v) => (v + 1) % reelScenes.length), SCENE_MS)
    return () => window.clearTimeout(id)
  }, [run, i])

  const s = reelScenes[i]
  return (
    <div
      ref={ref}
      onClick={(e) => {
        e.stopPropagation()
        setI((v) => (v + 1) % reelScenes.length)
      }}
      role="button"
      tabIndex={size === 'full' ? 0 : -1}
      aria-label={`Reel concept, scene ${i + 1} of ${reelScenes.length}: ${[s.top, s.big, s.sub].filter(Boolean).join(' ')}. Tap for next scene.`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setI((v) => (v + 1) % reelScenes.length)}
      className={cn(
        'relative mx-auto aspect-[9/16] cursor-pointer select-none overflow-hidden rounded-[28px] ring-[7px] ring-ink',
        size === 'full' ? 'w-[min(78vw,340px)]' : 'w-[min(100%,250px)]',
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={i}
          initial={{ clipPath: 'circle(0% at 50% 60%)' }}
          animate={{ clipPath: 'circle(150% at 50% 60%)' }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col justify-center p-6"
          style={{ background: s.bg, color: s.fg }}
        >
          {s.top && (
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="eyebrow mb-2 opacity-80">
              {s.top}
            </motion.p>
          )}
          <motion.p
            initial={{ y: 30, opacity: 0, rotate: -3 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ delay: 0.22, type: 'spring', stiffness: 220, damping: 18 }}
            className={cn('display leading-[0.9]', size === 'full' ? 'text-5xl' : 'text-[2.1rem]')}
          >
            {s.big}
          </motion.p>
          {s.sub && (
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.32 }} className="serif-i mt-2 text-2xl">
              {s.sub}
            </motion.p>
          )}
          {i === reelScenes.length - 1 && (
            <motion.img
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 14 }}
              src={logoMarkSrc}
              alt=""
              className="mt-5 w-16 rounded-2xl bg-paper p-2"
            />
          )}
        </motion.div>
      </AnimatePresence>
      {/* story progress */}
      <div className="absolute inset-x-3 top-3 flex gap-1">
        {reelScenes.map((_, k) => (
          <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
            <span
              key={`${k}-${i}-${run}`}
              className="block h-full origin-left rounded-full bg-white"
              style={{
                transform: k < i ? 'scaleX(1)' : 'scaleX(0)',
                animation: k === i && run ? `reel-progress ${SCENE_MS}ms linear forwards` : undefined,
              }}
            />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-[11px] font-bold" style={{ color: s.fg }}>
        <span>@sociallift</span>
        <span className="opacity-70">Concept</span>
      </div>
      <style>{`@keyframes reel-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  )
}

/* ---------- Carousel ---------- */
export function CarouselPreview({ size, playing }: { size: PreviewSize; playing: boolean }) {
  const [i, setI] = useState(0)
  const n = carouselSlides.length
  useEffect(() => {
    if (!playing || size === 'full') return
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 1600)
    return () => window.clearInterval(id)
  }, [playing, size, n])

  const go = (d: number) => (e: React.MouseEvent) => {
    e.stopPropagation()
    setI((v) => (v + d + n) % n)
  }
  const s = carouselSlides[i]
  return (
    <div className={cn('relative mx-auto', size === 'full' ? 'w-[min(86vw,520px)]' : 'w-full')}>
      <div className="relative aspect-square overflow-hidden rounded-[18px] ring-2 ring-paper/20">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={i}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-30%', opacity: 0.4 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col justify-between p-[8%]"
            style={{ background: s.bg, color: s.fg }}
            aria-live="polite"
          >
            <span className="eyebrow">
              {s.k} / 0{n}
            </span>
            <div>
              <p className={cn('display leading-[0.9]', size === 'full' ? 'text-6xl' : 'text-[clamp(2rem,3.4vw,3rem)]')}>{s.title}</p>
              <p className={cn('mt-3 font-semibold opacity-85', size === 'full' ? 'text-lg' : 'text-sm')}>{s.body}</p>
            </div>
            <span className="eyebrow opacity-70">SocialLift · swipe →</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative z-10 mt-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          {carouselSlides.map((_, k) => (
            <span key={k} className={cn('h-1.5 rounded-full transition-all duration-300', k === i ? 'w-6 bg-sun' : 'w-1.5 bg-paper/35')} />
          ))}
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={go(-1)} aria-label="Previous slide" className="grid size-8 place-items-center rounded-full bg-paper/10 text-paper hover:bg-paper/20">
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" onClick={go(1)} aria-label="Next slide" className="grid size-8 place-items-center rounded-full bg-paper text-ink hover:bg-sun">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Website ---------- */
export function WebPreview({ size, playing }: { size: PreviewSize; playing: boolean }) {
  return (
    <div className={cn('mx-auto overflow-hidden rounded-[18px] bg-paper text-ink', size === 'full' ? 'w-[min(90vw,760px)]' : 'w-full')}>
      <div className="flex items-center gap-1.5 bg-paper-2 px-3 py-2">
        <span className="size-2.5 rounded-full bg-pink" />
        <span className="size-2.5 rounded-full bg-sun" />
        <span className="size-2.5 rounded-full bg-mint" />
        <span className="ml-2 flex-1 truncate rounded-full bg-paper-3 px-3 py-0.5 text-[10px] font-semibold text-muted">yourbrand.in</span>
      </div>
      <div className={cn('relative overflow-hidden', size === 'full' ? 'h-[420px]' : 'h-[260px] sm:h-[300px]')}>
        <motion.div
          animate={{ y: playing ? '-48%' : '0%' }}
          transition={{ duration: 3.2, ease: [0.65, 0, 0.35, 1] }}
          className="grid gap-4 p-5"
        >
          <div className="grid grid-cols-[1.3fr_1fr] items-center gap-4">
            <div>
              <p className="eyebrow text-[9px] text-muted">Café · Udaipur</p>
              <p className="display mt-1 text-[clamp(1.6rem,3vw,2.6rem)] leading-[0.9]">
                Chai, cake &<br />
                <span className="serif-i text-orange">lake views.</span>
              </p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-bold text-paper">Order on WhatsApp</span>
                <span className="rounded-full px-3 py-1 text-[10px] font-bold ring-2 ring-ink">Menu</span>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-2xl bg-[linear-gradient(150deg,var(--color-orange),var(--color-pink))]">
              <span className="absolute -left-3 top-4 rotate-[-8deg] rounded-full bg-sun px-2 py-0.5 text-[10px] font-extrabold">New!</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['bg-blue', 'bg-sun', 'bg-mint'].map((c) => (
              <span key={c} className={cn('aspect-[3/4] rounded-xl', c)} />
            ))}
          </div>
          <div className="rounded-2xl bg-ink p-4 text-paper">
            <p className="display text-xl">Latest reels</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {Array.from({ length: 4 }).map((_, k) => (
                <span key={k} className="aspect-[9/16] rounded-md bg-paper/15" />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-sun p-4 text-sm font-extrabold">Visit us · Get directions →</div>
        </motion.div>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-paper to-transparent" />
      </div>
    </div>
  )
}
