import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { onceIdle, onFirstInteraction } from './idle'

// three.js + drei + the .glb models are the heaviest part of the page.
// They live in their own chunk and only start downloading when needed:
//   when="idle"        -> after the page has loaded and the browser is idle
//                         (or sooner, on the first user interaction)
//   when="interaction" -> on the first user interaction (move, scroll, key, tap)
//   when="visible"     -> once the box is about to scroll into view
//   when="tap"         -> only when the visitor presses the poster's button
// `fallback` can be a node or a function ({ start, loading }) => node.
const Chair3D = lazy(() => import('./Chair3D'))

export default function Lazy3D({ when = 'visible', fallback = null, ...props }) {
  const box = useRef(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    if (go || when === 'tap') return
    const start = () => setGo(true)
    const cleanups = []
    if (when === 'visible') {
      const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { rootMargin: '300px' })
      if (box.current) io.observe(box.current)
      cleanups.push(() => io.disconnect())
    } else if (when === 'interaction') {
      cleanups.push(onFirstInteraction(start, { includeMove: true }))
    } else {
      cleanups.push(onceIdle(start), onFirstInteraction(start))
    }
    return () => cleanups.forEach((fn) => fn())
  }, [when, go])

  const fb = typeof fallback === 'function' ? fallback({ start: () => setGo(true), loading: go }) : fallback

  return (
    <div ref={box} className="h-full w-full">
      {go ? (
        <Suspense fallback={fb}>
          <Chair3D key={props.model} {...props} />
        </Suspense>
      ) : fb}
    </div>
  )
}
