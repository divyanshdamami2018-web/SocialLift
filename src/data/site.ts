/**
 * Business facts. Source: Social_Lift_Service_Quotation_Final.pdf unless noted.
 *
 * ⚠️  FILL IN: values marked `null` are not in the quotation. They are hidden on the live
 *     site until set (in `npm run dev` they show as "TBC" chips so you can see where they go).
 */
export const site = {
  name: 'SocialLift',
  tagline: 'Elevate Brands. Amplify Impact.', // from the logo + quotation header
  location: 'Udaipur, Rajasthan', // quotation
  disciplines: ['Video Production', 'Reel Editing', 'Social Media Management'], // quotation header

  phoneDisplay: '+91 96729 20113', // quotation: "Contact: 9672920113"
  phoneE164: '+919672920113',
  whatsappNumber: '919672920113', // assumed same number as the quotation contact — confirm it is on WhatsApp

  /** ⚠️ FILL IN — e.g. 'hello@yourdomain.com' */
  email: null as string | null,

  /** Instagram handle (without @) — provided by the client */
  instagramHandle: 'social_lift.8',

  /** Full profile URLs. ⚠️ FILL IN facebook. */
  socials: {
    instagram: 'https://www.instagram.com/social_lift.8/' as string | null,
    facebook: null as string | null,
  },

  /** Year shown in the footer copyright line. */
  year: new Date().getFullYear(),
} as const

export type SocialKey = keyof typeof site.socials
