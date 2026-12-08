export type LeadForm = {
  name: string
  business: string
  email: string
  phone: string
  services: string[]
  budget: string
  message: string
}

export type LeadErrors = Partial<Record<keyof LeadForm, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Accepts Indian mobile numbers with optional +91 / 0 prefix and spaces or dashes. */
export function normalisePhone(raw: string) {
  const digits = raw.replace(/[^\d]/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

export function validateLead(f: LeadForm): LeadErrors {
  const e: LeadErrors = {}
  if (f.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Enter a valid email, like you@brand.com.'
  const p = normalisePhone(f.phone)
  if (!/^[6-9]\d{9}$/.test(p)) e.phone = 'Enter a 10-digit Indian mobile number.'
  if (f.services.length === 0) e.services = 'Pick at least one service.'
  if (f.message.length > 1200) e.message = 'Please keep it under 1,200 characters.'
  return e
}

export function leadToText(f: LeadForm) {
  return [
    'Hi SocialLift! New enquiry from your website:',
    `• Name: ${f.name.trim()}`,
    f.business.trim() && `• Business: ${f.business.trim()}`,
    `• Email: ${f.email.trim()}`,
    `• Phone: ${f.phone.trim()}`,
    `• Services: ${f.services.join(', ')}`,
    f.budget && `• Budget: ${f.budget}`,
    f.message.trim() && `• Message: ${f.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
}
