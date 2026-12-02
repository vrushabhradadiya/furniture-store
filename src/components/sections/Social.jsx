import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, ChevronLeft, ChevronRight, Leaf, Minus, Plus, Quote, Send } from 'lucide-react'
import { SectionHeading, Stars } from '../ui/Primitives'
import { faqs, navLinks, reviews } from '../../data'
import { fadeUp } from '../motion'

function ReviewCard({ r, active }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-3xl border p-6 transition-colors duration-500 sm:p-8 ${active
      ? 'border-lime/60 bg-gradient-to-br from-[#1d4a3a] to-[#12291e] shadow-[0_30px_80px_-20px_rgba(167,244,50,0.45)]'
      : 'border-teal/40 bg-[#13281d] shadow-2xl shadow-black/60'}`}>
      <div className="flex items-center justify-between">
        <Stars value={5} />
        <Quote className={`h-8 w-8 transition ${active ? 'text-lime' : 'text-lime/30'}`} />
      </div>
      <p className="mt-5 text-base leading-relaxed text-cream/85 sm:text-lg">“{r.text}”</p>
      <div className="mt-6 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-sm font-bold text-forest">
          {r.name.split(' ').map((n) => n[0]).join('')}
        </span>
        <div>
          <p className="flex items-center gap-1 font-semibold">{r.name} <BadgeCheck className="h-4 w-4 text-lime" /></p>
          <p className="text-xs text-cream/50">Verified buyer · {r.city}</p>
        </div>
      </div>
    </div>
  )
}

// 3D coverflow slider: center card faces forward, neighbours rotate away in depth.
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = reviews.length
  const reduceMotion = useReducedMotion()
  const go = (d) => setIndex((i) => (i + d + n) % n)

  useEffect(() => {
    if (paused || reduceMotion) return
    const t = setInterval(() => setIndex((i) => (i + 1) % n), 4500)
    return () => clearInterval(t)
  }, [paused, reduceMotion, n])

  return (
    <section className="overflow-hidden py-16 sm:py-24" onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading center eyebrow="Reviews" title="Loved by" highlight="12,000+ homes"
          sub="Real words from real customers. Swipe, drag or use the arrows." />

        <div
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}
          className="relative mx-auto h-[360px] outline-none sm:h-[340px]"
          style={{ perspective: 1400 }}
        >
          {reviews.map((r, i) => {
            // shortest signed distance from the active slide (wraps around)
            let off = i - index
            if (off > n / 2) off -= n
            if (off < -n / 2) off += n
            const abs = Math.abs(off)
            const visible = abs <= 2
            return (
              <motion.div
                key={r.name}
                className="absolute inset-x-0 top-0 mx-auto w-[86%] max-w-[440px] cursor-grab active:cursor-grabbing"
                style={{ zIndex: 10 - abs, transformStyle: 'preserve-3d', pointerEvents: visible ? 'auto' : 'none' }}
                animate={{
                  x: `${off * 78}%`,
                  rotateY: off * -18,
                  scale: abs === 0 ? 1 : abs === 1 ? 0.86 : 0.74,
                  opacity: abs === 0 ? 1 : abs === 1 ? 0.55 : abs === 2 ? 0.22 : 0,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                drag={off === 0 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1)
                  else if (info.offset.x > 60) go(-1)
                }}
                onClick={() => off !== 0 && go(off)}
              >
                <ReviewCard r={r} active={off === 0} />
              </motion.div>
            )
          })}
        </div>

        {/* controls */}
        <div className="mt-8 flex items-center justify-center gap-5">
          <button onClick={() => go(-1)} aria-label="Previous review"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:-translate-x-0.5 hover:border-lime hover:bg-lime hover:text-forest">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {reviews.map((r, i) => (
              <button key={r.name} onClick={() => setIndex(i)} aria-label={`Go to review ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-lime' : 'w-2.5 bg-cream/25 hover:bg-cream/50'}`} />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next review"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:translate-x-0.5 hover:border-lime hover:bg-lime hover:text-forest">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <SectionHeading eyebrow="FAQ" title="Questions?" highlight="We've got answers"
          sub="Everything you need to know before your new favourite piece arrives." />
        <a href="mailto:hello@verdant.store" className="inline-flex rounded-full border border-cream/20 px-5 py-3 text-sm transition hover:border-lime hover:text-lime">
          Still unsure? Talk to a designer →
        </a>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <motion.div key={f.q} {...fadeUp}
              className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? 'border-lime/40 bg-lime/5' : 'border-white/10 hover:border-white/25'}`}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                {f.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${isOpen ? 'rotate-180 bg-lime text-forest' : 'bg-white/10'}`}>
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-cream/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export function Newsletter() {
  const [done, setDone] = useState(false)
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
      <motion.div {...fadeUp} className="relative overflow-hidden rounded-[2.5rem] bg-lime p-6 text-forest min-[400px]:p-8 sm:p-12 md:p-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/50 blur-3xl" />
        <Leaf className="absolute -bottom-10 -left-10 h-56 w-56 rotate-12 text-forest/10" />
        <div className="relative grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-[1.75rem] font-extrabold min-[360px]:text-3xl sm:text-4xl md:text-5xl">Get 15% off your first order</h2>
            <p className="mt-3 text-forest/70">Join 40,000+ subscribers for new drops, private sales and design inspiration.</p>
          </div>
          {done ? (
            <p className="rounded-full bg-forest px-6 py-4 text-center font-semibold text-lime">🎉 Check your inbox for code WELCOME15</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="flex flex-col gap-2 rounded-3xl bg-forest p-2 sm:flex-row sm:rounded-full">
              <input type="email" required placeholder="you@email.com"
                className="w-full bg-transparent px-4 py-3 text-cream placeholder:text-cream/55 focus:outline-none" />
              <button className="flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold transition hover:brightness-110">
                Subscribe <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  )
}

const footerCols = [
  { title: 'Shop', links: ['Sofas', 'Chairs', 'Lighting', 'Tables', 'Bedroom'] },
  { title: 'Company', links: ['About us', 'Careers', 'Sustainability', 'Press'] },
  { title: 'Support', links: ['Contact', 'Shipping', 'Returns', 'Warranty', 'Track order'] },
]

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-16 sm:px-6 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <p className="flex items-center gap-2 text-xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-forest"><Leaf className="h-4 w-4" /></span> Verdant
          </p>
          <p className="mt-4 max-w-xs text-sm text-cream/60">Thoughtfully designed, sustainably crafted furniture for spaces that make you feel good.</p>
          <div className="mt-6 flex gap-2">
            {['IG', 'PIN', 'YT', 'X'].map((s) => (
              <a key={s} href="#home" aria-label={s}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-xs font-bold transition hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-forest">{s}</a>
            ))}
          </div>
        </div>
        {footerCols.map((c) => (
          <div key={c.title}>
            <p className="mb-4 font-semibold">{c.title}</p>
            <ul className="space-y-2.5 text-sm text-cream/60">
              {c.links.map((l) => (
                <li key={l}><a href={c.title === 'Shop' ? '#shop' : c.title === 'Support' ? '#faq' : '#home'} className="inline-block transition hover:translate-x-1 hover:text-lime">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-cream/55 sm:flex-row sm:px-6 sm:text-left">
          <p>© 2026 Verdant. All rights reserved. · 3D models by Wayfair via <a href="https://github.com/KhronosGroup/glTF-Sample-Assets" target="_blank" rel="noreferrer" className="underline hover:text-lime">Khronos glTF Sample Assets</a> (CC-BY 4.0)</p>
          <div className="flex gap-5">
            {navLinks.slice(0, 3).map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-lime">{l}</a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
