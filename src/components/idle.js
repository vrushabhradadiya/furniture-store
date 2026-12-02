// Runs `cb` once the page has loaded and the browser is idle.
// Returns a cleanup function.
export function onceIdle(cb, timeout = 2500) {
  let cancelled = false
  let handle
  const run = () => {
    if (cancelled) return
    handle = 'requestIdleCallback' in window
      ? window.requestIdleCallback(cb, { timeout })
      : setTimeout(cb, 1200)
  }
  if (document.readyState === 'complete') run()
  else window.addEventListener('load', run, { once: true })
  return () => {
    cancelled = true
    window.removeEventListener('load', run)
    if (handle != null) ('cancelIdleCallback' in window ? window.cancelIdleCallback(handle) : clearTimeout(handle))
  }
}

// Fires `cb` on the first sign the visitor is engaging with the page.
export function onFirstInteraction(cb, { includeMove = false } = {}) {
  const events = includeMove
    ? ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll']
    : ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll']
  const fire = () => { cleanup(); cb() }
  const cleanup = () => events.forEach((ev) => window.removeEventListener(ev, fire))
  events.forEach((ev) => window.addEventListener(ev, fire, { once: true, passive: true }))
  return cleanup
}
