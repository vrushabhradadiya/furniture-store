import { useEffect, useRef, useState } from 'react'
import { AnnouncementBar, Navbar } from './components/sections/Header'
import Hero from './components/sections/Hero'
import { BrandMarquee, Categories, Products } from './components/sections/Showcase'
import Configurator from './components/sections/Configurator'
import { DealOfWeek, Guarantees, HowItWorks, ShopTheLook, Stats } from './components/sections/Promo'
import { FAQ, Footer, Newsletter, Testimonials } from './components/sections/Social'
import { CartDrawer, Toast } from './components/sections/Cart'

export default function App() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('verdant-cart')) ?? [] } catch { return [] }
  })
  const [category, setCategory] = useState('All')
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const timer = useRef()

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
    setToast({ name: p.name, key: Date.now() })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2200)
  }

  const changeQty = (id, d) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="overflow-x-clip" >
      <AnnouncementBar />
      <Navbar cartCount={count} onCartOpen={() => setCartOpen(true)} />
      <main >
        <Hero />
        <BrandMarquee />
        <Categories onPick={setCategory} />
        <Products category={category} onCategory={setCategory} onAdd={addToCart} />
        <Configurator onAdd={addToCart} />
        <DealOfWeek onAdd={addToCart} />
        <ShopTheLook onAdd={addToCart} />
        <HowItWorks />
        <Stats />
        <Guarantees />
        <Testimonials />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={items} onQty={changeQty} onRemove={remove} />
      <Toast item={toast} />
    </div>
  )
}
