# SocialLift — website

React + TypeScript + Vite + Tailwind CSS v4, animated with Framer Motion, GSAP ScrollTrigger and Lenis.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run assets    # re-generate images from design-source/ (needs Python + Pillow + numpy)
```

## Before going live — fill these in

| What | Where | Why |
|---|---|---|
| Email address | `src/data/site.ts` → `email` | Not in the quotation. Hidden on the live site until set. |
| Facebook URL | `src/data/site.ts` → `socials.facebook` | Not provided yet. Hidden until set. (Instagram `@social_lift.8` is set.) |
| WhatsApp number | `src/data/site.ts` → `whatsappNumber` | Assumed to be the quotation's contact number (9672920113) — confirm it's on WhatsApp. |
| ₹12,000 offer details | `src/data/pricing.ts` → `offer` | **The quotation has no ₹12,000 package and no website service.** The site shows only what the brief states and says reels count, billing period, website scope/domain/hosting and end date are confirmed on a call. Set `period`, `validUntil` and trim `toBeConfirmed` once decided. |
| Lead email delivery | `.env` → `VITE_WEB3FORMS_KEY` | Free key from web3forms.com. Without it the form validates and hands the enquiry to WhatsApp (never fakes a "sent"). With it, enquiries are emailed and WhatsApp is the fallback on error. |
| Domain for social cards | `index.html` → `og:image`, `twitter:image` | Make these absolute URLs once the domain is known. |

In `npm run dev`, missing contact details show as dashed "TBC" chips in the Contact section.

## Content sources

- **Prices, inclusions and terms** — `src/data/pricing.ts`, copied from `design-source/Social_Lift_Service_Quotation_Final.pdf` (Editing ₹1,400/reel · Shoot + Edit ₹1,800/reel · Shoot with Model ₹2,000–₹2,500 · Standard ₹15,000/mo, 8 reels · Premium ₹18,000/mo, 12 reels · all five T&Cs).
- **Services, process, work, copy** — `src/data/content.ts`.
- **Our Work** — there are no client case studies, so every piece is labelled *Concept* / *Format demo*.

## Asset inventory (`design-source/` → `src/assets/img/`)

| Source | Used as | Where |
|---|---|---|
| `9.webp` logo | Transparent mark, wordmark and full logo (background → alpha; mockup dots/blobs removed) | Nav, About, Footer, favicon, OG image |
| `2.webp` "Sarkar, SocialLift" | Main hero card | Hero |
| `5.jpg` dollar bill | White backdrop removed → floating cut-out sticker | Hero |
| `3.jpg` "Success k piche mat bhago" | Process intro | Process |
| `7.jpg` "Ek mast plan hai" | Step 02 Strategize | Process |
| `4.jpg` "Success khud chal k ayega" | Step 05 Grow (with a "not a guarantee" note, per the T&Cs) | Process |
| `8.jpg` "Business ka kya future hai re baba?" | Meme-post format demo | Our Work |
| `6.jpg` "Bhagwan ka diya… par sirf…" | Set-up for "…just posts." | Packages |
| `1.webp` style reference | Design direction only — **not shipped** | — |

Note: `7.jpg` carries a small "THE MECHANIC" label from its original creator.

## Structure

```
src/
  components/  Navbar Hero Marquee Services Process Portfolio Pricing About Contact Footer ui/
  data/        site.ts pricing.ts content.ts      ← all copy & facts live here
  hooks/       useSmoothScroll useActiveSection useMagnetic useMediaQuery
  animations/  gsap.ts variants.ts
  utils/       scroll whatsapp validation events cn
  styles/      index.css                          ← design tokens (@theme)
```

## Design system (summary)

- **Colour** — paper `#FBF6EA`, ink `#0E1126`; accents from the logo + reference: sun `#FFD60A` (highlight/offer), blue `#2350F5` (action), orange `#FF6A1F`, pink `#F23D8E`.
- **Type** — Bricolage Grotesque (display, optical size 96), Plus Jakarta Sans (body), Instrument Serif italic (editorial accents).
- **Graphic language** — rotated pill stickers, marker highlights, graph-paper grid (borrowed from the meme templates), cut-out stickers with soft shadows.
- **Motion** — masked word reveals, spring-in collage, pointer + scroll parallax, pinned horizontal process (desktop), scroll-lit manifesto, magnetic CTAs. Everything respects `prefers-reduced-motion`; Lenis is disabled on touch devices.
