import memeSarkar from '../assets/img/meme-sarkar.webp'
import memeBhago from '../assets/img/meme-bhago.webp'
import memeAyega from '../assets/img/meme-success-ayega.webp'
import memeBhagwan from '../assets/img/meme-bhagwan.webp'
import memePlan from '../assets/img/meme-mast-plan.webp'
import memeBaba from '../assets/img/meme-future-baba.webp'
import memeDollar from '../assets/img/meme-dollar-cutout.webp'

/* ------------------------------------------------------------------ */
/* Memes — the client's own campaign assets. Alt text describes them. */
/* ------------------------------------------------------------------ */
export const memes = {
  sarkar: {
    src: memeSarkar,
    w: 900,
    h: 1125,
    alt: 'SocialLift meme: one man asks "Best digital marketing services kaha milegi?" and the other answers "Sarkar, SocialLift".',
  },
  bhago: {
    src: memeBhago,
    w: 736,
    h: 835,
    alt: 'Meme of three friends on a scooter with the caption "Success k piche mat bhago".',
  },
  ayega: {
    src: memeAyega,
    w: 736,
    h: 720,
    alt: 'Meme of a smiling man holding up a phone with the caption "Success khud chal k tumhare pass ayega."',
  },
  bhagwan: {
    src: memeBhagwan,
    w: 736,
    h: 981,
    alt: 'Meme of a man in sunglasses and a grey suit with the caption "Bhagwan ka diya sab kuch hai, par sirf…".',
  },
  plan: {
    src: memePlan,
    w: 735,
    h: 920,
    alt: 'Meme of a man in a polka-dot shirt and sunglasses with the caption "Mere paas ek mast plan hai!".',
  },
  baba: {
    src: memeBaba,
    w: 736,
    h: 920,
    alt: 'Meme of a thoughtful man in glasses with the caption "Marketing nahi toh… business ka kya future hai re baba?".',
  },
  dollar: {
    src: memeDollar,
    w: 620,
    h: 638,
    alt: 'Cut-out meme of a man in a pinstripe suit holding up a dollar bill.',
  },
} as const

export type Meme = (typeof memes)[keyof typeof memes]

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'packages', label: 'Packages' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

export const marqueeWords = ['Strategy', 'Creativity', 'Content', 'Digital Growth', 'Brand Identity', 'Social Media']
export const marqueeWords2 = ['Reels', 'Shoots', 'Editing', 'Captions', 'Scheduling', 'Meta Ads', 'Websites']

/* ------------------------------------------------------------------ */
/* Services — verified against the quotation (websites = current offer) */
/* ------------------------------------------------------------------ */
export type ServiceDemo = 'shoot' | 'edit' | 'calendar' | 'ads' | 'web'

export type Service = {
  id: string
  index: string
  title: string
  kicker: string
  blurb: string
  points: string[]
  price: { label: string; value: string }[]
  demo: ServiceDemo
  accent: string
  note?: string
}

export const services: Service[] = [
  {
    id: 'reel-production',
    index: '01',
    title: 'Reel Production',
    kicker: 'Shoot + edit, done locally',
    blurb:
      'We come to you, shoot creative footage of your product or space, and cut it into a social-ready reel with music, transitions and text overlays.',
    points: ['Local shoot & creative shots', 'Basic color grading', 'Music, transitions, text overlays', 'Social-ready export'],
    price: [
      { label: 'Shoot + Editing', value: '₹1,800 / reel' },
      { label: 'Shoot with Model', value: '₹2,000–₹2,500 / reel or shoot' },
    ],
    demo: 'shoot',
    accent: 'var(--color-orange)',
    note: 'Model/talent fees, props, location rent and out-of-area travel are extra unless written otherwise.',
  },
  {
    id: 'reel-editing',
    index: '02',
    title: 'Reel Editing',
    kicker: 'Your footage, our cut',
    blurb:
      'Already shooting on your phone? Send the clips. We turn raw footage into a tight, scroll-stopping edit that looks like you meant it.',
    points: ['Edit client-provided footage', 'Color correction', 'Music & transitions', 'Text overlays & final export'],
    price: [{ label: 'Editing Only', value: '₹1,400 / reel' }],
    demo: 'edit',
    accent: 'var(--color-blue)',
  },
  {
    id: 'social-media-management',
    index: '03',
    title: 'Social Media Management',
    kicker: 'Instagram + Facebook, handled',
    blurb:
      'A monthly rhythm of reels, captions and scheduled posts — planned in advance, published on time and reported back to you every month.',
    points: ['Content & creative planning', 'Captions & scheduling', 'Instagram + Facebook management', 'Monthly report / analytics'],
    price: [
      { label: 'Standard · 8 reels', value: '₹15,000 / month' },
      { label: 'Premium · 12 reels', value: '₹18,000 / month' },
    ],
    demo: 'calendar',
    accent: 'var(--color-pink)',
  },
  {
    id: 'meta-ads',
    index: '04',
    title: 'Meta Ads Management',
    kicker: 'Inside the monthly plans',
    blurb:
      'We set up and manage your Instagram and Facebook ad campaigns so good content reaches the right people — basic management in Standard, full management in Premium.',
    points: ['Campaign setup & management', 'Audience targeting', 'Included in monthly plans', 'Ad spend paid directly to Meta'],
    price: [{ label: 'Included with', value: 'Standard & Premium plans' }],
    demo: 'ads',
    accent: 'var(--color-sky)',
    note: 'Meta Ads spend is separate and paid directly by the client to Meta.',
  },
  {
    id: 'websites',
    index: '05',
    title: 'Interactive Websites',
    kicker: 'Part of our current offer',
    blurb:
      'A dynamic, animated website that gives your social content a home base — included free with our ₹12,000 package for a limited period.',
    points: ['Interactive & dynamic design', 'Mobile-first build', 'Built around your brand', 'Scope confirmed on a call'],
    price: [{ label: 'With the ₹12,000 package', value: 'Free · limited offer' }],
    demo: 'web',
    accent: 'var(--color-sun)',
  },
]

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */
export const processSteps = [
  {
    n: '01',
    title: 'Discover',
    body: 'Understand the business, the audience and what you actually want from social.',
    tags: ['Business', 'Audience', 'Objectives'],
    color: 'var(--color-sun)',
  },
  {
    n: '02',
    title: 'Strategize',
    body: 'Develop the right creative and marketing direction — content pillars, formats and a monthly plan.',
    tags: ['Content plan', 'Formats', 'Meta Ads'],
    color: 'var(--color-blue)',
  },
  {
    n: '03',
    title: 'Create',
    body: 'Shoot, edit and write — reels, captions and campaigns that look and sound like you.',
    tags: ['Shoot', 'Edit', 'Captions'],
    color: 'var(--color-orange)',
  },
  {
    n: '04',
    title: 'Launch',
    body: 'Schedule, publish and manage Instagram and Facebook so nothing goes out late.',
    tags: ['Scheduling', 'Publishing', 'Community'],
    color: 'var(--color-pink)',
  },
  {
    n: '05',
    title: 'Grow',
    body: 'Review performance every month, keep what works, and continuously improve the rest.',
    tags: ['Monthly report', 'Analytics', 'Iterate'],
    color: 'var(--color-mint)',
  },
] as const

/* ------------------------------------------------------------------ */
/* Work — concept demonstrations (no client case studies supplied)     */
/* ------------------------------------------------------------------ */
export type WorkKind = 'post' | 'reel' | 'carousel' | 'web'

export type WorkItem = {
  id: string
  kind: WorkKind
  title: string
  format: string
  label: string
  description: string
}

export const workItems: WorkItem[] = [
  {
    id: 'hinglish-meme-post',
    kind: 'post',
    title: 'The “Re Baba” post',
    format: 'Topical meme post',
    label: 'Format demo',
    description:
      'A familiar dialogue, a brand-new punchline. Meme-led posts borrow a feeling people already know and point it at your message.',
  },
  {
    id: 'pov-reel',
    kind: 'reel',
    title: 'POV: you posted once in March',
    format: 'Text-led reel',
    label: 'Concept',
    description:
      'A relatable setup, a twist, a punchline, a call to action — four beats, no budget shoot needed. Tap the phone to skip scenes.',
  },
  {
    id: 'carousel',
    kind: 'carousel',
    title: 'Posts vs. presence',
    format: 'Swipeable carousel',
    label: 'Concept',
    description:
      'A five-slide carousel that teaches something small and ends with a clear next step. Tap through it — that’s the whole point.',
  },
  {
    id: 'website',
    kind: 'web',
    title: 'Home base website',
    format: 'Interactive website',
    label: 'Concept',
    description:
      'A fast, animated one-pager that turns social traffic into WhatsApp enquiries. This very site is the live example.',
  },
]

export const reelScenes = [
  { top: 'POV:', big: 'You posted once', sub: 'in March.', bg: 'var(--color-ink)', fg: 'var(--color-paper)' },
  { top: 'Meanwhile', big: 'your competitor', sub: 'posted 12 reels.', bg: 'var(--color-orange)', fg: 'var(--color-ink)' },
  { top: '', big: 'Ab kya karein?', sub: '', bg: 'var(--color-sun)', fg: 'var(--color-ink)' },
  { top: 'Simple.', big: 'Call SocialLift.', sub: 'Elevate brands. Amplify impact.', bg: 'var(--color-blue)', fg: 'var(--color-paper)' },
]

export const carouselSlides = [
  { k: '01', title: 'Posting ≠ presence.', body: 'Ten random posts won’t build a brand. A plan will.', bg: 'var(--color-sun)', fg: 'var(--color-ink)' },
  { k: '02', title: 'Hook in 1 second.', body: 'If the first frame doesn’t stop the thumb, nothing else gets seen.', bg: 'var(--color-ink)', fg: 'var(--color-paper)' },
  { k: '03', title: 'Talk like your city.', body: 'Hinglish, local references, real faces. Relatable beats polished.', bg: 'var(--color-orange)', fg: 'var(--color-ink)' },
  { k: '04', title: 'Show up weekly.', body: 'Consistency is a schedule, not a mood.', bg: 'var(--color-blue)', fg: 'var(--color-paper)' },
  { k: '05', title: 'Give them a door.', body: 'Every profile needs a link that turns interest into a conversation.', bg: 'var(--color-paper-3)', fg: 'var(--color-ink)' },
]

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export const principles = [
  {
    title: 'Creative that feels local',
    body: 'Hinglish hooks, meme timing, real places and faces. Content people in your city actually stop for.',
  },
  {
    title: 'Strategy before posting',
    body: 'Every month starts with a plan — pillars, formats, captions and schedule — not a scramble.',
  },
  {
    title: 'Tech that moves',
    body: 'Websites and ad campaigns that give good content somewhere to land and someone to reach.',
  },
]

/* ------------------------------------------------------------------ */
/* Instagram DM section — an illustrative chat, not a real customer    */
/* ------------------------------------------------------------------ */
export type DMMessage = { from: 'them' | 'us'; text: string; handle?: boolean; reaction?: string }

export const dmScript: DMMessage[] = [
  { from: 'them', text: 'bhai, meri brand ko viral bana doge? 🙏' },
  { from: 'us', text: 'viral ka promise koi honest banda nahi karta 😌' },
  { from: 'us', text: 'par impossible to ignore? woh hum karte hain.' },
  { from: 'them', text: 'okkk where do I find you??' },
  { from: 'us', text: 'follow @social_lift.8 — DMs are open ✌️', handle: true },
  { from: 'them', text: 'followed. sending the brief rn 🏃‍♂️', reaction: '❤️' },
]

export const budgetOptions = ['Under ₹15,000', '₹15,000 – ₹18,000', '₹18,000+', 'Per-reel work', 'Not sure yet'] as const

export const serviceOptions = [
  '₹12,000 offer + free website',
  'Reel production (shoot + edit)',
  'Reel editing',
  'Social media management',
  'Meta Ads management',
  'Website',
] as const
