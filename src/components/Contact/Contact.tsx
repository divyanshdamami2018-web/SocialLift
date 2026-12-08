import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, Mail, MapPin, LoaderCircle, Check, AlertTriangle, Send } from 'lucide-react'
import { budgetOptions, serviceOptions } from '../../data/content'
import { site } from '../../data/site'
import { fadeUp, stagger, viewportOnce } from '../../animations/variants'
import { SectionLabel } from '../ui/SectionLabel'
import { RevealWords } from '../ui/RevealWords'
import { Button } from '../ui/Button'
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../ui/icons'
import { validateLead, leadToText, type LeadForm, type LeadErrors } from '../../utils/validation'
import { whatsappLink, defaultWhatsappText } from '../../utils/whatsapp'
import { PRESELECT_EVENT } from '../../utils/events'
import { cn } from '../../utils/cn'

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() || ''

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'whatsapp'; link: string }
  | { kind: 'error'; message: string; link: string }

const empty: LeadForm = { name: '', business: '', email: '', phone: '', services: [], budget: '', message: '' }

function Field({
  label,
  error,
  optional,
  children,
  id,
}: {
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
  id: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-bold">
        {label}
        {optional && <span className="text-xs font-semibold text-muted">optional</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs font-semibold text-[#c2185b]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (err?: string) =>
  cn(
    'w-full rounded-2xl bg-paper px-4 py-3.5 text-base font-medium text-ink outline-none ring-2 transition-[box-shadow,background-color] placeholder:text-ink/35 focus:bg-paper-3 focus:ring-blue',
    err ? 'ring-[#c2185b]' : 'ring-ink/15 hover:ring-ink/35',
  )

/** Placeholder chip only visible in `npm run dev` for details that still need filling in. */
function DevTbc({ what }: { what: string }) {
  if (!import.meta.env.DEV) return null
  return (
    <li className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/30 px-3 py-1.5 text-xs font-semibold text-muted">
      {what}: TBC — set in src/data/site.ts (hidden in production)
    </li>
  )
}

export function Contact() {
  const uid = useId()
  const [form, setForm] = useState<LeadForm>(empty)
  const [errors, setErrors] = useState<LeadErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onPreselect = (e: Event) => {
      const svc = (e as CustomEvent<string>).detail
      setForm((f) => (f.services.includes(svc) ? f : { ...f, services: [...f.services, svc] }))
      setErrors((er) => ({ ...er, services: undefined }))
    }
    window.addEventListener(PRESELECT_EVENT, onPreselect)
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect)
  }, [])

  const set = <K extends keyof LeadForm>(k: K, v: LeadForm[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const toggleService = (s: string) =>
    set('services', form.services.includes(s) ? form.services.filter((x) => x !== s) : [...form.services, s])

  const id = (k: string) => `${uid}-${k}`

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honeypot.current?.checked) return
    const errs = validateLead(form)
    setErrors(errs)
    const firstKey = (['name', 'email', 'phone', 'services', 'message'] as const).find((k) => errs[k])
    if (firstKey) {
      // focus the first invalid control once the error state has rendered
      requestAnimationFrame(() => {
        const el =
          firstKey === 'services'
            ? formRef.current?.querySelector<HTMLInputElement>('fieldset input[type="checkbox"]')
            : document.getElementById(id(firstKey))
        el?.focus()
      })
      return
    }
    const link = whatsappLink(leadToText(form))

    if (!WEB3FORMS_KEY) {
      // No email backend configured: hand the enquiry to WhatsApp. We never claim it was "received".
      window.open(link, '_blank', 'noopener,noreferrer')
      setStatus({ kind: 'whatsapp', link })
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New website enquiry — ${form.name.trim()}${form.business.trim() ? ` (${form.business.trim()})` : ''}`,
          from_name: 'SocialLift website',
          name: form.name.trim(),
          business: form.business.trim() || '—',
          email: form.email.trim(),
          phone: form.phone.trim(),
          services: form.services.join(', '),
          budget: form.budget || '—',
          message: form.message.trim() || '—',
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
      if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`)
      setStatus({ kind: 'sent' })
      setForm(empty)
    } catch (err) {
      setStatus({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Something went wrong.',
        link,
      })
    }
  }

  const sending = status.kind === 'sending'
  const ariaErr = (k: keyof LeadForm) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${id(k)}-err` } : {})

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-clip bg-paper-2 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[520px] rounded-full bg-sun/50 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        {/* left column */}
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger(0.07)} className="lg:col-span-5">
          <motion.div variants={fadeUp}>
            <SectionLabel n="07">Contact</SectionLabel>
          </motion.div>
          <h2 id="contact-title" className="display mt-6 text-[clamp(2.8rem,7vw,6rem)]">
            <RevealWords text="Let’s grow" />{' '}
            <span className="serif-i block text-blue">
              <RevealWords text="together." />
            </span>
          </h2>
          <motion.p variants={fadeUp} className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
            Tell us about your brand and what you need. We’ll get back with ideas and a clear quote — fastest on WhatsApp.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Button href={whatsappLink(defaultWhatsappText)} external variant="ink" size="lg" icon={<WhatsAppIcon className="size-[50%]" />}>
              Chat on WhatsApp
            </Button>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 space-y-4">
            <li>
              <a href={`tel:${site.phoneE164}`} className="group inline-flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-paper-3 ring-2 ring-ink transition-colors group-hover:bg-sun">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="eyebrow block text-[10px] text-muted">Call</span>
                  <span className="display text-2xl tracking-[-0.03em]">{site.phoneDisplay}</span>
                </span>
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-paper-3 ring-2 ring-ink transition-colors group-hover:bg-sun">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="eyebrow block text-[10px] text-muted">Email</span>
                    <span className="display text-2xl tracking-[-0.03em]">{site.email}</span>
                  </span>
                </a>
              </li>
            )}
            <li className="inline-flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-paper-3 ring-2 ring-ink">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="eyebrow block text-[10px] text-muted">Based in</span>
                <span className="display text-2xl tracking-[-0.03em]">{site.location}</span>
              </span>
            </li>
          </motion.ul>

          <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
            {site.socials.instagram && (
              <li>
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper hover:bg-pink">
                  <InstagramIcon className="size-4" /> @{site.instagramHandle}
                </a>
              </li>
            )}
            {site.socials.facebook && (
              <li>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper hover:bg-blue">
                  <FacebookIcon className="size-4" /> Facebook
                </a>
              </li>
            )}
            {!site.email && <DevTbc what="Email" />}
            {!site.socials.instagram && <DevTbc what="Instagram" />}
            {!site.socials.facebook && <DevTbc what="Facebook" />}
          </motion.ul>
        </motion.div>

        {/* form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <form
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-describedby={`${uid}-status`}
            className="relative rounded-[32px] bg-paper-3 p-6 shadow-[0_40px_80px_-40px_rgb(14_17_38/0.4)] ring-2 ring-ink sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" id={id('name')} error={errors.name}>
                <input id={id('name')} name="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls(errors.name)} placeholder="Aarav Sharma" {...ariaErr('name')} />
              </Field>
              <Field label="Business name" optional id={id('business')}>
                <input id={id('business')} name="business" autoComplete="organization" value={form.business} onChange={(e) => set('business', e.target.value)} className={inputCls()} placeholder="Lakeside Café" />
              </Field>
              <Field label="Email" id={id('email')} error={errors.email}>
                <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={inputCls(errors.email)} placeholder="you@brand.com" {...ariaErr('email')} />
              </Field>
              <Field label="Phone / WhatsApp" id={id('phone')} error={errors.phone}>
                <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls(errors.phone)} placeholder="98xxx xxxxx" {...ariaErr('phone')} />
              </Field>
            </div>

            <fieldset className="mt-6" {...(errors.services ? { 'aria-describedby': `${id('services')}-err` } : {})}>
              <legend className="mb-2.5 text-sm font-bold">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((s, i) => {
                  const on = form.services.includes(s)
                  return (
                    <label
                      key={s}
                      className={cn(
                        'relative cursor-pointer select-none rounded-full px-4 py-2 text-sm font-bold ring-2 transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue',
                        on ? 'bg-ink text-paper ring-ink' : 'bg-paper text-ink ring-ink/15 hover:ring-ink/50',
                        i === 0 && !on && 'bg-sun/60 ring-sun',
                      )}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => toggleService(s)}
                        {...(i === 0 && errors.services ? { 'aria-invalid': true } : {})}
                      />
                      {on && <Check className="-ml-1 mr-1 inline size-3.5" strokeWidth={3} />}
                      {s}
                    </label>
                  )
                })}
              </div>
              {errors.services && (
                <p id={`${id('services')}-err`} className="mt-2 text-xs font-semibold text-[#c2185b]">
                  {errors.services}
                </p>
              )}
            </fieldset>

            <fieldset className="mt-6">
              <legend className="mb-2.5 flex w-full items-baseline justify-between text-sm font-bold">
                Monthly budget <span className="text-xs font-semibold text-muted">optional</span>
              </legend>
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {budgetOptions.map((b) => {
                  const on = form.budget === b
                  return (
                    <label
                      key={b}
                      className={cn(
                        'cursor-pointer select-none rounded-full px-4 py-2 text-sm font-bold ring-2 transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue',
                        on ? 'bg-blue text-paper ring-blue' : 'bg-paper text-ink ring-ink/15 hover:ring-ink/50',
                      )}
                    >
                      <input type="radio" name="budget" className="sr-only" checked={on} onChange={() => set('budget', b)} />
                      {b}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <Field label="Message" optional id={id('message')} error={errors.message}>
                <textarea
                  id={id('message')}
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  className={cn(inputCls(errors.message), 'resize-y')}
                  placeholder="Tell us about your brand, your goals, or the reel idea you can’t stop thinking about."
                  {...ariaErr('message')}
                />
              </Field>
            </div>

            {/* honeypot */}
            <input ref={honeypot} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                type="submit"
                size="lg"
                variant={WEB3FORMS_KEY ? 'ink' : 'blue'}
                disabled={sending}
                magnetic={false}
                icon={
                  sending ? (
                    <LoaderCircle className="size-[45%] animate-spin" />
                  ) : WEB3FORMS_KEY ? (
                    <Send className="size-[42%]" />
                  ) : (
                    <WhatsAppIcon className="size-[50%]" />
                  )
                }
              >
                {sending ? 'Sending…' : WEB3FORMS_KEY ? 'Send enquiry' : 'Send via WhatsApp'}
              </Button>
              <p className="max-w-xs text-xs leading-relaxed text-muted">
                {WEB3FORMS_KEY
                  ? 'We only use your details to reply to this enquiry.'
                  : 'Opens WhatsApp with your details filled in — just hit send. We only use them to reply.'}
              </p>
            </div>

            <div id={`${uid}-status`} aria-live="polite" className="mt-6 empty:hidden">
              {status.kind === 'sent' && (
                <p className="flex items-start gap-3 rounded-2xl bg-mint p-4 text-sm font-semibold">
                  <Check className="mt-0.5 size-5 shrink-0" />
                  Thanks — your enquiry reached our inbox. We’ll reply by phone, WhatsApp or email soon.
                </p>
              )}
              {status.kind === 'whatsapp' && (
                <p className="flex items-start gap-3 rounded-2xl bg-sun/70 p-4 text-sm font-semibold">
                  <WhatsAppIcon className="mt-0.5 size-5 shrink-0" />
                  <span>
                    WhatsApp opened in a new tab with your details. Tap <strong>send</strong> there to reach us.{' '}
                    <a href={status.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      Didn’t open? Try again
                    </a>
                    .
                  </span>
                </p>
              )}
              {status.kind === 'error' && (
                <p className="flex items-start gap-3 rounded-2xl bg-pink/15 p-4 text-sm font-semibold">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#c2185b]" />
                  <span>
                    Your enquiry couldn’t be sent ({status.message}). Nothing was lost —{' '}
                    <a href={status.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      send it on WhatsApp instead
                    </a>{' '}
                    or call {site.phoneDisplay}.
                  </span>
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
