# Motion test matrix

The scroll and motion work leans on features with uneven support. This is the
short list to run before shipping a change to any of them, and what each browser
is expected to do.

Run it on the deployed URL, not `next dev`: the service worker, the headers and
the production bundles all differ.

## What varies by browser

| Capability | Chromium | Safari | Firefox | Falls back to |
| --- | --- | --- | --- | --- |
| `animation-timeline: scroll()` on the hero | yes | no | behind a flag | the GSAP ScrollTrigger timeline |
| `animation-timeline: view()` on case-study images | yes | no | no | a still picture |
| View Transitions (theme, route, card → study) | yes | 18+ | 144+ (partial) | an instant change, or the CSS page fade |
| `history.scrollRestoration` | yes | yes | yes | — |

## Checks

Do each on iOS Safari and Firefox, with the desktop or device setting for
reduced motion turned on for the second pass.

1. **Hero.** Scroll past the hero. The eclipse ring, its orbital arcs and the
   blue streaks drift at different rates, and the whole layer sinks, opens and
   fades. The two starfield layers keep drifting behind the page. In browsers
   without scroll-driven CSS the hero scrub must be GSAP, and it must not run
   twice.
2. **Header.** Nothing jumps when the header shows its background.
3. **Anchors.** From mid-page, activate "About" in the nav with the keyboard.
   The page eases there, the section top sits below the fixed header, focus
   lands inside the section, and the URL gains `#about` without a history entry
   per section.
4. **Back and reload.** From `/work`, open a case study, go back, and reload.
   The position is restored in both cases; a forward navigation starts at the
   top.
5. **Route change.** Navigating between pages fades the incoming page in — once,
   not twice, and not at all on a hard load.
6. **Cards.** On `/work`, clicking a card morphs its image into the case-study
   cover where View Transitions are supported; where they are not, the link just
   navigates.
7. **Filtering.** Change the stack filter on `/work`. The list changes legibly
   and does not leave ghost cards behind.
8. **Featured switcher.** On the home page, press 01, 02 and 03 under the
   featured build. The large project changes, the pressed state follows, and
   keyboard focus stays on the button. With reduced motion the content swaps
   without rising, and the numbered circles stay usable at 48 px.
9. **Theme.** Flip the toggle. The palette changes in one step or with a
   crossfade, never a white flash mid-animation. Check both themes: the ring,
   the glass panels and the gold primary button must all keep readable contrast.
10. **Reduced motion, at load.** With the setting on: no smooth scroll, no
    scrubbed backdrop, no orbital drift, no drifting starfield, no drifting
    portrait, no marquee loop, no rising switcher content. Scrolling still
    works and every section is reachable.
11. **Reduced motion, mid-session.** Turn the setting on while the page is open.
    Lenis, the starfield, the orbital drift and the scrubbed layers must stop
    without a reload; turning it back on must rebuild them.
12. **Data Saver.** With Data Saver on, the marquee, portrait, starfield, ring
    drift and hero scrub are still, and the page is otherwise complete.

## Known gaps

- The case-study image settle and the shared-element transition are
  Chromium/Safari-only today. That is deliberate: both are decoration, and both
  have a working fallback.
- Frame pacing has not been measured on real mid-range hardware. The sampled
  `motion-slow` event in Vercel Web Analytics is how that evidence is meant to
  arrive; check it before tuning durations again.
