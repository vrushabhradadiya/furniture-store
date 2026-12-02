import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { CreditCard, MousePointerClick, Palette, Plus, RefreshCcw, ShieldCheck, ShoppingCart, Truck, Zap } from 'lucide-react'
import TiltCard from '../ui/TiltCard'
import GlowButton from '../ui/GlowButton'
import { CountUp, SectionHeading, SmartImg, useCountdown } from '../ui/Primitives'
import { deal, inr, lookImage, lookItems } from '../../data'
import { fadeUp, delayed } from '../motion'

// Deal ends at the next Sunday midnight, so the timer doesn't restart on every reload.
const dealEnds = (() => {
  const d = new Date()
  d.setHours(24, 0, 0, 0)
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7))
  return d.getTime()
})()
const dealSave = Math.round((1 - deal.price / deal.old) * 100)

export function DealOfWeek({ onAdd }) {
  const t = useCountdown(dealEnds)
  return (
    <section id="deal" className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-6">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] border border-teal/40 bg-gradient-to-br from-teal/30 via-forest to-forest p-5 min-[400px]:p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 [background:radial-gradient(closest-side,rgba(167,244,50,0.2),transparent)]" />
        <m.div {...fadeUp} className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest"><Zap className="h-3.5 w-3.5" /> Deal of the week</span>
          <h2 className="mt-5 text-[1.75rem] font-extrabold min-[360px]:text-3xl sm:text-5xl">{deal.name}</h2>
          <p className="mt-3 max-w-md text-cream/60">{deal.desc} Our most-loved sofa at its lowest price ever.</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-extrabold text-lime min-[360px]:text-4xl">{inr(deal.price)}</span>
            <s className="text-xl text-cream/55">{inr(deal.old)}</s>
            <span className="rounded-full bg-lime/15 px-2 py-0.5 text-sm font-semibold text-lime">Save {dealSave}%</span>
          </p>

          <div className="mt-8 grid max-w-sm grid-cols-4 gap-2 sm:gap-3">
            {Object.entries(t).map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-forest/70 py-3 text-center">
                <p className="text-2xl font-bold tabular-nums sm:text-3xl">{String(v).padStart(2, '0')}</p>
                <p className="text-[9px] uppercase tracking-normal text-cream/50 min-[360px]:text-[10px] min-[360px]:tracking-wider">{k}</p>
              </div>
            ))}
          </div>

          <GlowButton className="mt-8" onClick={() => onAdd(deal)}>Grab the deal</GlowButton>
        </m.div>

        <m.div {...delayed(0.15)} className="relative h-72 sm:h-96 lg:h-[460px]">
          <TiltCard intensity={10} className="overflow-hidden border border-white/10">
            <SmartImg src={deal.src} alt={deal.name} widths={[480, 800, 1200]} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
          </TiltCard>
          <div className="absolute -right-2 -top-4 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-lime text-center text-forest shadow-2xl sm:h-28 sm:w-28">
            <p className="text-2xl font-black leading-none">-{dealSave}%<span className="block text-[10px] font-bold uppercase">this week</span></p>
          </div>
        </m.div>
      </div>
    </section>
  )
}

// Thumbnail cropped from the room photo, centred on the hotspot.
function LookThumb({ item, className = '' }) {
  return (
    <span className={`block shrink-0 rounded-xl bg-no-repeat ring-1 ring-white/10 ${className}`}
      style={{ backgroundImage: `url(${lookImage})`, backgroundSize: '520%', backgroundPosition: `${item.x}% ${item.y}%` }} />
  )
}

export function ShopTheLook({ onAdd }) {
  const [active, setActive] = useState(null)
  const total = lookItems.reduce((s, i) => s + i.price, 0)
  const bundle = Math.round(total * 0.9)

  // Hover only for real mice. On touch, the emulated mouseenter + click would open then instantly close the popover.
  const hoverProps = (i) => ({
    onPointerEnter: (e) => e.pointerType === 'mouse' && setActive(i),
    onPointerLeave: (e) => e.pointerType === 'mouse' && setActive(null),
  })

  return (
    <section id="inspiration" className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-6">
      <SectionHeading eyebrow="Shop the look" title="Get this room," highlight="piece by piece"
        sub="Hover or tap the dots to see each item, or take the whole look home and save 10%." />

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        {/* room photo, locked to 16:9 so hotspot positions stay on the objects */}
        <m.div {...fadeUp} className="relative aspect-video rounded-[2rem]">
          {/* clipping lives on the photo only, so hotspot popovers can never be cut off */}
          <div onClick={() => setActive(null)} className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/10">
            <SmartImg src={lookImage} alt="Styled living room" widths={[640, 960, 1280, 1600]} sizes="(min-width:1024px) 65vw, 100vw" className="absolute inset-0 h-full w-full" />
          </div>
          {lookItems.map((h, i) => {
            const up = h.y > 55
            const side = h.x > 62 ? 'right-0' : h.x < 38 ? 'left-0' : 'left-1/2 -translate-x-1/2'
            return (
              <div key={h.id} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%`, zIndex: active === i ? 20 : 10 }}
                {...hoverProps(i)}>
                <button onClick={() => setActive(active === i ? null : i)} aria-label={`Show ${h.name}`}
                  className="relative block -translate-x-1/2 -translate-y-1/2">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-lime" />
                  <span className={`relative grid h-7 w-7 place-items-center rounded-full bg-lime text-forest shadow-lg ring-2 ring-forest/40 transition sm:h-9 sm:w-9 ${active === i ? 'rotate-45 scale-110' : ''}`}>
                    <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </button>
                <AnimatePresence>
                  {active === i && (
                    <m.div initial={{ opacity: 0, y: up ? -8 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: up ? -8 : 8 }}
                      className={`absolute ${up ? 'bottom-6' : 'top-6'} ${side} flex w-48 gap-3 rounded-2xl sm:w-56 border border-white/10 bg-forest/95 p-3 shadow-2xl`}>
                      <LookThumb item={h} className="h-14 w-14" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{h.name}</p>
                        <p className="font-bold text-lime">{inr(h.price)}</p>
                        <button onClick={() => onAdd(h)} className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-cream/70 hover:text-lime">
                          <ShoppingCart className="h-3 w-3" /> Add to cart
                        </button>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </m.div>

        {/* item list + bundle */}
        <m.div {...delayed(0.1)} className="flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <p className="mb-4 text-sm font-semibold text-cream/60">In this room · {lookItems.length} pieces</p>
          <ul className="space-y-2">
            {lookItems.map((h, i) => (
              <li key={h.id} {...hoverProps(i)}
                className={`group flex items-center gap-3 rounded-2xl p-2 transition ${active === i ? 'bg-lime/10 ring-1 ring-lime/40' : 'hover:bg-white/5'}`}>
                <LookThumb item={h} className="h-12 w-12" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{h.name}</p>
                  <p className="text-sm font-bold text-lime">{inr(h.price)}</p>
                </div>
                <button onClick={() => onAdd(h)} aria-label={`Add ${h.name} to cart`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal/40 transition hover:bg-lime hover:text-forest">
                  <Plus className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-white/10 pt-5">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-sm text-cream/60">Complete look</span>
              <span><s className="mr-2 text-sm text-cream/55">{inr(total)}</s><b className="text-xl text-lime">{inr(bundle)}</b></span>
            </div>
            <button onClick={() => onAdd({ id: 'look-bundle', name: 'Complete Living Room Look', price: bundle, variant: `${lookItems.length} pieces · 10% off`, swatch: '#b5603c' })}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-lime py-3.5 font-bold text-forest transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(167,244,50,0.45)]">
              <ShoppingCart className="h-4 w-4" /> Add the entire look
            </button>
          </div>
        </m.div>
      </div>
    </section>
  )
}

const steps = [
  { icon: MousePointerClick, title: 'Choose your piece', text: 'Browse 400+ designs and view each one in interactive 3D.' },
  { icon: Palette, title: 'Customize it', text: 'Pick fabric, wood and size. See the result live before you pay.' },
  { icon: Truck, title: 'Delivered & placed', text: 'Free white-glove delivery, placed right where you want it.' },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-6">
      <SectionHeading center eyebrow="How it works" title="Your dream room in" highlight="3 easy steps" />
      <div className="relative grid gap-6 md:grid-cols-3">
        <div className="pointer-events-none absolute left-[16%] right-[16%] top-14 hidden h-px border-t border-dashed border-lime/30 md:block" />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <m.div key={title} {...delayed(i * 0.12)}>
            <TiltCard intensity={10} className="group border border-white/10 bg-white/[0.03] p-8 text-center transition-colors hover:border-lime/40">
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-forest text-lime ring-1 ring-lime/30 transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-lime group-hover:text-forest">
                <Icon className="h-6 w-6" />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-teal text-xs font-bold text-cream">{i + 1}</span>
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-cream/60">{text}</p>
            </TiltCard>
          </m.div>
        ))}
      </div>
    </section>
  )
}

const stats = [
  { to: 12, suffix: 'K+', label: 'Happy homes' },
  { to: 4.9, suffix: '★', label: 'Average rating', decimals: 1 },
  { to: 400, suffix: '+', label: 'Design pieces' },
  { to: 98, suffix: '%', label: 'Would recommend' },
]

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group bg-forest p-6 text-center transition hover:bg-teal/20 sm:p-10">
            <p className="text-3xl font-extrabold text-lime transition group-hover:scale-110 sm:text-5xl">
              <CountUp to={s.to} suffix={s.suffix} decimals={s.decimals} />
            </p>
            <p className="mt-2 text-xs text-cream/60 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const guarantees = [
  { icon: Truck, title: 'Free Delivery', text: 'On all orders above ₹15,000.' },
  { icon: ShieldCheck, title: '5-Year Warranty', text: 'Solid wood, built to last.' },
  { icon: RefreshCcw, title: '30-Day Returns', text: 'No questions asked.' },
  { icon: CreditCard, title: '0% EMI', text: 'Pay in easy instalments.' },
]

export function Guarantees() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-6">
      <div className="grid gap-6 rounded-[2.5rem] bg-cream p-6 text-forest sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
        {guarantees.map(({ icon: Icon, title, text }, i) => (
          <m.div key={title} {...delayed(i * 0.08)}
            className="group flex gap-4 rounded-2xl p-3 transition hover:bg-forest hover:text-cream">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-lime transition group-hover:bg-lime group-hover:text-forest">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-bold">{title}</h3>
              <p className="text-sm opacity-70">{text}</p>
            </div>
          </m.div>
        ))}
      </div>
    </section>
  )
}
