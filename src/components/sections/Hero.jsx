import { Armchair, BadgeCheck, Box, Truck } from 'lucide-react'
import GlowButton from '../ui/GlowButton'
import { Stars } from '../ui/Primitives'
import { isTouch, tapTo3D } from '../device'
import Lazy3D from '../Lazy3D'

// Lightweight stand-in for the 3D viewer (no JS libraries, no model download).
function Poster({ loading, start }) {
  return (
    <div className="grid h-full place-items-center">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-lime/10 ring-1 ring-lime/30">
          <Armchair className="h-9 w-9 text-lime" />
        </span>
        {!loading ? (
          <button onClick={start}
            className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-forest shadow-[0_0_30px_rgba(167,244,50,0.3)] transition hover:-translate-y-0.5">
            <Box className="h-4 w-4" /> View in 3D
          </button>
        ) : (
          <p className="text-sm text-cream/55">Loading 3D…</p>
        )}
      </div>
    </div>
  )
}

const avatars = ['#A7F432', '#3B8F7B', '#EAF3E7', '#6b8f3a']

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-10 pt-[6.25rem] min-[375px]:pt-28 sm:pb-16 sm:pt-36 lg:pt-40">
      {/* glow blobs + grid (sized relative to the screen so they never cause sideways scroll) */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[130vw] max-w-[900px] -translate-x-1/2 [background:radial-gradient(closest-side,rgba(59,143,123,0.32),transparent)] sm:-top-40 sm:h-[600px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-80 w-80 [background:radial-gradient(closest-side,rgba(167,244,50,0.1),transparent)] sm:block" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(234,243,231,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(234,243,231,0.04)_1px,transparent_1px)] bg-[size:32px_32px] min-[425px]:bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] sm:bg-[size:64px_64px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 min-[375px]:gap-8 sm:gap-12 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center max-w-full gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1.5 text-[10px] font-medium text-lime min-[375px]:gap-2 min-[375px]:px-3 min-[375px]:text-[11px] sm:px-4 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            New Winter Collection 2026
          </span>
          <h1 className="mt-4 text-balance text-[1.75rem] font-extrabold leading-[1.12] tracking-tight min-[360px]:text-[2.05rem] min-[375px]:mt-5 min-[375px]:text-[2.3rem] min-[425px]:text-[2.75rem] min-[480px]:text-5xl sm:mt-6 sm:text-6xl xl:text-7xl">
            Design Spaces <br className="hidden sm:block" />for a{' '}
            <span className="bg-gradient-to-r from-lime via-lime to-teal bg-clip-text text-transparent">Better You</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-cream/60 min-[375px]:mt-4 min-[375px]:text-[15px] sm:mt-6 sm:text-lg lg:mx-0">
            Handcrafted furniture you can see in 3D, customize in your colors, and get free delivery over ₹15,000, with 30 days to fall in love.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2.5 min-[375px]:mt-7 min-[375px]:gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
            <GlowButton as="a" href="#shop" className="w-full max-w-[20rem] justify-center px-5 sm:w-auto sm:px-6">Shop Bestsellers</GlowButton>
            <GlowButton as="a" href="#customize" variant="ghost" className="w-full max-w-[20rem] justify-center px-5 sm:w-auto sm:px-6">Customize in 3D</GlowButton>
          </div>

          {/* social proof */}
          <div className="mt-6 flex flex-col items-center gap-2.5 min-[375px]:mt-8 min-[375px]:gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
            <div className="flex -space-x-3">
              {avatars.map((c, i) => (
                <span key={c} style={{ background: c }}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-forest text-[10px] min-[375px]:h-9 min-[375px]:w-9 min-[375px]:text-[11px] font-bold text-forest sm:h-10 sm:w-10 sm:text-xs">
                  {['AM', 'PS', 'RK', 'SP'][i]}
                </span>
              ))}
            </div>
            <div className="flex flex-col items-center sm:items-start">
              <Stars value={5} />
              <p className="mt-1 text-[11px] text-cream/60 min-[375px]:text-xs"><b className="text-cream">4.9/5</b> from 12,000+ happy homes</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[clamp(240px,40svh,320px)] cursor-grab active:cursor-grabbing rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent min-[425px]:h-[360px] sm:h-[460px] sm:rounded-[2.5rem] lg:h-[580px]">
            <Lazy3D when={tapTo3D ? 'tap' : 'interaction'} model="lounge" fabricVariant="Peacock"
              fallback={({ start, loading }) => <Poster loading={loading} start={start} />} />
            {!isTouch && (
              <p className="absolute right-4 top-4 hidden rounded-full bg-lime/10 px-3 py-1 text-xs text-lime ring-1 ring-lime/30 sm:block">
                Drag to rotate ↻
              </p>
            )}
          </div>

          {/* phones: one compact info row under the 3D box instead of floating badges */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border border-white/10 bg-forest/60 px-3.5 py-3 min-[375px]:px-4 sm:hidden">
            <div className="min-w-0">
              <p className="text-xs leading-snug text-cream/50">Peacock Velvet Lounge Chair</p>
              <p className="flex items-baseline gap-2 font-bold text-lime">₹24,999 <s className="text-xs font-normal text-cream/55">₹29,999</s></p>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-2.5 py-1.5 text-[11px] font-semibold text-forest min-[375px]:px-3 min-[375px]:text-xs">
              <BadgeCheck className="h-3.5 w-3.5 text-teal" /> 5-Yr Warranty
            </span>
          </div>

          {/* tablet/desktop: floating glass badges */}
          <div className="animate-float absolute -left-4 bottom-8 hidden rounded-2xl border border-white/10 bg-forest/80 px-4 py-3 shadow-xl sm:block lg:-left-6">
            <p className="text-xs text-cream/50">Peacock Velvet Lounge Chair</p>
            <p className="flex items-baseline gap-2 font-bold text-lime">₹24,999 <s className="text-xs font-normal text-cream/55">₹29,999</s></p>
          </div>
          <div className="animate-float absolute -right-4 top-16 hidden items-center gap-3 rounded-2xl border border-white/10 bg-forest/80 px-4 py-3 shadow-xl [animation-delay:1.5s] sm:flex lg:-right-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-forest"><Truck className="h-4 w-4" /></span>
            <div><p className="text-sm font-semibold">Free Delivery</p><p className="text-xs text-cream/50">Over ₹15,000 · 5–7 days</p></div>
          </div>
          <div className="animate-float absolute -bottom-5 right-6 hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-forest shadow-xl [animation-delay:0.8s] sm:flex">
            <BadgeCheck className="h-4 w-4 text-teal" /> 5-Year Warranty
          </div>
        </div>
      </div>
    </section>
  )
}
