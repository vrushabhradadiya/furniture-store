import { LazyMotion } from 'framer-motion'
import { BrandMarquee, Categories, Products } from './sections/Showcase'
import Configurator from './sections/Configurator'
import { DealOfWeek, Guarantees, HowItWorks, ShopTheLook, Stats } from './sections/Promo'
import { FAQ, Footer as SiteFooter, Newsletter, Testimonials } from './sections/Social'

const loadFeatures = () => import('./features').then((mod) => mod.default)

// Everything under the hero. Split into its own chunk so the first screen
// only has to download / run the code it actually shows.
export default function BelowFold({ category, onCategory, onPick, onAdd }) {
  return (
    <LazyMotion features={loadFeatures}>
      <BrandMarquee />
      <Categories onPick={onPick} />
      <Products category={category} onCategory={onCategory} onAdd={onAdd} />
      <Configurator onAdd={onAdd} />
      <DealOfWeek onAdd={onAdd} />
      <ShopTheLook onAdd={onAdd} />
      <HowItWorks />
      <Stats />
      <Guarantees />
      <Testimonials />
      <FAQ />
      <Newsletter />
    </LazyMotion>
  )
}

export const Footer = SiteFooter
