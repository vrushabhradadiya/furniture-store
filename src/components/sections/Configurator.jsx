import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Hand, RotateCw, ShieldCheck, ShoppingCart, Truck } from 'lucide-react'
import { fabrics, furnitureModels, inr, legFinishes } from '../../data'
import { SectionHeading } from '../ui/Primitives'
import { fadeUp, delayed } from '../motion'
import { isTouch } from '../device'

const Chair3D = lazy(() => import('../Chair3D'))

function Swatch({ background, active, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} title={label}
      className={`group relative grid h-11 w-11 place-items-center rounded-full transition hover:scale-110 ${active ? 'ring-2 ring-lime ring-offset-4 ring-offset-forest' : 'ring-1 ring-white/20'}`}
      style={{ background }}>
      {active && <Check className="h-4 w-4 text-white drop-shadow" />}
      <span className="pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-md bg-cream px-2 py-1 text-xs font-medium text-forest opacity-0 transition group-hover:opacity-100">
        {label}
      </span>
    </button>
  )
}

function Loader() {
  return (
    <div className="grid h-full place-items-center">
      <div className="flex flex-col items-center gap-3 text-sm text-cream/50">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-lime/20 border-t-lime" />
        Loading 3D model…
      </div>
    </div>
  )
}

export default function Configurator({ onAdd }) {
  const [model, setModel] = useState(furnitureModels[0])
  const [fabric, setFabric] = useState(fabrics[0])
  const [legs, setLegs] = useState(legFinishes[0])
  const [spin, setSpin] = useState(false)
  const price = model.price + legs.extra

  return (
    <section id="customize" className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-teal/20 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading center eyebrow="3D Configurator" title="Make it" highlight="truly yours"
          sub="Real velvet, real wood. Choose your piece, fabric and leg finish, and see it live in 3D before you buy." />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* 3D stage */}
          <motion.div {...fadeUp}
            className="relative h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_30%,#2a5446_0%,#14291f_55%,#0F1F16_100%)] sm:h-[480px] lg:h-auto lg:min-h-[560px]">
            <Suspense fallback={<Loader />}>
              <Chair3D key={model.id} model={model.id} fabric={fabric.hex} legs={legs.id} autoRotate={spin} float={false} />
            </Suspense>
            <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-forest/70 px-3 py-1.5 text-xs backdrop-blur">
              {model.name} · {fabric.name} · {legs.name}
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="hidden items-center gap-2 rounded-full bg-forest/70 px-3 py-1.5 text-xs text-cream/70 backdrop-blur min-[400px]:flex">
                <Hand className="h-3.5 w-3.5" /> {isTouch ? 'Tap 360° to spin' : 'Drag to explore'}
              </span>
              <button onClick={() => setSpin(!spin)}
                className={`ml-auto flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${spin ? 'bg-lime text-forest' : 'bg-forest/70 text-cream backdrop-blur hover:bg-lime hover:text-forest'}`}>
                <RotateCw className={`h-3.5 w-3.5 ${spin ? 'animate-spin' : ''}`} /> 360° view
              </button>
            </div>
          </motion.div>

          {/* options panel */}
          <motion.div {...delayed(0.1)} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
            <p className="text-sm text-cream/50">Verdant Velvet Collection</p>
            <div className="mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <h3 className="text-2xl font-bold sm:text-3xl">{model.name}</h3>
              <AnimatePresence mode="wait">
                <motion.p key={price} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}
                  className="text-2xl font-extrabold text-lime min-[360px]:text-3xl">{inr(price)}</motion.p>
              </AnimatePresence>
            </div>
            <p className="mt-1 text-xs text-cream/50">or {inr(price / 12)}/mo with 0% EMI</p>

            <div className="mt-8 space-y-7">
              <div>
                <p className="mb-3 text-sm font-medium">Piece</p>
                <div className="grid grid-cols-3 gap-2">
                  {furnitureModels.map((m) => (
                    <button key={m.id} onClick={() => setModel(m)}
                      className={`rounded-2xl border px-2 py-3 text-xs font-semibold transition sm:text-sm ${model.id === m.id ? 'border-lime bg-lime/10 text-lime' : 'border-white/10 hover:border-lime/50'}`}>
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">Velvet fabric <span className="text-cream/50">· {fabric.name}</span></p>
                <div className="flex flex-wrap gap-3">
                  {fabrics.map((f) => (
                    <Swatch key={f.name} background={f.swatch ?? f.hex} label={f.name} active={fabric.name === f.name} onClick={() => setFabric(f)} />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">Leg finish <span className="text-cream/50">· {legs.name}{legs.extra ? ` (+${inr(legs.extra)})` : ''}</span></p>
                <div className="flex flex-wrap gap-3">
                  {legFinishes.map((l) => (
                    <Swatch key={l.id} background={l.swatch} label={l.name} active={legs.id === l.id} onClick={() => setLegs(l)} />
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => onAdd({ id: `cfg-${model.id}-${fabric.name}-${legs.id}`, name: `Verdant ${model.name}`, variant: `${fabric.name} velvet / ${legs.name}`, price, swatch: fabric.hex ?? '#3c6e8f' })}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime py-4 font-bold text-forest shadow-[0_0_40px_rgba(167,244,50,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_60px_rgba(167,244,50,0.55)]">
              <ShoppingCart className="h-5 w-5" /> Add to cart · {inr(price)}
            </button>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-cream/60">
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-lime" /> Free delivery over ₹15,000</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-lime" /> 5-year warranty</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
