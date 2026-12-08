import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * One registration, shared by every scroll-linked component. GSAP guards its
 * own window references, so importing this during the static build is safe —
 * only the registration is skipped there.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  // Mobile browsers resize the viewport as the URL bar hides and returns.
  // Recalculating on each of those would restart every trigger mid-scroll.
  ScrollTrigger.config({ ignoreMobileResize: true })
}

export { gsap, ScrollTrigger }
