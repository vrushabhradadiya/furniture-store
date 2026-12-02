import { useEffect, useRef, useState } from 'react'
import { animate, m, useInView } from 'framer-motion'
import { Sofa, Star } from 'lucide-react'
import { fadeUp } from '../motion'

// Builds a responsive srcset for Unsplash URLs (keeps the crop ratio if `h` is present).
function unsplashSrcSet(src, widths) {
  if (!src.includes('images.unsplash.com')) return undefined
  const w0 = Number(src.match(/[?&]w=(\d+)/)?.[1])
  const h0 = Number(src.match(/[?&]h=(\d+)/)?.[1])
  if (!w0) return undefined
  return widths
    .map((w) => {
      let u = src.replace(/([?&])w=\d+/, `$1w=${w}`)
      if (h0) u = u.replace(/([?&])h=\d+/, `$1h=${Math.round((w * h0) / w0)}`)
      return `${u} ${w}w`
    })
    .join(', ')
}

// Image with a branded fallback if the remote photo fails to load.
// Lazy-loaded, decoded off the main thread, and served at the size actually needed.
export function SmartImg({ src, alt, Icon = Sofa, className = '', widths = [320, 480, 640, 800], sizes = '(min-width:1280px) 20vw, (min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw' }) {
  const [err, setErr] = useState(false)
  if (err) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-teal/40 to-forest ${className}`}>
        <Icon className="h-16 w-16 text-lime/70" />
      </div>
    )
  }
  const srcSet = unsplashSrcSet(src, widths)
  return (
    <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} loading="lazy" decoding="async"
      onError={() => setErr(true)} className={`object-cover ${className}`} />
  )
}

export function SectionHeading({ eyebrow, title, highlight, sub, center = false }) {
  return (
    <m.div {...fadeUp} className={`mb-10 md:mb-14 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-lime">{eyebrow}</p>}
      <h2 className="text-[1.7rem] font-bold leading-tight min-[360px]:text-3xl sm:text-4xl md:text-5xl">
        {title} <span className="text-lime">{highlight}</span>
      </h2>
      {sub && <p className="mt-4 text-cream/60">{sub}</p>}
    </m.div>
  )
}

export function Stars({ value = 5, size = 'h-4 w-4' }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size} ${i < Math.round(value) ? 'fill-lime text-lime' : 'text-cream/20'}`} />
      ))}
    </div>
  )
}

// Infinite horizontal marquee; pauses on hover.
export function Marquee({ children, reverse = false, speed = 40 }) {
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      {[0, 1].map((k) => (
        <div key={k} aria-hidden={k === 1}
          className="flex shrink-0 items-center gap-6 py-3 pr-6 group-hover:[animation-play-state:paused]"
          style={{ animation: `marquee ${speed}s linear infinite`, animationDirection: reverse ? 'reverse' : 'normal' }}>
          {children}
        </div>
      ))}
    </div>
  )
}

// Number that counts up when scrolled into view (updates the DOM directly: no re-renders).
export function CountUp({ to, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix },
    })
    return () => c.stop()
  }, [inView, to, decimals, suffix])
  return <span ref={ref}>{(0).toFixed(decimals)}{suffix}</span>
}

// Countdown to a target timestamp.
export function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  }
}
