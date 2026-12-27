import { useEffect, useImperativeHandle, useRef } from 'react'
import gsap from 'gsap'
import { svgLiquid, webglLiquid } from './liquid'

/** ref.pour(colours, onCovered) returns a promise that settles once the liquid has run off the screen. */
export default function Pour({ ref }) {
  const canvas = useRef(null)
  const svg = useRef(null)
  const gfx = useRef(null)

  useEffect(() => {
    gfx.current = webglLiquid(canvas.current) ?? svgLiquid(svg.current)
  }, [])

  useImperativeHandle(ref, () => ({
    pour: (colours, onCovered) => new Promise((resolve) => {
      if (gfx.current.lost()) gfx.current = svgLiquid(svg.current)
      const s = { front: 0, back: 0 }
      gsap.timeline({
        onUpdate() { gfx.current.draw(s.front, s.back, this.time(), colours) },
        onComplete() { gfx.current.clear(); resolve() },
      })
        .to(s, { front: 1, duration: 1.05, ease: 'power1.in' })
        .call(onCovered)
        .to(s, { back: 1, duration: 0.95, ease: 'power1.inOut' }, '+=0.12')
    }),
  }), [])

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <svg ref={svg} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="syrup" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" /><stop offset=".35" /><stop offset=".6" /><stop offset="1" />
          </linearGradient>
        </defs>
        <path fill="url(#syrup)" />
        <path fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
