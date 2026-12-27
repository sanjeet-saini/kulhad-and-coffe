import { useEffect, useRef, useState } from 'react'
import { FLAVOURS, SIZES, img, priceOf, rupees } from '../data'
import Stepper from './Stepper'

export default function Bag({ open, onClose, bag }) {
  const ref = useRef(null)
  const [placed, setPlaced] = useState(false)
  useEffect(() => {
    if (open) { setPlaced(false); ref.current.showModal() } else ref.current.close()
  }, [open])

  return (
    <dialog ref={ref} className="bag bg-cream text-roast" aria-labelledby="bag-title" onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="flex h-full flex-col p-6">
        <header className="flex items-center justify-between">
          <h2 id="bag-title" className="font-display text-3xl">Your bag</h2>
          <button onClick={onClose} aria-label="Close bag" className="grid size-11 place-items-center rounded-full text-2xl hover:bg-roast/10">×</button>
        </header>

        {bag.lines.length === 0 ? (
          <div className="grid flex-1 place-content-center justify-items-center gap-4 text-center">
            <img src={img('glass-pearl')} alt="" className="h-52" />
            <p className="max-w-[26ch] text-lg font-semibold">{placed ? 'Demo order placed. No payment was taken.' : 'Nothing here yet. Add a glass and it shows up here.'}</p>
            <button onClick={onClose} className="h-12 rounded-full bg-roast px-6 font-bold text-cream">Pick a coffee</button>
          </div>
        ) : (
          <>
            <ul className="mt-4 flex-1 divide-y-2 divide-roast/10 overflow-y-auto">
              {bag.lines.map((l) => {
                const f = FLAVOURS.find((x) => x.id === l.flavour), s = SIZES.find((x) => x.id === l.size)
                return (
                  <li key={l.flavour + l.size} data-testid={`line-${l.flavour}-${l.size}`} className="flex gap-4 py-4">
                    <div className="grid h-28 w-20 shrink-0 place-items-center rounded-2xl" style={{ background: f.theme.bg2 }}>
                      <img src={img(`glass-${f.id}`)} alt="" className="h-24" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-3">
                        <div><h3 className="font-bold leading-tight">{f.name}</h3><p className="text-sm">{s.name}, {s.ml} ml</p></div>
                        <b className="tabular-nums">{rupees(priceOf(f.id, s.id) * l.qty)}</b>
                      </div>
                      <div className="flex items-center justify-between">
                        <Stepper value={l.qty} label={f.name} onChange={(n) => bag.setQty(f.id, s.id, n)} />
                        <button onClick={() => bag.setQty(f.id, s.id, 0)} aria-label={`Remove ${f.name}, ${s.name}`} className="h-11 px-2 text-sm font-semibold underline underline-offset-4">Remove</button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <footer className="border-t-2 border-roast pt-4">
              <div className="flex items-baseline justify-between"><span className="font-bold">Total</span><b data-testid="total" className="text-3xl font-extrabold tabular-nums">{rupees(bag.total)}</b></div>
              <button onClick={() => { bag.clear(); setPlaced(true) }} className="mt-4 h-14 w-full rounded-full bg-roast text-lg font-bold text-cream">Place demo order</button>
              <p className="mt-3 text-center text-sm">This is a demo shop. No payment is taken.</p>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
