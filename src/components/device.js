// Evaluated once on load. Lives in its own module so the lazy-loaded 3D chunk
// doesn't have to be downloaded just to read it.
export const isTouch =
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches
