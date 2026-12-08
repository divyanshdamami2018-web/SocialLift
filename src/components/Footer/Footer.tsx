import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { navLinks } from '../../data/content'
import { site } from '../../data/site'
import { scrollToId } from '../../utils/scroll'
import { whatsappLink, defaultWhatsappText } from '../../utils/whatsapp'
import { LogoFull } from '../ui/Logo'
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../ui/icons'

export function Footer() {
  const socials = [
    site.socials.instagram && { href: site.socials.instagram, label: 'Instagram', Icon: InstagramIcon },
    site.socials.facebook && { href: site.socials.facebook, label: 'Facebook', Icon: FacebookIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof InstagramIcon }[]

  return (
    <footer className="relative overflow-clip bg-paper pt-20 sm:pt-28">
      <div className="container-x">
        {/* top: logo + big CTA */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <LogoFull className="h-auto w-[min(78vw,360px)]" />
          </div>
          <div className="lg:col-span-7 lg:text-right">
            <p className="eyebrow text-muted">Got a brand that deserves more than posts?</p>
            <a
              href={whatsappLink(defaultWhatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-4 lg:justify-end"
            >
              <span className="display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9] tracking-[-0.05em]">
                Say <span className="serif-i text-blue transition-colors duration-300 group-hover:text-orange">namaste</span>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sun ring-2 ring-ink transition-transform duration-500 group-hover:rotate-12 sm:size-20">
                <WhatsAppIcon className="size-7 sm:size-9" />
              </span>
            </a>
          </div>
        </div>

        {/* middle: links */}
        <div className="mt-16 grid gap-10 border-t-2 border-ink pt-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <p className="eyebrow mb-4 text-muted">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(l.id)
                    }}
                    className="font-bold underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4 text-muted">Contact</p>
            <ul className="space-y-2.5 font-bold">
              <li>
                <a href={`tel:${site.phoneE164}`} className="underline-offset-4 hover:underline">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp
                </a>
              </li>
              {site.socials.instagram && (
                <li>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    @{site.instagramHandle}
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </li>
              )}
              <li className="font-semibold text-ink-2">{site.location}</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-muted">What we do</p>
            <ul className="space-y-2.5 font-semibold text-ink-2">
              {site.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
              <li>Meta Ads · Websites</li>
            </ul>
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full bg-ink text-paper hover:bg-blue">
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-ink/15 py-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {site.year} {site.name}. All rights reserved. · {site.tagline}
          </p>
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="group inline-flex items-center gap-2 font-bold text-ink"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </div>
      </div>

      {/* giant outlined sign-off */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <motion.p
          initial={{ y: '40%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="display -mb-[0.18em] whitespace-nowrap text-center text-[21vw] uppercase leading-[0.8] tracking-[-0.06em] text-ink"
        >
          Let’s <span className="serif-i tracking-[-0.04em] text-blue">lift</span><span className="text-sun">.</span>
        </motion.p>
      </div>
    </footer>
  )
}
