export default function Stepper({ value, onChange, label }) {
  const b = 'grid size-11 shrink-0 place-items-center rounded-full text-xl font-bold hover:bg-current/10'
  return (
    <div className="flex h-12 items-center rounded-full border-2 border-current/30">
      <button className={b} onClick={() => onChange(value - 1)} aria-label={`One less ${label}`}>−</button>
      <output className="w-6 text-center font-bold tabular-nums">{value}</output>
      <button className={b} onClick={() => onChange(value + 1)} aria-label={`One more ${label}`}>+</button>
    </div>
  )
}
