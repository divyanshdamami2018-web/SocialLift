import { site } from '../data/site'

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const defaultWhatsappText = 'Hi SocialLift! I found you on your website and would like to talk about growing my brand.'
export const offerWhatsappText =
  'Hi SocialLift! I want to claim the ₹12,000 package + free interactive website offer. Can you share the details?'
