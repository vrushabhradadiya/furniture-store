// Evaluated once on load. Lives in its own module so the lazy-loaded 3D chunk
// doesn't have to be downloaded just to read it.
export const isTouch =
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches

// Phones and data-saver users get a "View in 3D" button instead of an automatic
// ~1 MB download + GPU work on first load.
export const tapTo3D =
  isTouch || (typeof navigator !== 'undefined' && !!navigator.connection?.saveData)
