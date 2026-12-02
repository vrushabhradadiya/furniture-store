import { useRef, useState } from 'react'

// Card with a lime spotlight that follows the cursor (21st.dev "spotlight card" pattern).
export default function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, o: 0 })
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, o: 1 })
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, o: 0 }))}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: pos.o, background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(167,244,50,0.14), transparent 60%)` }}
      />
      {children}
    </div>
  )
}
