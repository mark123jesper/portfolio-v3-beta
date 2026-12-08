import type Lenis from 'lenis'

/**
 * The running smooth-scroll instance, if there is one. Components that need to
 * stop the page scrolling — the full-screen menu — ask for it here instead of
 * threading a ref through the tree. Null under reduced motion, where there is
 * no Lenis at all.
 */
let instance: Lenis | null = null

export const setLenis = (next: Lenis | null) => {
  instance = next
}

export const getLenis = () => instance
