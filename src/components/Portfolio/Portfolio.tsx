import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import { workItems, type WorkItem } from '../../data/content'
import { fadeUp, stagger, viewportOnce, easeOutExpo } from '../../animations/variants'
import { SectionLabel } from '../ui/SectionLabel'
import { RevealWords } from '../ui/RevealWords'
import { PostPreview, ReelPreview, CarouselPreview, WebPreview, type PreviewSize } from './WorkPreviews'
import { useFinePointer } from '../../hooks/useMediaQuery'
import { startScroll, stopScroll } from '../../utils/scroll'
import { cn } from '../../utils/cn'

function Preview({ item, size, playing }: { item: WorkItem; size: PreviewSize; playing: boolean }) {
  switch (item.kind) {
    case 'post':
      return <PostPreview size={size} />
    case 'reel':
      return <ReelPreview size={size} playing={playing} />
    case 'carousel':
      return <CarouselPreview size={size} playing={playing} />
    case 'web':
      return <WebPreview size={size} playing={playing} />
  }
}

const layout: Record<string, string> = {
  'hinglish-meme-post': 'lg:col-span-5 lg:row-span-2',
  'pov-reel': 'lg:col-span-3',
  carousel: 'lg:col-span-4',
  website: 'lg:col-span-7',
}
const tilt: Record<string, number> = { 'hinglish-meme-post': -1.2, 'pov-reel': 1.4, carousel: -0.8, website: 0.6 }

function Tile({ item, onOpen, setCursor }: { item: WorkItem; onOpen: () => void; setCursor: (v: boolean) => void }) {
  const [hover, setHover] = useState(false)
  // Reel + carousel autoplay on touch screens when visible; on desktop they play on hover.
  const fine = useFinePointer()
  const playing = fine ? hover : item.kind === 'reel' || item.kind === 'carousel'

  return (
    <motion.article
      variants={fadeUp}
      className={cn('group relative', layout[item.id])}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        setHover(true)
        setCursor(true)
      }}
      onPointerLeave={() => {
        setHover(false)
        setCursor(false)
      }}
    >
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-ink-2/60 p-4 ring-1 ring-paper/10 transition-[transform,background-color] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-ink-2 sm:p-5"
        style={{ transform: hover ? `rotate(${tilt[item.id]}deg) translateY(-6px)` : undefined }}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="eyebrow rounded-full bg-sun px-2.5 py-1 text-[10px] text-ink">{item.label}</span>
          <span className="eyebrow text-[10px] text-paper/55">{item.format}</span>
        </div>
        <div className={cn('flex flex-1 justify-center', item.kind === 'post' ? 'items-start' : 'items-center')}>
          <Preview item={item} size="tile" playing={playing} />
        </div>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <h3 className="display text-[clamp(1.4rem,2vw,1.9rem)] tracking-[-0.03em] text-paper">{item.title}</h3>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-paper/60">{item.description}</p>
          </div>
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Open preview: ${item.title}`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45 after:absolute after:inset-0 after:content-['']"
          >
            <ArrowUpRight className="size-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function Portfolio() {
  const [open, setOpen] = useState<WorkItem | null>(null)
  const [cursorOn, setCursorOn] = useState(false)
  const fine = useFinePointer()
  const cx = useSpring(useMotionValue(-200), { stiffness: 500, damping: 40 })
  const cy = useSpring(useMotionValue(-200), { stiffness: 500, damping: 40 })
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    stopScroll()
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => {
      startScroll()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      onPointerMove={(e) => {
        if (!fine) return
        cx.set(e.clientX)
        cy.set(e.clientY)
      }}
      className="graph-paper-dark relative overflow-clip bg-ink py-24 text-paper sm:py-32"
    >
      {/* "View" cursor */}
      {fine && (
        <motion.div
          aria-hidden
          style={{ x: cx, y: cy }}
          className="pointer-events-none fixed left-0 top-0 z-40 -ml-11 -mt-11"
        >
          <motion.span
            animate={{ scale: cursorOn && !open ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="display grid size-22 place-items-center rounded-full bg-sun text-lg text-ink"
          >
            View
          </motion.span>
        </motion.div>
      )}

      <div className="container-x">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div variants={fadeUp}>
              <SectionLabel n="03" dark>
                Our work
              </SectionLabel>
            </motion.div>
            <h2 id="work-title" className="display mt-6 text-[clamp(2.6rem,7vw,6.2rem)]">
              <RevealWords text="The concept lab." />{' '}
              <span className="serif-i block text-sun">
                <RevealWords text="Formats we live in." />
              </span>
            </h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-paper/70 lg:col-span-4 lg:justify-self-end">
            No borrowed logos, no invented case studies. These are clearly-labelled concept pieces that show the kinds of
            posts, reels, carousels and websites we make. Hover to play, tap to open.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger(0.12)}
          className="grid gap-5 sm:grid-cols-2 lg:auto-rows-[minmax(0,auto)] lg:grid-cols-12"
        >
          {workItems.map((w) => (
            <Tile key={w.id} item={w} onOpen={() => setOpen(w)} setCursor={setCursorOn} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-ink/85 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ y: 60, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 30, scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-5xl rounded-[32px] bg-ink-2 p-5 text-paper ring-1 ring-paper/15 sm:p-8"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-paper text-ink hover:bg-sun"
              >
                <X className="size-5" />
              </button>
              <div className="grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-center">
                <div className="flex justify-center">
                  <Preview item={open} size="full" playing />
                </div>
                <div>
                  <p className="eyebrow mb-3 text-sun">
                    {open.label} · {open.format}
                  </p>
                  <h3 id="work-modal-title" className="display text-[clamp(2rem,4vw,3.4rem)]">
                    {open.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-paper/75">{open.description}</p>
                  <p className="mt-6 rounded-2xl bg-paper/5 p-4 text-xs leading-relaxed text-paper/55 ring-1 ring-paper/10">
                    Concept demonstration created to show a format — not a client project.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
