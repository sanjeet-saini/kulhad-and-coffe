import { useEffect, useMemo, useState } from 'react'
import { ALL_IMAGES, FLAVOURS, SIZES, img, priceOf } from './data'

/** Loads and decodes every image before the hero shows. A broken file never blocks the page. */
export function usePreload() {
  const [done, setDone] = useState(0)
  useEffect(() => {
    let live = true
    ALL_IMAGES.forEach((name) => {
      const im = new Image()
      im.src = img(name)
      im.decode().catch(() => {}).then(() => live && setDone((n) => n + 1))
    })
    return () => { live = false }
  }, [])
  return Math.min(1, done / ALL_IMAGES.length)
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const KEY = 'iced-coffee-bag'
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return saved.filter((l) =>
      FLAVOURS.some((f) => f.id === l.flavour) && SIZES.some((s) => s.id === l.size) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 20)
  } catch { return [] }
}

export function useBag() {
  const [lines, setLines] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* private mode */ } }, [lines])
  return useMemo(() => {
    const same = (l, f, s) => l.flavour === f && l.size === s
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * priceOf(l.flavour, l.size), 0),
      add: (flavour, size, qty) => setLines((ls) =>
        ls.some((l) => same(l, flavour, size))
          ? ls.map((l) => (same(l, flavour, size) ? { ...l, qty: Math.min(20, l.qty + qty) } : l))
          : [...ls, { flavour, size, qty }]),
      setQty: (flavour, size, qty) => setLines((ls) =>
        qty < 1 ? ls.filter((l) => !same(l, flavour, size)) : ls.map((l) => (same(l, flavour, size) ? { ...l, qty: Math.min(20, qty) } : l))),
      clear: () => setLines([]),
    }
  }, [lines])
}
