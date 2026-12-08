import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Phone } from 'lucide-react'
import { navLinks, type SectionId } from '../../data/content'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToId, startScroll, stopScroll } from '../../utils/scroll'
import { whatsappLink, defaultWhatsappText } from '../../utils/whatsapp'
import { cn } from '../../utils/cn'
import { LogoLockup } from '../ui/Logo'
import { Button } from '../ui/Button'
import { WhatsAppIcon, InstagramIcon } from '../ui/icons'
import { easeOutExpo } from '../../animations/variants'

const ids = navLinks.map((l) => l.id)

export function Navbar() {
  const active = useActiveSection(ids)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 520 && y > prev + 2 && !open)
    if (y < prev - 2) setHidden(false)
  })

  // lock scroll + esc while the mobile menu is open
  useEffect(() => {
    if (!open) return
    stopScroll()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      startScroll()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      toggleRef.current?.focus()
    }
  }, [open])

  const go = (id: SectionId | 'contact') => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // let the overlay start closing before the scroll begins
    window.setTimeout(() => scrollToId(id), open ? 280 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: easeOutExpo }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className={cn('container-x transition-[padding] duration-500', scrolled ? 'pt-2.5' : 'pt-4 sm:pt-6')}>
          <nav
            aria-label="Main"
            className={cn(
              'flex items-center justify-between gap-4 rounded-full transition-all duration-500 ease-[var(--ease-out-expo)]',
              scrolled
                ? 'bg-paper-3/95 py-2 pl-4 pr-2 shadow-[0_12px_40px_-16px_rgb(14_17_38/0.35)] ring-1 ring-ink/10 backdrop-blur-sm'
                : 'bg-transparent py-1 pl-0 pr-0',
            )}
          >
            <a href="#home" onClick={go('home')} className="shrink-0 rounded-full" aria-label="SocialLift — back to top">
              <LogoLockup markClass={scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'} />
            </a>

            <ul className="relative hidden items-center gap-1 rounded-full bg-paper-2/80 p-1 lg:flex">
              {navLinks.map((l) => {
                const isActive = active === l.id
                return (
                  <li key={l.id} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-sun"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <a
                      href={`#${l.id}`}
                      onClick={go(l.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300 xl:px-4',
                        isActive ? 'text-ink' : 'text-ink/65 hover:text-ink',
                      )}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              {site.socials.instagram && (
                <a
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SocialLift on Instagram (@${site.instagramHandle})`}
                  title={`@${site.instagramHandle}`}
                  className="hidden size-11 place-items-center rounded-full bg-paper-3 ring-2 ring-ink transition-all duration-300 hover:-rotate-12 hover:bg-pink hover:text-paper sm:grid"
                >
                  <InstagramIcon className="size-5" />
                </a>
              )}
              <span className="hidden sm:inline-flex">
                <Button href="#contact" onClick={go('contact')} variant="ink">
                  Let’s Grow Together
                </Button>
              </span>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative z-[60] grid size-12 place-items-center rounded-full bg-sun text-ink shadow-[0_6px_18px_-6px_rgb(14_17_38/0.4)] ring-2 ring-ink lg:hidden"
              >
                <span className="relative block h-3.5 w-5">
                  <span
                    className={cn(
                      'absolute left-0 top-0 h-[2.5px] w-full rounded bg-ink transition-transform duration-300',
                      open && 'translate-y-[5.5px] rotate-45',
                    )}
                  />
                  <span
                    className={cn(
                      'absolute bottom-0 left-0 h-[2.5px] w-full rounded bg-ink transition-transform duration-300',
                      open && '-translate-y-[5.5px] -rotate-45',
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 3rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="graph-paper fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-sun pb-8 pt-28 lg:hidden"
            style={{ backgroundColor: 'var(--color-sun)' }}
          >
            <nav aria-label="Mobile" className="container-x flex-1">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } }}
                className="space-y-1"
              >
                {navLinks.map((l, i) => (
                  <li key={l.id} className="overflow-hidden">
                    <motion.a
                      variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.7, ease: easeOutExpo } } }}
                      href={`#${l.id}`}
                      onClick={go(l.id)}
                      className="display flex items-baseline gap-3 py-1 text-[clamp(2.6rem,13vw,4.5rem)] text-ink"
                    >
                      <span className="font-sans text-sm font-bold tabular-nums text-ink/50">0{i + 1}</span>
                      <span className={cn(active === l.id && 'serif-i')}>{l.label}</span>
                    </motion.a>
                  </li>
                ))}
              </motion.ul>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
              className="container-x mt-10 flex flex-wrap gap-3"
            >
              <Button href={whatsappLink(defaultWhatsappText)} external variant="ink" icon={<WhatsAppIcon className="size-[50%]" />}>
                WhatsApp us
              </Button>
              <Button href={`tel:${site.phoneE164}`} variant="outline" icon={<Phone className="size-[45%]" />}>
                {site.phoneDisplay}
              </Button>
              {site.socials.instagram && (
                <Button href={site.socials.instagram} external variant="blue" icon={<InstagramIcon className="size-[48%]" />}>
                  @{site.instagramHandle}
                </Button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
