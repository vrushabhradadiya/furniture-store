import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Menu, ShoppingBag, Truck, X } from 'lucide-react'
import { navLinks } from '../../data'

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-lime px-3 py-2 text-center text-xs font-semibold text-forest sm:px-4 sm:text-sm">
      <p className="flex items-center justify-center gap-2 whitespace-nowrap">
        <Truck className="h-4 w-4 shrink-0" />
        <span className="min-w-0 truncate">
          Winter Sale: up to 30% off
          <span className="hidden min-[560px]:inline"> + free delivery over ₹15,000.</span>
        </span>
        <a href="#deal" className="shrink-0 underline underline-offset-2 hover:no-underline">
          Shop<span className="hidden min-[400px]:inline"> the deal</span> →
        </a>
      </p>
    </div>
  )
}

export function Navbar({ cartCount, onCartOpen }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`fixed inset-x-0 z-40 mx-auto w-[94%] max-w-7xl transition-all duration-500 ${scrolled ? 'top-3' : 'top-12 sm:top-14'}`}>
      {/* tap outside the open mobile menu to close it */}
      {open && <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 -z-10 cursor-default lg:hidden" />}

      <nav className={`flex items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500 min-[375px]:px-4 min-[375px]:py-2.5 sm:px-6 ${scrolled ? 'border-white/15 bg-forest/80 shadow-2xl shadow-black/40' : 'border-white/10 bg-forest/40'}`}>
        <a href="#home" className="group flex items-center gap-2 text-base font-bold min-[375px]:text-lg">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-forest transition-transform duration-500 group-hover:rotate-[360deg]">
            <Leaf className="h-4 w-4" />
          </span>
          Verdant
        </a>

        <ul className="hidden gap-1 text-sm text-cream/70 lg:flex">
          {navLinks.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="relative rounded-full px-4 py-2 transition hover:bg-white/5 hover:text-lime">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 min-[375px]:gap-2">
          <button onClick={onCartOpen} aria-label="Open cart"
            className="relative grid h-10 w-10 place-items-center rounded-full bg-teal/30 ring-1 ring-teal transition hover:scale-110 hover:bg-lime hover:text-forest">
            <ShoppingBag className="h-4 w-4" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-forest">
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="mt-2 grid max-h-[calc(100dvh-7rem)] gap-1 overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-forest/95 p-4 backdrop-blur-xl lg:hidden">
            {navLinks.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 transition hover:bg-lime hover:text-forest">{l}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
