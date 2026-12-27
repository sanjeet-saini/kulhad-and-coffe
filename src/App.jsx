import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import gsap from 'gsap'
import { BRAND, FLAVOURS, img } from './data'
import { reducedMotion, useBag, usePreload } from './hooks'
import Hero, { themeVars } from './components/Hero'
import Menu from './components/Menu'
import Bag from './components/Bag'

export default function App() {
  const loaded = usePreload()
  return loaded < 1 ? <Loader part={loaded} /> : <Shop />
}

function Loader({ part }) {
  return (
    <div className="grid min-h-svh place-content-center justify-items-center gap-5 bg-[#7a3a1a] text-cream">
      <img src={img('logo')} alt="" className="size-32" />
      <p className="font-display text-3xl">{BRAND}</p>
      <div className="h-2.5 w-56 overflow-hidden rounded-full bg-black/25" role="progressbar" aria-label="Loading" aria-valuenow={Math.round(part * 100)}>
        <div className="h-full origin-left bg-[#ffd9a3] transition-transform" style={{ transform: `scaleX(${part})` }} />
      </div>
    </div>
  )
}

function Shop() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const [note, setNote] = useState('')
  const bag = useBag()
  const pour = useRef(null)
  const badge = useRef(null)
  const now = useRef({ index: 0, target: 0, busy: false, next: null })
  const flavour = FLAVOURS[index]

  const goTo = useCallback(async (to) => {
    const s = now.current
    if (s.busy) { s.next = to; return }          // remember only the last tap made during a pour
    if (to === s.index) return
    const swap = () => { s.index = to; flushSync(() => setIndex(to)) }
    if (reducedMotion()) return swap()
    s.busy = true
    s.target = to
    await pour.current.pour(FLAVOURS[to].liquid, swap)
    s.busy = false
    const next = s.next
    s.next = null
    if (next !== null) goTo(next)
  }, [])

  const step = useCallback((dir) => {
    const s = now.current, from = s.next ?? (s.busy ? s.target : s.index)
    goTo((from + dir + FLAVOURS.length) % FLAVOURS.length)
  }, [goTo])

  useEffect(() => {
    const key = (e) => {
      if (open || scrollY > innerHeight / 2 || e.target.matches('input')) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const scroll = () => setPast(document.getElementById('menu').getBoundingClientRect().top < 70)
    addEventListener('keydown', key)
    addEventListener('scroll', scroll, { passive: true })
    return () => { removeEventListener('keydown', key); removeEventListener('scroll', scroll) }
  }, [open, step])

  const add = (f, size, qty) => {
    bag.add(f.id, size, qty)
    setNote(`${qty} ${f.name} added to your bag`)
    if (!reducedMotion()) gsap.fromTo(badge.current, { scale: 1.7 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, .45)', overwrite: true })
  }
  const show = (i) => { document.getElementById('coffees').scrollIntoView(); goTo(i) }

  return (
    <>
      <header style={themeVars(flavour.theme)} className={`fixed inset-x-0 top-0 z-40 transition-colors ${past ? 'bg-cream text-roast shadow-sm shadow-roast/10' : 'text-(--ink)'}`}>
        <div className="mx-auto flex h-18 max-w-[1560px] items-center justify-between px-5 min-[900px]:px-10">
          <a href="#coffees" className="flex items-center gap-2.5 font-display text-lg min-[900px]:text-xl">
            <img src={img('logo')} alt="" className="size-12 min-[900px]:size-14" />
            {BRAND}
          </a>
          <nav className="hidden gap-8 font-semibold min-[600px]:flex">
            {[['#coffees', 'Coffees', !past], ['#menu', 'Menu', past]].map(([href, text, on]) => (
              <a key={href} href={href} className={`border-b-2 py-2 ${on ? 'border-current' : 'border-transparent'}`}>{text}</a>
            ))}
          </nav>
          <button data-testid="bag" onClick={() => setOpen(true)} className="flex h-11 items-center gap-2.5 rounded-full bg-current/12 pl-5 pr-2 font-bold" aria-label={`Open bag, ${bag.count} items`}>
            Bag
            <span ref={badge} data-testid="count" className={`grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-sm tabular-nums ${past ? 'bg-roast text-cream' : 'bg-(--ink) text-(--bg2)'}`}>{bag.count}</span>
          </button>
        </div>
      </header>

      <main>
        <Hero flavour={flavour} goTo={goTo} step={step} pourRef={pour} onAdd={add} />
        <Menu hero={flavour} onAdd={add} onShow={show} />
      </main>

      <footer className="relative overflow-hidden bg-roast text-cream">
        <img src={img('ring-pearl')} alt="" loading="lazy" className="absolute -right-24 top-1/2 w-[520px] max-w-none -translate-y-1/2 -rotate-12 opacity-90 max-[900px]:opacity-25" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-16 min-[900px]:px-10">
          <p className="max-w-[14ch] font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]">Cold glass, slow pour.</p>
          <button onClick={() => setOpen(true)} className="mt-6 h-12 rounded-full bg-[#ffd9a3] px-6 font-bold text-roast">Open your bag</button>
          <p className="mt-10 text-sm">{BRAND} is a demo shop. Names and prices are samples, and no payment is taken.</p>
        </div>
      </footer>

      <Bag open={open} onClose={() => setOpen(false)} bag={bag} />
      <p className="sr-only" role="status">{note}</p>
    </>
  )
}
