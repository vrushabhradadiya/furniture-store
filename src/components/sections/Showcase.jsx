import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Eye, Heart, Minus, Plus, RefreshCcw, ShieldCheck, ShoppingCart, Truck, X } from 'lucide-react'
import TiltCard from '../ui/TiltCard'
import SpotlightCard from '../ui/SpotlightCard'
import { Marquee, SectionHeading, SmartImg, Stars } from '../ui/Primitives'
import { categories, inr, products } from '../../data'
import { delayed } from '../motion'

// Placeholder publications. Replace with your real press coverage.
const press = [
  { name: 'Habitat Weekly', style: 'font-serif text-2xl font-black italic', quote: 'The most comfortable chair we tested this year.' },
  { name: 'FORM/ROOM', style: 'font-sans text-xl font-extrabold tracking-[0.25em]', quote: 'Modern design that actually feels like home.' },
  { name: 'The Nest Review', style: 'font-serif text-2xl font-bold', quote: 'Velvet so rich you can see it in 3D.' },
  { name: 'casa.mag', style: 'font-sans text-2xl font-black lowercase tracking-tight', quote: 'Sustainable, stylish and surprisingly affordable.' },
  { name: 'Interior Edit', style: 'font-serif text-2xl font-semibold italic', quote: 'A brand redefining online furniture shopping.' },
  { name: 'DWELLING', style: 'font-sans text-xl font-bold tracking-[0.4em]', quote: 'Delivery and quality that beat the big names.' },
]

const ratings = [
  { label: 'Google', score: '4.9', sub: '2,400+ reviews', dot: 'bg-[conic-gradient(#4285F4_0_25%,#EA4335_0_50%,#FBBC05_0_75%,#34A853_0)]' },
  { label: 'Trustpilot', score: '4.8', sub: 'Rated “Excellent”', dot: 'bg-[#00b67a]' },
  { label: 'Verified buyers', score: '98%', sub: 'Would recommend', dot: 'bg-lime' },
]

function PressCard({ p }) {
  return (
    <div className="group relative w-[280px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-lime/40 hover:shadow-[0_20px_50px_-20px_rgba(167,244,50,0.35)] sm:w-[320px]">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 opacity-0 [background:radial-gradient(closest-side,rgba(167,244,50,0.22),transparent)] transition-opacity duration-500 group-hover:opacity-100" />
      <p className={`whitespace-nowrap text-cream/80 transition duration-500 group-hover:text-lime ${p.style}`}>{p.name}</p>
      <div className="my-4 h-px w-10 bg-lime/40 transition-all duration-500 group-hover:w-full" />
      <p className="text-sm leading-relaxed text-cream/55 transition group-hover:text-cream/85">“{p.quote}”</p>
    </div>
  )
}

export function BrandMarquee() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgba(59,143,123,0.25),transparent_60%)] py-10 sm:py-12">
          {/* header: title + ratings */}
          <div className="flex flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-lime">As featured in</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Loved by the press, <span className="font-serif italic text-lime">trusted</span> by homes
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ratings.map((r, i) => (
                <m.div key={r.label} {...delayed(i * 0.08)}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-forest/70 px-4 py-3 transition hover:-translate-y-1 hover:border-lime/40">
                  <span className={`h-9 w-9 shrink-0 rounded-full ring-4 ring-white/5 ${r.dot}`} />
                  <div>
                    <p className="flex items-center gap-1.5 text-lg font-extrabold leading-none">
                      {r.score} <Stars value={5} size="h-3 w-3" />
                    </p>
                    <p className="mt-1 text-[11px] text-cream/50">{r.label} · {r.sub}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </div>

          {/* press marquee */}
          <div className="mt-10">
            <Marquee speed={40}>
              {press.map((p) => <PressCard key={p.name} p={p} />)}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  )
}

// Bento layout: first tile is large, others fill around it.
const bentoSpan = [
  'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'sm:col-span-2 lg:col-span-2',
]

export function Categories({ onPick }) {
  return (
    <section id="collections" className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading eyebrow="Collections" title="Shop by" highlight="Category"
          sub="Every room, every mood. Explore 400+ handcrafted pieces." />
        <a href="#shop" onClick={() => onPick('All')} className="group mb-10 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-lime md:mb-14">
          View all products <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[240px] lg:grid-cols-4">
        {categories.map((c, i) => (
          <m.a key={c.name} href="#shop" onClick={() => onPick(c.name)} {...delayed(i * 0.06)} className={`block ${bentoSpan[i]}`}>
            <TiltCard intensity={7} className="group overflow-hidden border border-white/10">
              <SmartImg src={c.src} alt={c.name} Icon={c.icon} widths={[400, 640, 800]} sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent transition-opacity duration-500 group-hover:from-forest/95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <span className="mb-2 inline-grid h-10 w-10 place-items-center rounded-xl bg-lime/15 text-lime ring-1 ring-lime/30 transition group-hover:bg-lime group-hover:text-forest">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className={`font-bold ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{c.name}</h3>
                  <p className="text-sm text-cream/60">{c.count} products</p>
                  <p className="mt-0 max-h-0 overflow-hidden text-sm font-semibold text-lime opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-6 group-hover:opacity-100">
                    Shop now →
                  </p>
                </div>
                <span className="grid h-11 w-11 shrink-0 -rotate-45 place-items-center rounded-full bg-cream text-forest transition duration-500 group-hover:rotate-0 group-hover:bg-lime">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </TiltCard>
          </m.a>
        ))}
      </div>
    </section>
  )
}

const tabs = ['All', 'Sofas', 'Chairs', 'Lighting', 'Tables', 'Bedroom']

export function Products({ onAdd, category: tab, onCategory: setTab }) {
  const [liked, setLiked] = useState(() => new Set())
  const [quick, setQuick] = useState(null)
  const list = tab === 'All' ? products : products.filter((p) => p.cat === tab)

  const toggleLike = (id) =>
    setLiked((s) => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })

  return (
    <section id="shop" className="relative py-16 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 [background:radial-gradient(closest-side,rgba(167,244,50,0.1),transparent)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow="Bestsellers" title="Loved by thousands," highlight="picked for you"
          sub="Top-rated pieces our customers can't stop talking about." />

        {/* filter tabs */}
        <div className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${tab === t ? 'text-forest' : 'text-cream/70 hover:text-lime'}`}>
              {tab === t && <m.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>

        <m.div layout className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <m.div key={p.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
                <SpotlightCard className="group h-full p-3 transition-all duration-500 hover:-translate-y-2 hover:border-lime/40 hover:shadow-[0_20px_60px_-15px_rgba(167,244,50,0.3)]">
                  <div className="relative overflow-hidden rounded-2xl">
                    <SmartImg src={p.src} alt={p.name} widths={[320, 480, 640]} className="aspect-[4/5] w-full transition duration-700 group-hover:scale-110" />
                    <span className="absolute left-3 top-3 rounded-full bg-forest/80 px-3 py-1 text-xs font-semibold text-lime">{p.tag}</span>
                    <div className="absolute right-3 top-3 flex flex-col gap-2">
                      <button onClick={() => toggleLike(p.id)} aria-label="Add to wishlist"
                        className="grid h-10 w-10 place-items-center rounded-full bg-forest/70 transition hover:scale-110 sm:h-9 sm:w-9">
                        <Heart className={`h-4 w-4 transition ${liked.has(p.id) ? 'fill-lime text-lime' : ''}`} />
                      </button>
                      <button aria-label="Quick view" onClick={() => setQuick(p)}
                        className="grid h-10 w-10 place-items-center rounded-full bg-forest/70 transition duration-300 hover:scale-110 focus-visible:translate-x-0 sm:h-9 sm:w-9 hover-device:translate-x-12 hover-device:group-hover:translate-x-0">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                    {/* slide-up add to cart (always visible on touch screens) */}
                    <button onClick={() => onAdd(p)}
                      className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-xl bg-lime py-3 text-sm font-semibold text-forest transition duration-300 hover:brightness-110 focus-visible:translate-y-0 hover-device:lg:translate-y-[130%] hover-device:lg:group-hover:translate-y-0">
                      <ShoppingCart className="h-4 w-4" /> Add to cart
                    </button>
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <div className="flex items-center gap-2 text-xs text-cream/50">
                      <Stars value={p.rating} size="h-3 w-3" /> {p.rating} ({p.reviews})
                    </div>
                    <h3 className="mt-1.5 font-semibold transition group-hover:text-lime">{p.name}</h3>
                    <p className="mt-1 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-lime">{inr(p.price)}</span>
                      {p.old && <s className="text-sm text-cream/55">{inr(p.old)}</s>}
                    </p>
                  </div>
                </SpotlightCard>
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>
      </div>
      <QuickView product={quick} onClose={() => setQuick(null)} onAdd={onAdd}
        liked={quick ? liked.has(quick.id) : false} onLike={() => quick && toggleLike(quick.id)} />
    </section>
  )
}

function QuickView({ product: p, onClose, onAdd, liked, onLike }) {
  const [qty, setQty] = useState(1)

  useEffect(() => setQty(1), [p])

  useEffect(() => {
    if (!p) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [p, onClose])

  return (
    <AnimatePresence>
      {p && (
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto overscroll-contain bg-black/70 p-4 backdrop-blur-sm">
          <m.div role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-forest shadow-2xl md:grid-cols-2">
            <button onClick={onClose} aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-forest/80 transition hover:rotate-90 hover:bg-lime hover:text-forest">
              <X className="h-5 w-5" />
            </button>
            <div className="relative overflow-hidden">
              <SmartImg src={p.src} alt={p.name} className="aspect-[4/3] h-full w-full sm:aspect-square md:aspect-auto" />
              <span className="absolute left-4 top-4 rounded-full bg-forest/80 px-3 py-1 text-xs font-semibold text-lime">{p.tag}</span>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">{p.cat}</p>
              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{p.name}</h3>
              <div className="mt-2 flex items-center gap-2 text-sm text-cream/60">
                <Stars value={p.rating} /> {p.rating} · {p.reviews} reviews
              </div>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-lime">{inr(p.price)}</span>
                {p.old && <s className="text-lg text-cream/55">{inr(p.old)}</s>}
                {p.old && <span className="rounded-full bg-lime/15 px-2 py-0.5 text-xs font-semibold text-lime">Save {Math.round((1 - p.price / p.old) * 100)}%</span>}
              </p>
              <p className="mt-1 text-xs text-cream/50">or {inr(p.price / 12)}/mo with 0% EMI</p>
              <p className="mt-5 text-sm leading-relaxed text-cream/75">{p.desc}</p>

              <ul className="mt-5 space-y-2 text-sm text-cream/70">
                <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-lime" /> Free delivery in 5–7 days</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-lime" /> 5-year warranty</li>
                <li className="flex items-center gap-2"><RefreshCcw className="h-4 w-4 text-lime" /> 30-day free returns</li>
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                <div className="flex items-center gap-1 rounded-2xl border border-white/15 px-2 py-2.5">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center hover:text-lime"><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center hover:text-lime"><Plus className="h-4 w-4" /></button>
                </div>
                <button onClick={() => { for (let i = 0; i < qty; i++) onAdd(p); onClose() }}
                  className="order-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime py-3.5 font-bold text-forest transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(167,244,50,0.45)] sm:order-2 sm:w-auto sm:flex-1">
                  <ShoppingCart className="h-4 w-4" /> Add · {inr(p.price * qty)}
                </button>
                <button onClick={onLike} aria-label="Add to wishlist"
                  className="order-2 ml-auto grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl border border-white/15 transition hover:border-lime sm:order-3 sm:ml-0">
                  <Heart className={`h-5 w-5 ${liked ? 'fill-lime text-lime' : ''}`} />
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
