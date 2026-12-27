import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FLAVOURS, img, rupees } from '../data'
import { reducedMotion } from '../hooks'
import { Arrow, themeVars } from './Hero'

gsap.registerPlugin(ScrollTrigger)

// Drips: x centre, half width, length, across a 1440 wide strip
const DRIPS = [[60, 62, 88], [205, 48, 176], [350, 60, 70], [500, 44, 138], [655, 66, 214], [815, 52, 84], [960, 46, 160], [1110, 64, 104], [1255, 44, 196], [1395, 60, 78]]
const dripPath = () => {
  let d = 'M0 0H1440V34'
  for (const [x, w, l] of [...DRIPS].reverse()) {
    d += `C${x + w * 0.95} 34 ${x + w * 0.62} ${l * 0.45} ${x + w * 0.55} ${l - w * 0.4}`
      + `C${x + w * 0.5} ${l + w * 0.32} ${x - w * 0.5} ${l + w * 0.32} ${x - w * 0.55} ${l - w * 0.4}`
      + `C${x - w * 0.62} ${l * 0.45} ${x - w * 0.95} 34 ${x - w * 1.12} 34`
  }
  return d + 'L0 34Z'
}

export default function Menu({ hero, onAdd, onShow }) {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    if (reducedMotion()) return
    gsap.from('.drips', { scaleY: 0.18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 25%', scrub: 0.6 } })
    gsap.from('.card', { x: 180, duration: 1, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: track.current, start: 'top 85%' } })
  }, { scope: root })

  const slide = (dir) => track.current.scrollBy({ left: dir * (track.current.querySelector('.card').offsetWidth + 24), behavior: reducedMotion() ? 'auto' : 'smooth' })

  return (
    <section id="menu" ref={root} className="relative overflow-x-clip bg-cream pb-20 pt-52 min-[900px]:pt-64">
      <svg className="drips absolute inset-x-0 -top-px h-[170px] w-full origin-top min-[900px]:h-[230px]" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style={{ filter: 'drop-shadow(0 7px 5px rgb(58 22 7 / .2))' }}>
        <path d={dripPath()} fill={hero.theme.edge} />
        {DRIPS.map(([x, w, l]) => (
          <path key={x} d={`M${x - w * 0.27} ${l * 0.5}V${l - w * 0.42}`} stroke="#fff" strokeOpacity=".5" strokeWidth="7" strokeLinecap="round" />
        ))}
      </svg>

      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-4 px-5 min-[900px]:px-10">
        <div>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]">Pick your glass</h2>
          <p className="mt-3 max-w-[44ch]">Four coffees, all poured over ice. Add adds a medium, 450 ml. You can change the size at the top.</p>
        </div>
        <div className="flex gap-1"><Arrow label="Slide cards left" d="M15 5l-7 7 7 7" onClick={() => slide(-1)} /><Arrow label="Slide cards right" d="M9 5l7 7-7 7" onClick={() => slide(1)} /></div>
      </div>

      {/* The tall top padding is room for the straws, a scroller would clip them otherwise */}
      <div ref={track} className="cards mt-2 flex gap-6 overflow-x-auto px-5 pb-10 pt-20 [scroll-padding-inline:20px] min-[900px]:px-[max(40px,calc(50vw-620px))] min-[900px]:[scroll-padding-inline:max(40px,calc(50vw-620px))]">
        {FLAVOURS.map((f) => (
          <article key={f.id} style={{ ...themeVars(f.theme), background: `radial-gradient(90% 60% at 50% 40%, ${f.theme.bg1}, ${f.theme.bg2})` }}
            className="card relative h-[480px] w-[min(78vw,360px)] shrink-0 snap-start rounded-[36px] text-(--ink) shadow-xl shadow-roast/15">
            <div className="absolute inset-x-0 top-6 overflow-hidden text-center font-display leading-none text-(--word1) opacity-60" style={{ fontSize: `min(${80 / f.word.length}vw, ${350 / f.word.length}px)` }} aria-hidden="true">{f.word}</div>
            <button onClick={() => onShow(FLAVOURS.indexOf(f))} aria-label={`Pour ${f.name} at the top of the page`} className="group absolute inset-x-0 -top-16 mx-auto block h-[440px] w-fit">
              <img src={img(`glass-${f.id}`)} alt="" loading="lazy" className="h-full w-auto max-w-none transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-2" />
            </button>
            <img src={img(f.items[0].src)} alt="" className="pointer-events-none absolute left-3 top-20 w-[88px] -rotate-12" />
            <img src={img(f.items[1].src)} alt="" className="pointer-events-none absolute right-3 top-60 w-[80px] rotate-45" />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-xl leading-tight">{f.name}</h3>
                <p className="mt-1 font-bold tabular-nums">{rupees(f.price)}</p>
              </div>
              <button data-testid={`card-add-${f.id}`} onClick={() => onAdd(f, 'medium', 1)} aria-label={`Add ${f.name}, medium`}
                className="h-12 shrink-0 rounded-full bg-(--btn) px-5 font-bold text-(--btnInk) transition-transform active:scale-95">Add +</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
