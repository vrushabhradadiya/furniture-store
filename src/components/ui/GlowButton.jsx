import { ArrowRight } from 'lucide-react'

// Renders a <button> by default, or an <a> when `as="a"` (avoids invalid <a><button> nesting).
export default function GlowButton({ as: Tag = 'button', children, variant = 'primary', className = '', ...props }) {
  const base = 'group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300'
  const styles = variant === 'primary'
    ? 'bg-lime text-forest shadow-[0_0_30px_rgba(167,244,50,0.35)] hover:shadow-[0_0_50px_rgba(167,244,50,0.6)] hover:-translate-y-0.5'
    : 'border border-cream/20 text-cream hover:border-lime hover:text-lime'
  return (
    <Tag className={`${base} ${styles} ${className}`} {...props}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Tag>
  )
}
