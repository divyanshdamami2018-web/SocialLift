import { marqueeWords, marqueeWords2 } from '../../data/content'
import { Spark } from '../ui/icons'
import { cn } from '../../utils/cn'

function Row({ words, dir, className, sparkClass, duration }: { words: string[]; dir: 'left' | 'right'; className: string; sparkClass: string; duration: string }) {
  // Two identical halves → translate -50% loops seamlessly.
  const half = (
    <div className="flex shrink-0 items-center">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="display whitespace-nowrap px-5 text-[clamp(1.6rem,4.4vw,3.4rem)] uppercase leading-none tracking-[-0.035em] sm:px-8">{w}</span>
          <Spark className={cn('size-[clamp(1rem,2.2vw,1.6rem)] shrink-0', sparkClass)} />
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn('marquee overflow-hidden py-4 sm:py-5', className)}>
      <div className="marquee-track" data-dir={dir} style={{ ['--marquee-duration' as string]: duration }}>
        {half}
        {half}
      </div>
    </div>
  )
}

/** Two crossing strips: yellow runs left, ink runs right. Decorative, so hidden from AT with a text alternative. */
export function Marquee() {
  return (
    <section aria-label="What we do" className="relative z-20 -my-2 overflow-x-clip py-10 sm:py-14">
      <p className="sr-only">{marqueeWords.join(', ')}</p>
      <div aria-hidden className="relative">
        <Row words={marqueeWords} dir="left" duration="42s" className="relative z-10 -rotate-[1.6deg] scale-[1.05] bg-sun text-ink ring-2 ring-ink" sparkClass="text-blue" />
        <Row
          words={marqueeWords2}
          dir="right"
          duration="36s"
          className="relative -mt-3 rotate-[1.4deg] scale-[1.05] bg-ink text-paper sm:-mt-4"
          sparkClass="text-orange"
        />
      </div>
    </section>
  )
}
