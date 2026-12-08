import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, LayoutGroup } from 'framer-motion'
import { Shuffle, Camera } from 'lucide-react'
import type { ServiceDemo } from '../../data/content'
import { plans } from '../../data/pricing'
import { cn } from '../../utils/cn'

/* ---------- 01 Shoot: viewfinder with tap-to-focus + shutter ---------- */
function ShootDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const [focus, setFocus] = useState({ x: 50, y: 45 })
  const [shots, setShots] = useState(0)
  const [flash, setFlash] = useState(0)
  const [t, setT] = useState(0)

  useEffect(() => {
    if (!inView) return
    const id = window.setInterval(() => setT((v) => v + 1), 1000)
    return () => window.clearInterval(id)
  }, [inView])

  const tc = `00:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div
        ref={ref}
        role="img"
        aria-label="Camera viewfinder demo — tap to move focus"
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setFocus({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
        }}
        className="relative aspect-[9/14] w-[min(100%,200px)] cursor-crosshair sm:w-[min(100%,230px)] overflow-hidden rounded-[26px] bg-ink ring-[6px] ring-ink"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,#ff9a52,transparent_55%),radial-gradient(circle_at_75%_70%,#2350f5,transparent_55%),linear-gradient(160deg,#f23d8e,#0e1126)] opacity-90" />
        {/* rule of thirds */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="border-[0.5px] border-white/25" />
          ))}
        </div>
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white">
          <span className="size-1.5 rounded-full bg-red-500" data-anim-loop style={{ animation: 'rec-blink 1s steps(1) infinite' }} />
          REC {tc}
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white">4K · 9:16</div>
        <motion.span
          animate={{ left: `${focus.x}%`, top: `${focus.y}%`, scale: [1.4, 1] }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-md border-2 border-sun"
        />
        <AnimatePresence>
          {flash > 0 && (
            <motion.span key={flash} initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 0.45 }} className="absolute inset-0 bg-white" />
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => {
          setShots((s) => s + 1)
          setFlash((f) => f + 1)
        }}
        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold text-paper transition-transform active:scale-95"
      >
        <Camera className="size-4" /> Take a shot {shots > 0 && <span className="rounded-full bg-sun px-1.5 text-ink">{shots}</span>}
      </button>
    </div>
  )
}

/* ---------- 02 Edit: timeline with shuffle-able clips ---------- */
const clipColors = ['bg-orange', 'bg-blue', 'bg-pink', 'bg-sun']
function EditDemo() {
  const [clips, setClips] = useState(['Hook', 'Product', 'Detail', 'CTA'])
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  return (
    <div ref={ref} className="w-full max-w-md rounded-2xl bg-ink p-4 text-paper">
      <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-paper/60">
        <span>Timeline · reel_v1</span>
        <button
          type="button"
          onClick={() => setClips((c) => [...c].sort(() => Math.random() - 0.5))}
          className="inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-2.5 py-1 text-paper transition-colors hover:bg-paper/20"
        >
          <Shuffle className="size-3" /> Re-cut
        </button>
      </div>
      <div className="relative space-y-2">
        <LayoutGroup>
          <div className="flex gap-1.5">
            {clips.map((c) => (
              <motion.div
                layout
                key={c}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className={cn('h-11 flex-1 rounded-md px-2 py-1 text-[11px] font-bold text-ink', clipColors[['Hook', 'Product', 'Detail', 'CTA'].indexOf(c)])}
              >
                {c}
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
        <div className="flex gap-1.5">
          {['Text', 'overlay', 'captions'].map((t, i) => (
            <div key={t} className={cn('h-5 rounded bg-paper/80 px-2 text-[10px] font-bold leading-5 text-ink', i === 1 ? 'flex-[2]' : 'flex-1')}>
              {t}
            </div>
          ))}
        </div>
        <div className="flex h-7 items-end gap-[3px] rounded bg-paper/10 px-1.5 pb-1" aria-hidden>
          {Array.from({ length: 44 }).map((_, i) => (
            <span key={i} className="flex-1 rounded-sm bg-mint/80" style={{ height: `${25 + Math.abs(Math.sin(i * 1.7)) * 70}%` }} />
          ))}
        </div>
        <motion.span
          aria-hidden
          animate={inView ? { left: ['0%', '100%'] } : undefined}
          transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
          className="absolute -bottom-1 -top-1 w-0.5 bg-sun shadow-[0_0_8px_var(--color-sun)]"
        />
      </div>
      <p className="mt-3 text-[11px] text-paper/60">Color correction · music · transitions · text overlays · export</p>
    </div>
  )
}

/* ---------- 03 Calendar: 8 vs 12 reels per month (from the rate card) ---------- */
function spread(n: number, days = 30) {
  return Array.from({ length: n }, (_, i) => Math.round(((i + 0.5) * days) / n))
}
function CalendarDemo() {
  const [planId, setPlanId] = useState<'standard' | 'premium'>('standard')
  const plan = plans.find((p) => p.id === planId)!
  const reelDays = new Set(spread(plan.reelsPerMonth))
  return (
    <div className="w-full max-w-sm">
      <div role="tablist" aria-label="Plan" className="mb-3 inline-flex rounded-full bg-ink/10 p-1">
        {plans.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={planId === p.id}
            onClick={() => setPlanId(p.id)}
            className="relative rounded-full px-4 py-1.5 text-xs font-bold"
          >
            {planId === p.id && <motion.span layoutId="cal-pill" className="absolute inset-0 rounded-full bg-ink" />}
            <span className={cn('relative', planId === p.id ? 'text-paper' : 'text-ink')}>
              {p.name} · {p.reelsPerMonth} reels
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 rounded-2xl bg-paper-3 p-3 ring-2 ring-ink">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="pb-1 text-center text-[10px] font-bold text-muted">
            {d}
          </span>
        ))}
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
          const on = reelDays.has(d)
          return (
            <div key={d} className="relative grid aspect-square place-items-center rounded-md bg-paper-2 text-[10px] font-semibold text-ink/50">
              {d}
              <AnimatePresence>
                {on && (
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18, delay: d * 0.012 }}
                    className="absolute inset-0.5 grid place-items-center rounded-md bg-pink text-[9px] font-extrabold text-paper"
                  >
                    REEL
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
      <p className="mt-2 text-[11px] text-muted">Illustrative schedule. Actual posting days are planned with you.</p>
    </div>
  )
}

/* ---------- 04 Ads: who pays what + targeting rings ---------- */
function AdsDemo() {
  const layers = ['Location', 'Age', 'Interests'] as const
  const [on, setOn] = useState<Record<string, boolean>>({ Location: true, Age: false, Interests: false })
  const count = Object.values(on).filter(Boolean).length
  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
      <div className="space-y-2 text-sm">
        <div className="rounded-xl bg-paper-3 p-3 ring-2 ring-ink">
          <p className="eyebrow text-[10px] text-muted">You</p>
          <p className="font-bold">Ad budget → paid directly to Meta</p>
        </div>
        <div className="rounded-xl bg-ink p-3 text-paper">
          <p className="eyebrow text-[10px] text-paper/60">SocialLift</p>
          <p className="font-bold">Setup · targeting · management</p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {layers.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={on[l]}
              onClick={() => setOn((s) => ({ ...s, [l]: !s[l] }))}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-bold ring-2 ring-ink transition-colors',
                on[l] ? 'bg-sky text-ink' : 'bg-transparent text-ink/70',
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mx-auto grid size-36 place-items-center" aria-hidden>
        {[1, 0.72, 0.44].map((s, i) => (
          <motion.span
            key={i}
            animate={{ scale: i < count && i < 2 ? s * 1.04 : s, opacity: i < count && i < 2 ? 0.2 : 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="absolute size-full rounded-full border-2 border-dashed border-ink bg-sky/20"
          />
        ))}
        <span className="relative rounded-full bg-ink px-2 py-1 text-[10px] font-bold text-sun">Your buyer</span>
      </div>
    </div>
  )
}

/* ---------- 05 Web: mini browser that scrolls on hover / tap ---------- */
function WebDemo() {
  const [go, setGo] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setGo((g) => !g)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setGo(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setGo(false)}
      className="block w-full max-w-md overflow-hidden rounded-2xl bg-paper-3 text-left ring-2 ring-ink"
      aria-label="Website preview — tap to scroll"
    >
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper-2 px-3 py-2">
        <span className="size-2.5 rounded-full bg-pink" />
        <span className="size-2.5 rounded-full bg-sun" />
        <span className="size-2.5 rounded-full bg-mint" />
        <span className="ml-2 flex-1 truncate rounded-full bg-paper-3 px-3 py-0.5 text-[10px] font-semibold text-muted">yourbrand.in</span>
      </div>
      <div className="relative h-44 overflow-hidden">
        <motion.div animate={{ y: go ? -150 : 0 }} transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }} className="space-y-3 p-4">
          <div className="display text-2xl leading-[0.9]">
            Your brand,
            <br />
            <span className="serif-i text-blue">online.</span>
          </div>
          <div className="flex gap-2">
            <span className="h-5 w-20 rounded-full bg-ink" />
            <span className="h-5 w-14 rounded-full ring-2 ring-ink" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <span className="aspect-square rounded-lg bg-orange" />
            <span className="aspect-square rounded-lg bg-blue" />
            <span className="aspect-square rounded-lg bg-pink" />
          </div>
          <div className="h-16 rounded-lg bg-sun p-2 text-xs font-extrabold">WhatsApp us →</div>
          <div className="h-12 rounded-lg bg-paper-2" />
        </motion.div>
      </div>
      <p className="border-t-2 border-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
        {go ? 'Scrolling…' : 'Hover or tap to scroll'}
      </p>
    </button>
  )
}

export function ServiceDemoView({ demo }: { demo: ServiceDemo }) {
  switch (demo) {
    case 'shoot':
      return <ShootDemo />
    case 'edit':
      return <EditDemo />
    case 'calendar':
      return <CalendarDemo />
    case 'ads':
      return <AdsDemo />
    case 'web':
      return <WebDemo />
  }
}
