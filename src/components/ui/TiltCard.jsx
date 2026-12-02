import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// 21st.dev-style 3D tilt card: rotates toward the cursor with a moving glare.
export default function TiltCard({ children, className = '', intensity = 14 }) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), { stiffness: 200, damping: 18 })
  const glare = useTransform([x, y], ([gx, gy]) =>
    `radial-gradient(circle at ${gx * 100}% ${gy * 100}%, rgba(167,244,50,0.25), transparent 55%)`)

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width)
    y.set((e.clientY - r.top) / r.height)
  }
  function onLeave() { x.set(0.5); y.set(0.5) }

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        onPointerMove={(e) => e.pointerType === 'mouse' && onMove(e)}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`relative h-full rounded-3xl ${className}`}
      >
        {children}
        <motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-3xl" />
      </motion.div>
    </div>
  )
}
