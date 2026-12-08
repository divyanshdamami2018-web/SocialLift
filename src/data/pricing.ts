/**
 * Pricing.
 *
 * `rateCard`, `plans` and `terms` are copied from Social_Lift_Service_Quotation_Final.pdf (verified).
 * `offer` comes from the client brief, NOT the quotation — the quotation has no ₹12,000 package
 * and no website service. Only what the brief states is shown; everything else is "confirmed on a call".
 */

export const quotationNote =
  'All prices in Indian Rupees (INR). Final quote depends on the agreed scope and production requirements.'

export type RateItem = {
  service: string
  includes: string
  unit: string
  price: string
}

export const rateCard: RateItem[] = [
  {
    service: 'Editing Only',
    includes: 'Edit client-provided footage, color correction, music, transitions, text overlays and final export.',
    unit: 'per reel',
    price: '₹1,400',
  },
  {
    service: 'Video Shoot + Editing',
    includes:
      'Local shoot, creative shots, basic color grading, music, transitions, text overlays and social-ready export.',
    unit: 'per reel',
    price: '₹1,800',
  },
  {
    service: 'Shoot with Model',
    includes: 'Model-led product/brand shoot as per agreed brief.',
    unit: 'per reel / shoot',
    price: '₹2,000–₹2,500',
  },
]

export type Plan = {
  id: 'standard' | 'premium'
  name: string
  price: string
  period: string
  reelsPerMonth: number
  features: string[]
}

export const plans: Plan[] = [
  {
    id: 'standard',
    name: 'Standard',
    price: '₹15,000',
    period: 'per month',
    reelsPerMonth: 8,
    features: [
      '8 reels / month',
      'Content planning',
      'Captions',
      'Scheduling',
      'Instagram + Facebook management',
      'Basic Meta Ads management',
      'Monthly report',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹18,000',
    period: 'per month',
    reelsPerMonth: 12,
    features: [
      '12 reels / month',
      'Enhanced strategy',
      'Creative planning',
      'Instagram + Facebook management',
      'Meta Ads management',
      'Analytics',
    ],
  },
]

export const terms: string[] = [
  'Payment: 50% advance; balance as per agreed milestone or before final handover.',
  'One round of minor revisions per reel is included unless agreed otherwise.',
  'Meta Ads spend is separate and paid directly by the client to Meta.',
  'Model/talent fees, props, studio/location rent, special equipment and out-of-area travel are extra unless written otherwise.',
  'Reach, followers, leads and sales are not guaranteed; results depend on offer, audience, budget and campaign performance.',
]

/**
 * ⚠️ CONFIRM: limited-period offer from the brief. Fill the `null` fields once decided —
 * they render automatically (and the "confirmed on a call" note shrinks accordingly).
 */
export const offer = {
  price: '₹12,000',
  label: 'Package',
  /** e.g. 'per month' or 'one-time' — not stated in the brief or the quotation */
  period: null as string | null,
  bonus: 'FREE interactive dynamic website',
  validity: 'Limited offer · valid for the next 3 months',
  /** e.g. '8 March 2027' — exact end date not provided */
  validUntil: null as string | null,
  /** Only the inclusions named in the brief. Do not add numbers until confirmed. */
  includes: ['Professional social media reels', 'Social media handling', 'Interactive dynamic website — free'],
  /** Shown verbatim under the offer so nothing is implied that isn't agreed. */
  toBeConfirmed: [
    'Number of reels per month',
    'Billing period (monthly or one-time)',
    'Website scope, domain & hosting',
    'Offer end date',
  ],
}
