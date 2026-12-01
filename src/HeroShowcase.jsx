import { useEffect, useRef, useState } from 'react'
import { Arrow, Badge, Daisy, Sprig } from './Decor.jsx'

// Swap in real dishes here. Images live in /public/plates (900px plate + 240px thumb, square, plate centered).
const PLATES = [
  {
    id: 'acai',
    title: 'Berry Açaí Bowl',
    price: 420,
    description:
      'Thick blended açaí and berries topped with cocoa granola, sliced strawberries, blueberries, pomegranate and banana.',
    plateImage: '/plates/acai.webp',
    thumbImage: '/plates/acai-thumb.webp',
    accentColor: '#b0677a',
  },
  {
    id: 'cilbir',
    title: 'Turkish Eggs',
    price: 380,
    description:
      'Soft poached eggs on garlicky whipped yoghurt, finished with chilli butter, fresh dill and toasted sourdough.',
    plateImage: '/plates/cilbir.webp',
    thumbImage: '/plates/cilbir-thumb.webp',
    accentColor: '#c4793f',
  },
  {
    id: 'avocado',
    title: 'Avocado Feta Toast',
    price: 360,
    description:
      'Smashed avocado on dark sourdough with crumbled feta, roasted cherry tomatoes, pomegranate and chilli flakes.',
    plateImage: '/plates/avocado.webp',
    thumbImage: '/plates/avocado-thumb.webp',
    accentColor: '#6f8a57',
  },
  {
    id: 'mango',
    title: 'Mango Sunrise Bowl',
    price: 400,
    description:
      'Alphonso mango smoothie base layered with house muesli, fresh mango cubes, banana coins and pomegranate.',
    plateImage: '/plates/mango.webp',
    thumbImage: '/plates/mango-thumb.webp',
    accentColor: '#c08a2e',
  },
]

// Tuning knobs
const VH_PER_PLATE = 90 // scroll distance per plate, in vh. Higher = less sensitive.
const ARC_STEP_DEG = 25// angular spacing of thumbnails on the arc
const EASE = 0.14 // 0..1 lerp factor per frame for the orbit follow; 1 = no smoothing

// Stage geometry, in % of the square stage (center = 50,50). Everything is polar, so it scales.
const BLOB_R = 40
const ARC_R = 47
const PLATE_D = 58
const THUMB_D = 13

const N = PLATES.length
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const rupee = (n) => `₹${n}`

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export default function HeroShowcase() {
  const trackRef = useRef(null)
  const targetRef = useRef(0)
  const [pos, setPos] = useState(0) // smoothed continuous position 0..N-1 (drives the orbit)
  const [active, setActive] = useState(0) // discrete item (drives content + main plate)
  const [qtyState, setQtyState] = useState({ id: null, n: 1 })
  const [cart, setCart] = useState(0)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const desktop = useMedia('(min-width: 1024px)')

  // Scroll progress -> continuous position. Segment i owns progress [i/N, (i+1)/N).
  useEffect(() => {
    let raf = 0
    let cur = targetRef.current

    const tick = () => {
      const t = targetRef.current
      cur = reduced ? t : cur + (t - cur) * EASE
      if (Math.abs(t - cur) < 0.001) cur = t
      setPos(cur)
      raf = cur === t ? 0 : requestAnimationFrame(tick)
    }
    const read = () => {
      const el = trackRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      const p = span > 0 ? clamp(-r.top / span, 0, 1) : 0
      const t = clamp(p * N - 0.5, 0, N - 1)
      targetRef.current = t
      setActive(Math.round(t))
      if (!raf) raf = requestAnimationFrame(tick)
    }

    read()
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    return () => {
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  // Clicks never set state directly: they scroll to the item's segment center, and the
  // scroll listener above does the rest. One source of truth = no click-vs-scroll fights.
  const goTo = (i) => {
    const el = trackRef.current
    if (!el) return
    i = clamp(i, 0, N - 1)
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / N) * span, behavior: reduced ? 'auto' : 'smooth' })
  }

  const item = PLATES[active]
  const qty = qtyState.id === item.id ? qtyState.n : 1 // resets to 1 when the plate changes
  const setQty = (fn) => setQtyState({ id: item.id, n: fn(qty) })
  const baseAngle = desktop ? 180 : 270 // where the active thumb sits: left of plate on desktop, above on mobile

  return (
    <section
      ref={trackRef}
      className="relative"
      style={{ height: `${100 + VH_PER_PLATE * N}vh` }}
      aria-roledescription="carousel"
      aria-label="Signature plates"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* ---------- Whimsical background bits ---------- */}
        <Daisy className="left-[2%] top-[30%] hidden w-10 lg:block" petal="var(--color-rodeo)" />
        <Daisy className="left-[40%] top-[14%] hidden w-8 [animation-delay:-3s] lg:block" />
        <Daisy className="right-[3%] top-[78%] w-9 [animation-delay:-5s]" petal="var(--color-sage)" />
        <Sprig className="-left-2 bottom-[18%] hidden w-20 [--r:12deg] lg:block" />

        {/* ---------- Showcase stage (square, polar-positioned) ---------- */}
        <div
          className="absolute aspect-square [--s:min(125vw,63svh)] lg:[--s:min(108vh,70vw)]
                     left-[calc(50%-var(--s)/2)] top-[calc(100%-var(--s)*0.84)]
                     lg:left-[calc(77%-var(--s)/2)] lg:top-[calc(53%-var(--s)/2)]"
          style={{ width: 'var(--s)' }}
        >
          {/* blob backdrop, tinted by the active accent */}
          <div
            className="absolute rounded-full transition-colors duration-700"
            style={{
              inset: `${50 - BLOB_R}%`,
              background: `color-mix(in oklab, ${item.accentColor} 22%, var(--color-antique))`,
            }}
          />

          {/* dashed orbit arc */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <circle
              cx="50"
              cy="50"
              r={ARC_R}
              fill="none"
              stroke="var(--color-espresso)"
              strokeOpacity="0.28"
              strokeWidth="1.25"
              strokeDasharray="5 7"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* floating leaf accents */}
          <Leaf className="left-[22%] top-[14%] w-[9%] blur-[1px] [--r:-25deg]" />
          <Leaf className="right-[18%] top-[22%] w-[6%] blur-[2px] [--r:40deg] [animation-delay:-2s]" />
          <Leaf className="bottom-[16%] left-[30%] w-[7%] blur-[1.5px] [--r:140deg] [animation-delay:-4s]" />

          {/* spinning sticker on the plate's top-right (desktop only: on mobile the thumbs orbit there) */}
          <Badge
            text="MADE FRESH • SERVED WARM •"
            bg="bg-cream"
            className="absolute left-[70%] top-[13%] z-10 hidden aspect-square w-[15%] text-espresso lg:grid"
          />

          {/* main focal plate: all stacked, active one in front; others rotated away = orbit feel */}
          <div
            className="absolute"
            style={{ inset: `${50 - PLATE_D / 2}%` }}
          >
            {PLATES.map((p, i) => {
              const d = i - active
              return (
                <img
                  key={p.id}
                  src={p.plateImage}
                  alt={i === active ? p.title : ''}
                  aria-hidden={i !== active}
                  draggable="false"
                  className="absolute inset-0 h-full w-full rounded-full object-cover shadow-[0_30px_60px_-20px_rgba(59,36,20,0.45)]
                             transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    opacity: d === 0 ? 1 : 0,
                    transform: d === 0 ? 'none' : `rotate(${d > 0 ? 70 : -70}deg) scale(0.82)`,
                  }}
                />
              )
            })}
          </div>

          {/* orbiting thumbnails: angle follows the smoothed scroll position */}
          {PLATES.map((p, i) => {
            const off = i - pos
            const a = ((baseAngle - off * ARC_STEP_DEG) * Math.PI) / 180 // upcoming plates rise from below
            const isActive = i === active
            const fade = clamp(2.4 - Math.abs(off), 0, 1)
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${p.title}`}
                aria-current={isActive}
                tabIndex={fade > 0 ? 0 : -1}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
                style={{
                  width: `${THUMB_D}%`,
                  left: `${50 + ARC_R * Math.cos(a)}%`,
                  top: `${50 + ARC_R * Math.sin(a)}%`,
                  opacity: fade,
                  pointerEvents: fade > 0.3 ? 'auto' : 'none',
                }}
              >
                <img
                  src={p.thumbImage}
                  alt=""
                  draggable="false"
                  className="aspect-square w-full rounded-full object-cover transition-[transform,box-shadow] duration-500"
                  style={{
                    transform: `scale(${isActive ? 1.18 : 0.92})`,
                    boxShadow: isActive
                      ? `0 0 0 3px var(--color-cream), 0 0 0 5px ${p.accentColor}, 0 14px 28px -10px rgba(59,36,20,.5)`
                      : '0 0 0 3px var(--color-cream), 0 8px 18px -10px rgba(59,36,20,.4)',
                  }}
                />
              </button>
            )
          })}
        </div>

        {/* ---------- Nav ---------- */}
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10 lg:py-6">
          <a href="#" className="block">
            {/* logo-mark.png = logo.jpg with the beige bg made transparent and cropped to the wordmark */}
            <img src="/logo-mark.png" alt="Silsila — Curated Living | Coffee" className="h-11 w-auto lg:h-14" />
          </a>
          <nav className="hidden gap-9 text-sm tracking-wide text-espresso/80 md:flex" aria-label="Main">
            {['Menu', 'Story', 'Coffee', 'Visit'].map((l, i) => (
              <a key={l} href={`#${l.toLowerCase()}`} className={`hover:text-espresso ${i === 0 ? 'font-medium text-espresso' : ''}`}>
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Search" className="rounded-full p-2 hover:bg-espresso/5">
              <SearchIcon />
            </button>
            <button type="button" aria-label={`Cart, ${cart} items`} className="relative rounded-full p-2 hover:bg-espresso/5">
              <BagIcon />
              {cart > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-espresso px-1 text-[10px] text-cream">
                  {cart}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* ---------- Content column ---------- */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-md pt-1 lg:pt-[9vh]" aria-live="polite">
            <div key={item.id} className="animate-fade-up">
              {/* reserves 2 lines on desktop so 1- and 2-line titles don't shift the controls */}
              <h1 className="flex items-end font-display text-[2.1rem] font-bold leading-[1.02] lg:min-h-[2.1em] lg:text-[4rem]">
                {item.title}
              </h1>
              <p className="mt-1 text-xl font-medium lg:mt-3 lg:text-2xl" style={{ color: item.accentColor }}>
                {rupee(item.price)}
              </p>
              <p className="mt-2 line-clamp-3 min-h-[4.5em] text-sm leading-normal text-espresso/75 lg:mt-4 lg:text-base">
                {item.description}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-3 lg:mt-7">
              <div className="flex items-center rounded-full border border-espresso/20 bg-cream">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full text-lg hover:bg-espresso/5"
                >
                  −
                </button>
                <span className="w-6 text-center tabular-nums" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="grid h-10 w-10 place-items-center rounded-full text-lg hover:bg-espresso/5"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => setCart((c) => c + qty)}
                className="h-10 rounded-full px-6 text-sm font-medium tracking-wide text-cream transition-[background-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: item.accentColor,
                  boxShadow: `0 10px 26px -8px ${item.accentColor}`,
                }}
              >
                Add to order
              </button>
            </div>

            <div className="mt-4 flex items-center gap-6 text-sm lg:mt-14">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                className="text-espresso/80 hover:text-espresso disabled:opacity-30"
              >
                ← Previous
              </button>
              <span className="tabular-nums text-espresso/50">
                {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                disabled={active === N - 1}
                className="text-espresso/80 hover:text-espresso disabled:opacity-30"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-8 z-10 mx-auto hidden max-w-7xl items-end gap-10 px-10 lg:flex">
          <p className="text-xs leading-relaxed tracking-[0.2em] text-espresso/55">
            SLOW MORNINGS, GOOD COFFEE
            <br />& PLATES WORTH LINGERING OVER
          </p>
          <div className="animate-sway flex items-center gap-1 text-sage-deep [--r:-4deg]">
            <p className="font-hand text-2xl">keep scrolling for more plates</p>
            <Arrow className="w-10 rotate-12" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Leaf({ className }) {
  return (
    <svg viewBox="0 0 40 60" aria-hidden className={`animate-float pointer-events-none absolute ${className}`}>
      <path d="M20 2C34 16 36 40 20 58 4 40 6 16 20 2Z" fill="var(--color-sage)" />
      <path d="M20 8v46" stroke="var(--color-sage-deep)" strokeWidth="1.2" fill="none" opacity=".6" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 8h14l-1 12H6L5 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}
