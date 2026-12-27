import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { img } from '../data'
import { reducedMotion } from '../hooks'

const Item = ({ src, x, gx, y, w, r, depth, far }) => (
  <div className="layer" data-depth={depth} style={{ left: gx ? `calc(50% + var(--g) * ${gx})` : `${x}%`, top: `${y}%` }}>
    <div className="pop">
      <img
        src={img(far ? `${src}-far` : src)} alt="" draggable="false" decoding="sync"
        className="float max-w-none -translate-x-1/2 -translate-y-1/2"
        style={{ width: `calc(var(--g) * ${w / 100})`, rotate: `${r}deg` }}
      />
    </div>
  </div>
)

/** Everything that moves around the glass. Layers are listed back to front. */
export default function Stage({ flavour, onSwipe }) {
  const root = useRef(null)
  const start = useRef(null)

  useGSAP(() => {
    if (reducedMotion()) return
    gsap.from('.pop', { scale: 0.3, opacity: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.04 })
    gsap.from('.glass', { y: 70, scale: 0.94, duration: 1, ease: 'power3.out' })
    gsap.from('.ring-in', { scale: 0.7, rotation: -14, opacity: 0, duration: 1.1, ease: 'power3.out' })

    const idle = gsap.utils.toArray('.float').map((el, i) => gsap.to(el, {
      y: i % 2 ? 16 : -18, x: i % 3 ? 7 : -8, rotation: i % 2 ? 11 : -13,
      duration: 3 + (i % 4) * 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1,
    }))
    idle.push(gsap.to('.ring-float', { y: -8, rotation: 1.6, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
    // Nothing runs while the hero is off screen
    const seen = new IntersectionObserver(([e]) => idle.forEach((t) => t.paused(!e.isIntersecting)))
    seen.observe(root.current)

    let off = () => {}
    if (matchMedia('(hover: hover)').matches) {
      const layers = gsap.utils.toArray('[data-depth]').map((el) => ({
        d: +el.dataset.depth,
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
      }))
      const move = (e) => {
        const mx = e.clientX / innerWidth - 0.5, my = e.clientY / innerHeight - 0.5
        for (const l of layers) { l.x(-mx * l.d); l.y(-my * l.d * 0.7) }
      }
      addEventListener('pointermove', move, { passive: true })
      off = () => removeEventListener('pointermove', move)
    }
    return () => { seen.disconnect(); off() }
  }, { scope: root, dependencies: [flavour.id], revertOnUpdate: true })

  const swipe = {
    onPointerDown: (e) => { start.current = [e.clientX, e.clientY] },
    onPointerUp: (e) => {
      if (!start.current) return
      const dx = e.clientX - start.current[0], dy = e.clientY - start.current[1]
      start.current = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) onSwipe(dx < 0 ? 1 : -1)
    },
    onPointerCancel: () => { start.current = null },
  }
  const ring = (half) => (
    <div className="layer left-1/2 top-[63%]" data-depth={half === 'back' ? 14 : 24}>
      <div className="splash -translate-x-1/2 -translate-y-1/2">
        <div className="ring-in size-full">
          <img src={img(`ring-${flavour.id}`)} alt="" draggable="false" decoding="sync" className={`ring-float splash-${half} size-full max-w-none`} />
        </div>
      </div>
    </div>
  )

  return (
    <div ref={root} className="stage relative w-full select-none" {...swipe}>
      <div key={flavour.id} className="absolute inset-0">
        <div className="layer left-1/2 top-[34%] min-[900px]:top-[37%]" data-depth="-16">
          <div className="-translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="word" style={{ '--len': flavour.word.length }}>
              <span className="word-back">{flavour.word}</span>
              <span className="word-front">{flavour.word}</span>
            </div>
          </div>
        </div>
        {flavour.items.filter((i) => !i.front).map((i, n) => <Item key={n} {...i} />)}
        {ring('back')}
        <div className="layer left-1/2 top-1/2" data-depth="18">
          <div className="-translate-x-1/2 -translate-y-1/2">
            <img src={img(`glass-${flavour.id}`)} alt={`A tall glass of ${flavour.name}`} draggable="false" decoding="sync"
              className="glass max-w-none" style={{ height: 'var(--g)' }} />
          </div>
        </div>
        {ring('front')}
        {flavour.items.filter((i) => i.front).map((i, n) => <Item key={n} {...i} />)}
      </div>
    </div>
  )
}
