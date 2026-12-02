import { Lamp, Sofa, BedDouble, Armchair, Table } from 'lucide-react'

export const img = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const navLinks = ['Home', 'Collections', 'Shop', 'Customize', 'Inspiration', 'FAQ']

export const categories = [
  { name: 'Sofas', count: 64, icon: Sofa, src: img('photo-1555041469-a586c61ea9bc') },
  { name: 'Chairs', count: 92, icon: Armchair, src: img('photo-1567538096630-e0c55bd6374c') },
  { name: 'Lighting', count: 48, icon: Lamp, src: img('photo-1507473885765-e6ed057f782c') },
  { name: 'Tables', count: 57, icon: Table, src: img('photo-1532372320572-cda25653a26d') },
  { name: 'Bedroom', count: 39, icon: BedDouble, src: img('photo-1505693416388-ac5ce068fe85') },
]

// Indian rupee formatting, e.g. 24999 -> "₹24,999"
export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

export const FREE_DELIVERY_OVER = 15000

// Every product photo is unique (not reused in categories / deal / shop-the-look).
export const products = [
  { id: 1, name: 'Mist Lounge Armchair', cat: 'Chairs', price: 22999, old: 27999, rating: 4.9, reviews: 212, tag: 'Bestseller', src: img('photo-1611967164521-abae8fba4668'),
    desc: 'Deep, cloud-soft seat wrapped in performance fabric that shrugs off spills. Kiln-dried hardwood frame.' },
  { id: 2, name: 'Teal Dome Pendant', cat: 'Lighting', price: 5499, rating: 4.8, reviews: 98, tag: 'New', src: img('photo-1513506003901-1e6a229e2d15'),
    desc: 'Powder-coated metal dome with a soft downward glow. Perfect over dining tables and kitchen islands.' },
  { id: 3, name: 'Grey Tufted Sofa', cat: 'Sofas', price: 54999, old: 64999, rating: 4.9, reviews: 341, tag: '-15%', src: img('photo-1493663284031-b7e3aefcae8e'),
    desc: 'Button-tufted three-seater with high-resilience foam and solid wood legs. Seats three, sleeps one.' },
  { id: 4, name: 'Nordic Side Table', cat: 'Tables', price: 6999, rating: 4.7, reviews: 76, tag: 'Eco', src: img('photo-1499933374294-4584851497cc'),
    desc: 'Round white top on tapered beech legs. A small table that fits beside any bed or sofa.' },
  { id: 5, name: 'Cloud Linen Bed', cat: 'Bedroom', price: 42999, old: 49999, rating: 4.8, reviews: 154, tag: 'Hot', src: img('photo-1540518614846-7eded433c457'),
    desc: 'Upholstered queen bed with a padded headboard and under-bed clearance for storage.' },
  { id: 6, name: 'Brass Pendant Trio', cat: 'Lighting', price: 12999, rating: 4.6, reviews: 63, tag: 'New', src: img('photo-1540932239986-30128078f3c5'),
    desc: 'Three brushed-brass domes on a single canopy. Warm, layered light for living and dining.' },
  { id: 7, name: 'Noir Dining Chair', cat: 'Chairs', price: 6499, old: 7999, rating: 4.8, reviews: 120, tag: '-19%', src: img('photo-1592078615290-033ee584e267'),
    desc: 'Moulded seat with a cushioned pad on solid beech legs. Sold individually, stackable for storage.' },
  { id: 8, name: 'Cognac Leather Sofa', cat: 'Sofas', price: 79999, rating: 5.0, reviews: 88, tag: 'Premium', src: img('photo-1540574163026-643ea20ade25'),
    desc: 'Top-grain leather that only gets better with age, on a mid-century walnut base.' },
  { id: 9, name: 'Oak Dining Set', cat: 'Tables', price: 36999, old: 41999, rating: 4.7, reviews: 67, tag: 'Set of 5', src: img('photo-1577140917170-285929fb55b7'),
    desc: 'Solid oak table with four matching chairs. Seats four comfortably, six at a squeeze.' },
  { id: 10, name: 'Halo Accent Chair', cat: 'Chairs', price: 15999, rating: 4.8, reviews: 101, tag: 'New', src: img('photo-1598300042247-d088f8ab3a91'),
    desc: 'Wing-back silhouette in soft grey weave on natural oak legs. Small footprint, big comfort.' },
]

export const deal = {
  id: 'deal-terracotta', name: 'Terracotta Velvet Sofa', price: 44999, old: 62999,
  src: img('photo-1567016432779-094069958ea5', 1200),
  desc: 'Plush velvet three-seater in a warm terracotta hue, with removable cushions and solid wood legs.',
}

// Shop the look: room photo is locked to 16:9 so hotspot x/y (%) stay on the objects.
export const lookImage = 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&h=900&q=80'
export const lookItems = [
  { id: 'look-sideboard', name: 'Rattan Sideboard', price: 38999, x: 42, y: 80 },
  { id: 'look-mirror', name: 'Halo Mirror Shelf', price: 8499, x: 54, y: 22 },
  { id: 'look-armchair', name: 'Orange Bouclé Armchair', price: 24999, x: 66, y: 88 },
  { id: 'look-floorlamp', name: 'Arc Floor Lamp', price: 11999, x: 75, y: 55 },
  { id: 'look-tablelamp', name: 'Marble Table Lamp', price: 4299, x: 33, y: 50 },
]

// Fabric tints applied to the real velvet models in the 3D configurator.
// `null` keeps the model's original scanned fabric.
export const fabrics = [
  { name: 'Original', hex: null, swatch: 'conic-gradient(#d9a441,#3c6e8f,#8a5a9b,#d9a441)' },
  { name: 'Olive', hex: '#5d7a3a' },
  { name: 'Teal', hex: '#2f7f6c' },
  { name: 'Lime', hex: '#8fbf2e' },
  { name: 'Cream', hex: '#e6dcc8' },
  { name: 'Charcoal', hex: '#3a3f3d' },
  { name: 'Terracotta', hex: '#b5603c' },
]

export const legFinishes = [
  { id: 'natural', name: 'Natural', swatch: '#7a4e2d', extra: 0 },
  { id: 'black', name: 'Matte Black', swatch: '#1b1b1b', extra: 0 },
  { id: 'brass', name: 'Brushed Brass', swatch: 'linear-gradient(135deg,#e3c58a,#a37a3c)', extra: 3000 },
]

export const furnitureModels = [
  { id: 'lounge', name: 'Lounge Chair', price: 24999 },
  { id: 'tufted', name: 'Tufted Chair', price: 32999 },
  { id: 'sofa', name: 'Velvet Sofa', price: 74999 },
]

export const reviews = [
  { name: 'Aarav M.', city: 'Mumbai', text: 'The lounge chair looks even better in person. Delivery was quick and the quality is superb.' },
  { name: 'Priya S.', city: 'Pune', text: 'Seeing the sofa in 3D with my fabric choice gave me total confidence. Absolutely love it!' },
  { name: 'Rohan K.', city: 'Bengaluru', text: 'Beautiful minimal designs at fair prices. My living room feels brand new.' },
  { name: 'Sneha P.', city: 'Delhi', text: 'Assembly took 10 minutes and the wood finish is gorgeous. Already ordered a second piece.' },
  { name: 'Kabir J.', city: 'Jaipur', text: 'Customer support helped me choose the right size. Best furniture purchase I have made.' },
  { name: 'Meera T.', city: 'Chennai', text: 'Free delivery, no-hassle returns, and the bed is insanely comfy. 10/10 recommend.' },
]

export const faqs = [
  { q: 'How long does delivery take?', a: 'Most items ship within 2–4 business days and arrive in 5–7 days. Made-to-order pieces from the configurator take 2–3 weeks.' },
  { q: 'Is delivery really free?', a: 'Yes, delivery is free on all orders above ₹15,000, including white-glove placement in the room of your choice.' },
  { q: 'What if I don’t like it?', a: 'You have 30 days to return any item for a full refund. We even arrange the pickup for you.' },
  { q: 'Do you offer EMI or pay-later?', a: 'Absolutely. Split your purchase into 3, 6 or 12 interest-free monthly payments at checkout.' },
  { q: 'Is the furniture hard to assemble?', a: 'Most pieces arrive pre-assembled. The rest need under 15 minutes and no extra tools.' },
]
