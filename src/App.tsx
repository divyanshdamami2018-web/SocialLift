import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { Marquee } from './components/Marquee/Marquee'
import { Services } from './components/Services/Services'
import { Process } from './components/Process/Process'
import { Portfolio } from './components/Portfolio/Portfolio'
import { Pricing } from './components/Pricing/Pricing'
import { About } from './components/About/About'
import { InstaDM } from './components/Instagram/InstaDM'
import { Contact } from './components/Contact/Contact'
import { Footer } from './components/Footer/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { ScrollTrigger } from './animations/gsap'

export default function App() {
  useSmoothScroll()

  // Images and fonts change section heights after first paint; re-measure pinned triggers.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Portfolio />
        <Pricing />
        <About />
        <InstaDM />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
