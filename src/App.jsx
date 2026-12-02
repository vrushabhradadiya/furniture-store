import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnnouncementBar, Navbar } from './components/sections/Header'
import Hero from './components/sections/Hero'
import { onFirstInteraction } from './components/idle'

const loadBelowFold = () => import('./components/BelowFold')
const BelowFold = lazy(loadBelowFold)
const Footer = lazy(() => loadBelowFold().then((mod) => ({ default: mod.Footer })))
const loadCart = () => import('./components/sections/Cart')
const CartDrawer = lazy(() => loadCart().then((mod) => ({ default: mod.CartDrawer })))
const Toast = lazy(() => loadCart().then((mod) => ({ default: mod.Toast })))

export default function App() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('verdant-cart')) ?? [] } catch { return [] }
  })
  const [category, setCategory] = useState('All')
  const [cartOpen, setCartOpen] = useState(false)
  const [cartMounted, setCartMounted] = useState(false)
  const [toast, setToast] = useState(null)
  const [toastMounted, setToastMounted] = useState(false)
  const timer = useRef()
  // Sections under the hero are fetched on the first user interaction
  // (or when a #anchor link is opened / clicked), keeping initial load minimal.
  const [showRest, setShowRest] = useState(() => typeof window !== 'undefined' && !!window.location.hash)
  useEffect(() => {
    if (showRest) return
    const go = () => setShowRest(true)
    const stopInteraction = onFirstInteraction(go, { includeMove: true })
    const onClick = (e) => e.target.closest?.('a[href^="#"]') && go()
    window.addEventListener('hashchange', go)
    document.addEventListener('click', onClick)
    return () => {
      stopInteraction()
      window.removeEventListener('hashchange', go)
      document.removeEventListener('click', onClick)
    }
  }, [showRest])
  useEffect(() => {
    if (!showRest || !location.hash) return
    // the chunk may still be downloading: retry until the target section exists
    let tries = 0
    const t = setInterval(() => {
      const el = document.getElementById(location.hash.slice(1))
      if (el) { el.scrollIntoView(); clearInterval(t) } else if (++tries > 30) clearInterval(t)
    }, 150)
    return () => clearInterval(t)
  }, [showRest])

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    try { localStorage.setItem('verdant-cart', JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items])

  const addToCart = (p) => {
    setItems((list) => {
      const found = list.find((i) => i.id === p.id)
      return found
        ? list.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { id: p.id, name: p.name, price: p.price, src: p.src, variant: p.variant, swatch: p.swatch, qty: 1 }]
    })
    setToastMounted(true)
    setToast({ name: p.name, key: Date.now() })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2200)
  }

  const changeQty = (id, d) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="overflow-x-clip">
      <AnnouncementBar />
      <Navbar cartCount={count} onCartOpen={() => { setCartMounted(true); setCartOpen(true) }} />
      <main>
        <Hero />
        {showRest ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            <BelowFold category={category} onCategory={setCategory} onPick={setCategory} onAdd={addToCart} />
          </Suspense>
        ) : (
          <div className="min-h-screen" aria-hidden="true" />
        )}
      </main>
      {showRest && <Suspense fallback={null}><Footer /></Suspense>}
      {cartMounted && (
        <Suspense fallback={null}>
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={items} onQty={changeQty} onRemove={remove} />
        </Suspense>
      )}
      {toastMounted && (
        <Suspense fallback={null}>
          <Toast item={toast} />
        </Suspense>
      )}
    </div>
  )
}
