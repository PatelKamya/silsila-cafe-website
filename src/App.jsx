import { useEffect } from 'react'
import HeroShowcase from './HeroShowcase.jsx'
import { Arrow, Badge, Daisy, Eyebrow, Scallop, Sprig, Squiggle } from './Decor.jsx'

const MENU = [
  { img: '/photos/turkish-eggs.png', title: 'Turkish Eggs', note: 'Poached eggs, whipped yoghurt, chilli butter', price: 380 },
  { img: '/photos/avocado-toast.png', title: 'Avocado Feta Toast', note: 'Dark sourdough, feta, cherry tomatoes', price: 360 },
  { img: '/photos/mango-toast.png', title: 'Mango Ricotta Toast', note: 'Whipped ricotta, fresh mango, chilli honey', price: 340 },
  { img: '/photos/mango-bowl.png', title: 'Mango Sunrise Bowl', note: 'Alphonso base, house muesli, pomegranate', price: 400 },
  { img: '/photos/cheesecake.png', title: 'Mango Cheesecake', note: 'Baked cheesecake, mango, mint', price: 320 },
  { img: '/photos/tiramisu.png', title: 'Tiramisu Iced Latte', note: 'Espresso, mascarpone cream, cocoa', price: 310 },
]
const TILE_BG = ['bg-rodeo/60', 'bg-sage/60', 'bg-antique']

const DRINKS = [
  ['Espresso Orange Tonic', 'Espresso over tonic & fresh orange', 280],
  ['Tiramisu Iced Latte', 'Mascarpone cream, cocoa dust', 310],
  ['Spanish Latte', 'Condensed milk, double shot', 260],
  ['Pour Over', 'Single origin, ask for today’s bean', 240],
]

const GALLERY = [
  ['/photos/mango-closeup.png', 'mango season'],
  ['/photos/acai-cafe.png', 'the counter, 9am'],
  ['/photos/orange-tonic.png', 'golden hour tonic'],
  ['/photos/cheesecake.png', 'a slice of sunshine'],
]
const TILT = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3']

// ponytail: placeholder contact details, swap in the real ones
const ADDRESS = ['Silsila Café, Your Street Address', 'City, State 000000']
const HOURS = [
  ['Mon – Fri', '8:00 am – 10:00 pm'],
  ['Sat – Sun', '8:00 am – 11:00 pm'],
]
const LINKS = ['Menu', 'Story', 'Coffee', 'Gallery', 'Visit']

export default function App() {
  // scroll reveal: add .is-in to every .reveal once it enters the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main className="overflow-x-clip">
      <HeroShowcase />

      {/* ---------- Story ---------- */}
      <section id="story" className="relative overflow-hidden bg-antique px-5 py-24 lg:px-10 lg:py-32">
        <Scallop className="top-0" />
        <Scallop className="bottom-0 rotate-180" />

        <Daisy className="left-[3%] top-[12%] w-10 lg:w-14" />
        <Daisy className="right-[6%] top-[8%] w-8 [animation-delay:-3s]" petal="var(--color-rodeo)" />
        <Daisy className="bottom-[10%] right-[40%] hidden w-9 [animation-delay:-5s] lg:block" />
        <Sprig className="bottom-[6%] left-[1%] w-16 lg:w-24" />
        <Sprig className="right-[2%] top-[45%] hidden w-16 [--r:200deg] [animation-delay:-2s] lg:block" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* arched photo collage */}
          <div className="reveal relative mx-auto w-full max-w-md lg:max-w-[30rem]">
            <div className="absolute inset-0 -rotate-6 translate-x-4 rounded-t-full rounded-b-[2rem] bg-sage/60" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[10px] border-cream shadow-[0_30px_60px_-25px_rgba(59,36,20,0.5)]">
              <img src="/photos/acai-cafe.png" alt="Açaí bowls on the counter at Silsila" className="h-full w-full scale-105 object-cover" />
            </div>

            <Badge text="SLOW MORNINGS • GOOD COFFEE •" className="absolute -right-4 -top-4 h-28 w-28 text-espresso lg:-right-8 lg:h-32 lg:w-32" />

            <div className="animate-float absolute -bottom-6 -right-2 flex items-center gap-3 rounded-2xl bg-cream p-2.5 pr-5 shadow-xl [--r:-3deg] lg:-right-10">
              <img src="/photos/mango-bowl.png" alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div>
                <p className="text-[10px] tracking-[0.2em] text-sage-deep">GUEST FAVOURITE</p>
                <p className="font-display text-lg font-semibold leading-tight">Mango Sunrise Bowl</p>
              </div>
            </div>

            <Note className="-left-4 bottom-24 hidden sm:block lg:-left-12">made fresh,<br />every morning ♡</Note>
          </div>

          {/* text */}
          <div className="relative">
            <p className="animate-sway absolute -top-10 right-0 font-hand text-2xl text-rodeo [--r:6deg] lg:-top-6 lg:text-3xl">
              pull up a chair!
            </p>
            <div className="reveal" style={{ '--d': '100ms' }}>
              <Eyebrow>Our story</Eyebrow>
            </div>
            <h2 className="reveal mt-3 font-display text-4xl font-bold leading-[1.05] lg:text-6xl" style={{ '--d': '200ms' }}>
              A little corner for{' '}
              <span className="relative inline-block italic text-sage-deep">
                slow mornings
                <Squiggle />
              </span>
            </h2>
            <p className="reveal mt-8 leading-relaxed text-espresso/75" style={{ '--d': '300ms' }}>
              Silsila means a chain, a continuation. We started with a simple idea: good coffee, honest plates and a
              room you don't want to leave. Everything is made in-house, from the muesli in our bowls to the
              sourdough under your eggs.
            </p>
            <p className="reveal mt-4 leading-relaxed text-espresso/75" style={{ '--d': '400ms' }}>
              Pull up a chair, stay a while. The next cup is on its way.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-3 lg:gap-5">
              {[
                ['100%', 'In-house bakes', 'bg-rodeo/70'],
                ['12+', 'Signature plates', 'bg-sage/70'],
                ['Daily', 'Fresh roasts', 'bg-cream'],
              ].map(([n, l, bg], i) => (
                <div key={l} className="reveal" style={{ '--d': `${500 + i * 120}ms` }}>
                  <div className={`rounded-t-full rounded-b-2xl px-3 pb-5 pt-10 text-center shadow-sm transition-transform duration-500 hover:-translate-y-2 hover:-rotate-2 ${bg}`}>
                    <p className="font-display text-3xl font-bold lg:text-4xl">{n}</p>
                    <p className="mt-1 text-xs tracking-wide text-espresso/70">{l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Menu ---------- */}
      <section id="menu" className="relative px-5 py-24 lg:px-10 lg:py-32">
        <Daisy className="left-[6%] top-[6%] w-10" petal="var(--color-rodeo)" />
        <Daisy className="right-[8%] top-[14%] w-12 [animation-delay:-4s]" />
        <Sprig className="right-[1%] top-[55%] hidden w-20 [--r:-160deg] lg:block" />
        <Sprig className="bottom-[4%] left-[1%] w-16 [animation-delay:-3s]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="reveal relative text-center">
            <Eyebrow>The menu</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-bold lg:text-6xl">
              Plates worth{' '}
              <span className="relative inline-block italic text-sage-deep">
                lingering
                <Squiggle />
              </span>{' '}
              over
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-espresso/70">Made slowly, plated with care. Here are a few we can't stop making.</p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map((m, i) => (
              <article key={m.title} className="reveal" style={{ '--d': `${(i % 3) * 120}ms` }}>
                <div className="group relative transition-transform duration-500 hover:-translate-y-2 hover:rotate-1">
                  <div className={`rounded-t-full rounded-b-[2rem] p-3 ${TILE_BG[i % 3]}`}>
                    <div className="aspect-square overflow-hidden rounded-t-full rounded-b-[1.5rem]">
                      <img src={m.img} alt={m.title} loading="lazy" className="h-full w-full scale-105 object-cover transition-transform duration-700 group-hover:scale-115" />
                    </div>
                  </div>
                  {i === 0 && (
                    <span className="animate-sway absolute -right-2 top-10 rounded-full bg-espresso px-4 py-1.5 font-hand text-xl text-cream shadow-lg [--r:8deg]">
                      chef's pick!
                    </span>
                  )}
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-cream px-5 py-1.5 font-medium text-espresso shadow-md">
                    ₹{m.price}
                  </span>
                </div>
                <h3 className="mt-8 text-center font-display text-2xl font-semibold">{m.title}</h3>
                <p className="mt-1 text-center text-sm text-espresso/65">{m.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Coffee ---------- */}
      <section id="coffee" className="relative bg-espresso px-5 py-28 text-cream lg:px-10 lg:py-36">
        <Scallop className="top-0" />
        <Scallop className="bottom-0 rotate-180" />
        <Daisy className="left-[4%] top-[14%] w-10 opacity-80" petal="var(--color-rodeo)" />
        <Daisy className="bottom-[12%] right-[46%] hidden w-8 opacity-70 [animation-delay:-4s] lg:block" />
        <Daisy className="right-[4%] top-[10%] w-9 opacity-80 [animation-delay:-2s]" petal="var(--color-sage)" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="reveal relative mx-auto w-full max-w-md lg:order-2 lg:max-w-[28rem]">
            <div className="absolute inset-0 rotate-6 -translate-x-3 rounded-t-full rounded-b-[2rem] bg-rodeo/40" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[10px] border-cream/90">
              <img src="/photos/orange-tonic.png" alt="Espresso orange tonic in the afternoon sun" className="h-full w-full scale-105 object-cover" />
            </div>
            <Badge text="POURED WITH LOVE • EVERY DAY •" bg="bg-sage" className="absolute -left-6 -top-2 h-28 w-28 text-espresso lg:h-32 lg:w-32" />
            <div className="animate-sway absolute -bottom-10 right-2 flex items-end gap-1 text-rodeo [--r:-6deg]">
              <Arrow className="w-12 -scale-x-100 -rotate-90" />
              <p className="font-hand text-3xl leading-none">try the tonic!</p>
            </div>
          </div>

          <div>
            <div className="reveal">
              <Eyebrow className="text-rodeo">The coffee bar</Eyebrow>
            </div>
            <h2 className="reveal mt-3 font-display text-4xl font-bold leading-tight lg:text-6xl" style={{ '--d': '120ms' }}>
              Brewed with{' '}
              <span className="relative inline-block italic text-rodeo">
                patience
                <Squiggle className="text-sage" />
              </span>
            </h2>
            <p className="reveal mt-6 leading-relaxed text-cream/75" style={{ '--d': '240ms' }}>
              From a straight espresso to the tiramisu iced latte everyone keeps talking about, every cup is pulled to
              order.
            </p>
            <ul className="mt-10 space-y-5">
              {DRINKS.map(([n, d, p], i) => (
                <li key={n} className="reveal" style={{ '--d': `${300 + i * 100}ms` }}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl font-semibold">{n}</span>
                    <span className="flex-1 border-b-2 border-dotted border-cream/25" aria-hidden />
                    <span className="text-rodeo">₹{p}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-cream/55">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Gallery (polaroids) ---------- */}
      <section id="gallery" className="relative px-5 py-24 lg:px-10 lg:py-32">
        <Daisy className="right-[10%] top-[10%] w-10" petal="var(--color-rodeo)" />
        <Sprig className="bottom-[8%] right-[2%] w-16 [--r:20deg]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>@silsila</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold lg:text-6xl">
                From our{' '}
                <span className="relative inline-block italic text-sage-deep">
                  table
                  <Squiggle />
                </span>
              </h2>
            </div>
            <a href="#" className="rounded-full border border-espresso/25 px-5 py-2.5 text-sm hover:bg-espresso hover:text-cream transition-colors">
              Follow on Instagram →
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            {GALLERY.map(([src, cap], i) => (
              <div key={src} className="reveal" style={{ '--d': `${i * 120}ms` }}>
                <figure className={`relative bg-white p-3 pb-2 shadow-[0_18px_40px_-18px_rgba(59,36,20,0.45)] transition-transform duration-500 hover:z-10 hover:rotate-0 hover:scale-105 ${TILT[i]}`}>
                  <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-sage/50" aria-hidden />
                  <div className="aspect-square overflow-hidden">
                    <img src={src} alt={cap} loading="lazy" className="h-full w-full scale-105 object-cover" />
                  </div>
                  <figcaption className="py-2 text-center font-hand text-2xl text-espresso/80">{cap}</figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Visit ---------- */}
      <section id="visit" className="px-5 pb-28 lg:px-10 lg:pb-36">
        <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-sage/45 p-8 lg:p-16">
          <Daisy className="right-[45%] top-[8%] w-10" />
          <Daisy className="bottom-[6%] left-[40%] w-8 [animation-delay:-3s]" petal="var(--color-rodeo)" />
          <Sprig className="-bottom-2 -left-2 w-20 [--r:15deg]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow className="text-espresso/70">Visit us</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold lg:text-6xl">
                Come say{' '}
                <span className="relative inline-block italic">
                  hello
                  <Squiggle className="text-cream" />
                </span>
              </h2>
              <p className="mt-6 leading-relaxed text-espresso/80">
                {ADDRESS[0]}
                <br />
                {ADDRESS[1]}
              </p>
              <dl className="mt-8 space-y-3">
                {HOURS.map(([d, h]) => (
                  <div key={d} className="flex items-baseline gap-3">
                    <dt className="font-medium">{d}</dt>
                    <span className="flex-1 border-b-2 border-dotted border-espresso/20" aria-hidden />
                    <dd className="text-espresso/75">{h}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="tel:+910000000000" className="rounded-full bg-espresso px-6 py-3 text-sm font-medium text-cream shadow-lg transition-transform hover:-translate-y-0.5 hover:-rotate-1">
                  Reserve a table
                </a>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="rounded-full bg-cream px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:rotate-1">
                  Get directions
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[10px] border-cream shadow-xl">
                <img src="/photos/mango-closeup.png" alt="Mango bowl close-up" loading="lazy" className="h-full w-full scale-105 object-cover" />
              </div>
              <Note className="-left-6 bottom-10">see you<br />soon ♡</Note>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="relative overflow-hidden bg-espresso px-5 pb-10 pt-28 text-cream lg:px-10">
        <Scallop className="top-0" />
        <Daisy className="left-[5%] top-[22%] w-10 opacity-70" petal="var(--color-rodeo)" />
        <Daisy className="bottom-[30%] right-[45%] w-8 opacity-50 [animation-delay:-4s]" petal="var(--color-sage)" />
        <Badge text="SLOW MORNINGS • GOOD COFFEE •" bg="bg-rodeo" className="absolute right-[5%] top-24 hidden h-32 w-32 text-espresso lg:grid" />

        <div className="relative mx-auto max-w-7xl">
          <div className="reveal text-center">
            <p className="font-hand text-3xl text-rodeo">psst, the kettle's on</p>
            <h2 className="mx-auto mt-2 max-w-4xl font-display text-4xl font-bold leading-tight lg:text-6xl">
              Come for coffee,{' '}
              <span className="relative inline-block italic text-rodeo">
                stay
                <Squiggle className="text-sage" />
              </span>{' '}
              for the company
            </h2>
            <a href="#visit" className="mt-8 inline-block rounded-full bg-cream px-7 py-3 text-sm font-medium text-espresso transition-transform hover:-translate-y-0.5 hover:-rotate-1">
              Plan your visit
            </a>
          </div>

          <div className="mt-20 grid gap-10 border-t border-cream/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              {/* brightness-0 invert turns the brown transparent logo cream */}
              <img src="/logo-mark.png" alt="Silsila — Curated Living | Coffee" className="h-14 w-auto brightness-0 invert opacity-90" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">Slow mornings, good coffee & plates worth lingering over.</p>
            </div>
            <FooterCol title="Explore">
              {LINKS.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="block w-fit hover:text-rodeo">{l}</a>
              ))}
            </FooterCol>
            <FooterCol title="Find us">
              <p>{ADDRESS[0]}</p>
              <p>{ADDRESS[1]}</p>
              <a href="tel:+910000000000" className="block w-fit hover:text-rodeo">+91 00000 00000</a>
            </FooterCol>
            <FooterCol title="Hours">
              {HOURS.map(([d, h]) => (
                <p key={d}>
                  {d}
                  <br />
                  <span className="text-cream/50">{h}</span>
                </p>
              ))}
              <a href="#" className="block w-fit pt-2 hover:text-rodeo">Instagram ↗</a>
            </FooterCol>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row">
            <p>© {new Date().getFullYear()} Silsila. All rights reserved.</p>
            <p className="flex items-center gap-1.5">made with <Daisy still className="w-4" petal="var(--color-rodeo)" /> & lots of coffee</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

// Taped paper note with handwriting, gently swaying. Position with className.
function Note({ className = '', children }) {
  return (
    <div className={`animate-sway absolute rounded-md bg-cream px-5 pb-3 pt-4 shadow-lg [--r:-8deg] ${className}`}>
      <span className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 rotate-3 bg-rodeo/60" aria-hidden />
      <p className="font-hand text-3xl leading-none text-sage-deep">{children}</p>
    </div>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <p className="font-hand text-2xl text-rodeo">{title}</p>
      <div className="mt-3 space-y-2 text-sm text-cream/75">{children}</div>
    </div>
  )
}
