import type Lenis from 'lenis'

let lenisRef: Lenis | null = null

export const setLenis = (l: Lenis | null) => {
  lenisRef = l
}

const NAV_OFFSET = -84

/** Smooth-scroll to a section id. Uses Lenis when active, native otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisRef) {
    lenisRef.scrollTo(el, { offset: id === 'home' ? 0 : NAV_OFFSET, duration: 1.3 })
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }
  // Keep the URL shareable without triggering a jump.
  history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`)
}

export const stopScroll = () => lenisRef?.stop()
export const startScroll = () => lenisRef?.start()
