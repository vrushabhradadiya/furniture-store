import { useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, m } from 'framer-motion'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { SmartImg } from '../ui/Primitives'
import { FREE_DELIVERY_OVER as FREE_SHIPPING, inr } from '../../data'

const loadFeatures = () => import('../features').then((mod) => mod.default)

export function CartDrawer({ open, onClose, items, onQty, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const left = Math.max(0, FREE_SHIPPING - total)
  const [demo, setDemo] = useState(false)

  // Lock page scroll behind the drawer and allow Esc to close it.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <LazyMotion features={loadFeatures}>
      <AnimatePresence>
      {open && (
        <>
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <m.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-forest">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold"><ShoppingBag className="h-5 w-5 text-lime" /> Your cart</h3>
              <button onClick={onClose} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>

            <div className="border-b border-white/10 p-5">
              <p className="mb-2 flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-lime" />
                {left > 0 ? <>Add <b className="text-lime">{inr(left)}</b> more for free delivery</> : <b className="text-lime">You unlocked free delivery! 🎉</b>}
              </p>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <m.div animate={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} className="h-full rounded-full bg-lime" />
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.length === 0 && (
                <div className="grid h-full place-items-center text-center text-cream/50">
                  <div><ShoppingBag className="mx-auto mb-3 h-12 w-12 opacity-40" />Your cart is empty</div>
                </div>
              )}
              {items.map((it) => (
                <m.div layout key={it.id} className="flex gap-3 rounded-2xl border border-white/10 p-3">
                  {it.src
                    ? <SmartImg src={it.src} alt={it.name} widths={[160, 240]} sizes="80px" className="h-20 w-20 shrink-0 rounded-xl" />
                    : <span className="h-20 w-20 shrink-0 rounded-xl ring-1 ring-white/10" style={{ background: it.swatch }} />}
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="truncate font-semibold">{it.name}</p>
                    {it.variant && <p className="text-xs text-cream/50">{it.variant}</p>}
                    <p className="font-bold text-lime">{inr(it.price)}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-white/10 p-0.5">
                        <button onClick={() => onQty(it.id, -1)} aria-label="Decrease" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-6 text-center text-sm">{it.qty}</span>
                        <button onClick={() => onQty(it.id, 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button onClick={() => onRemove(it.id)} aria-label="Remove" className="grid h-10 w-10 place-items-center rounded-full text-cream/55 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </m.div>
              ))}
            </div>

            <div className="border-t border-white/10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="mb-4 flex justify-between text-lg font-bold"><span>Subtotal</span><span className="text-lime">{inr(total)}</span></div>
              <button disabled={!items.length} onClick={() => setDemo(true)}
                className="w-full rounded-2xl bg-lime py-4 font-bold text-forest transition hover:brightness-110 disabled:opacity-40">
                Checkout securely
              </button>
              <p className="mt-3 text-center text-xs text-cream/55">{demo ? 'Demo store: checkout isn’t connected to a payment gateway yet.' : '30-day returns · 0% EMI available'}</p>
            </div>
          </m.aside>
        </>
      )}
      </AnimatePresence>
    </LazyMotion>
  )
}

export function Toast({ item }) {
  return (
    <LazyMotion features={loadFeatures}>
      <AnimatePresence>
      {item && (
        <m.div key={item.key} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-lime/30 bg-forest/95 px-5 py-3 shadow-2xl">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-lime" />
          <p className="min-w-0 truncate text-sm"><b>{item.name}</b> added to cart</p>
        </m.div>
      )}
      </AnimatePresence>
    </LazyMotion>
  )
}
