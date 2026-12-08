type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => { finished: Promise<void> }
}

/**
 * True while a view transition is running. The incoming page checks it so its
 * own enter animation stands down: two fades on the same pixels read as a
 * stutter rather than a transition.
 */
let active = false

export const viewTransitionActive = () => active

export const supportsViewTransition = () =>
  typeof document !== 'undefined' &&
  typeof (document as ViewTransitionDocument).startViewTransition === 'function'

/**
 * Runs `update` inside a view transition where the browser supports it and
 * simply runs it otherwise, so every caller degrades to an instant change.
 *
 * The wait is raced against a timer: a transition that never reports completion
 * would otherwise leave the flag above stuck on, and every later page change
 * would lose its entrance without anything visibly failing.
 */
export const startViewTransition = async (update: () => void | Promise<void>) => {
  const doc = document as ViewTransitionDocument

  if (!doc.startViewTransition) {
    await update()
    return
  }

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, 2500)
  })

  active = true
  try {
    await Promise.race([doc.startViewTransition(update).finished, timeout])
  } catch {
    // A cancelled transition leaves the page where it is; nothing to repair.
  } finally {
    active = false
  }
}
