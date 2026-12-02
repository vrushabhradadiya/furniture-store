import { useRef } from 'react'

// Card with a lime spotlight that follows the cursor (21st.dev "spotlight card" pattern).
// Position is written to CSS variables, so moving the mouse never re-renders React.
export default function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const glow = useRef(null)
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        const g = glow.current
        g.style.setProperty('--x', `${e.clientX - r.left}px`)
        g.style.setProperty('--y', `${e.clientY - r.top}px`)
        g.style.opacity = 1
      }}
      onPointerLeave={() => { glow.current.style.opacity = 0 }}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] ${className}`}
    >
      <div
        ref={glow}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{ background: 'radial-gradient(420px circle at var(--x, 0px) var(--y, 0px), rgba(167,244,50,0.14), transparent 60%)' }}
      />
      {children}
    </div>
  )
}
