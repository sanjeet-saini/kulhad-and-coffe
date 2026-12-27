import { useState } from 'react'
import { FLAVOURS, SIZES, priceOf, rupees } from '../data'
import Pour from './Pour'
import Stage from './Stage'
import Stepper from './Stepper'

export const themeVars = (t) => Object.fromEntries(Object.entries(t).map(([k, v]) => [`--${k}`, v]))

export default function Hero({ flavour, goTo, step, pourRef, onAdd }) {
  const [size, setSize] = useState('medium')
  const [qty, setQty] = useState(1)
  const index = FLAVOURS.indexOf(flavour)

  return (
    <section id="coffees" aria-label="Choose a flavour" style={themeVars(flavour.theme)}
      className="hero relative isolate flex min-h-svh flex-col overflow-hidden pt-16 min-[900px]:h-svh min-[900px]:min-h-[600px] min-[900px]:pt-0">
      <div className="hero-foot absolute inset-x-0 bottom-0 -z-10 h-1/3" />

      <div className="min-[900px]:absolute min-[900px]:inset-0 min-[900px]:top-4">
        <Stage flavour={flavour} onSwipe={step} />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto grid w-full max-w-[1560px] flex-1 content-end gap-2.5 px-5 pb-5 *:pointer-events-auto min-[900px]:gap-4 min-[900px]:grid-cols-[minmax(0,330px)_1fr_minmax(0,330px)] min-[900px]:items-end min-[900px]:px-10 min-[900px]:pb-10">
        <div className="order-2 min-[900px]:order-1">
          <h1 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.08]" aria-live="polite">{flavour.name}</h1>
          <p className="mt-2 max-w-[36ch] min-[900px]:max-w-[30ch] text-[15px] leading-snug min-[900px]:text-base">{flavour.about}</p>
          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            {flavour.parts.map((p) => (
              <li key={p} className="flex items-center gap-2"><i className="size-1.5 rounded-full bg-current" />{p}</li>
            ))}
          </ul>
        </div>

        <div className="order-1 flex items-center justify-center gap-1 min-[900px]:order-2">
          <Arrow label="Previous flavour" onClick={() => step(-1)} d="M15 5l-7 7 7 7" />
          {FLAVOURS.map((f, i) => (
            <button key={f.id} onClick={() => goTo(i)} aria-label={f.name} aria-current={i === index} className="grid size-11 place-items-center rounded-full">
              <i className={`rounded-full border-2 border-(--ink) transition-all duration-300 ${i === index ? 'size-6' : 'size-3.5'}`} style={{ background: f.liquid[1] }} />
            </button>
          ))}
          <Arrow label="Next flavour" onClick={() => step(1)} d="M9 5l7 7-7 7" />
        </div>

        <div className="order-3 min-[900px]:justify-self-end">
          <fieldset className="grid grid-cols-3 gap-2 min-[900px]:w-[310px]">
            <legend className="sr-only">Size</legend>
            {SIZES.map((s) => (
              <label key={s.id} className="cursor-pointer rounded-2xl border-2 border-(--ink)/25 px-3 py-2 has-checked:border-(--ink) has-checked:bg-(--ink)/10 has-focus-visible:outline-3">
                <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
                <span className="block text-[15px] font-bold leading-tight">{s.name}</span>
                <span className="text-[13px]">{s.ml} ml</span>
              </label>
            ))}
          </fieldset>
          <div className="mt-3 flex gap-3">
            <Stepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} label={flavour.name} />
            <button data-testid="hero-add" onClick={() => { onAdd(flavour, size, qty); setQty(1) }}
              className="flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--btn) px-5 font-bold text-(--btnInk) shadow-lg shadow-black/15 transition-transform active:scale-95">
              Add <span className="tabular-nums">{rupees(priceOf(flavour.id, size) * qty)}</span>
            </button>
          </div>
        </div>
      </div>
      <Pour ref={pourRef} />
    </section>
  )
}

export const Arrow = ({ label, d, ...rest }) => (
  <button aria-label={label} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-black/10" {...rest}>
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  </button>
)
