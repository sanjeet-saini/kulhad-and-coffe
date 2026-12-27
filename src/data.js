// Change the brand name, prices and text here.
export const BRAND = 'Kulhad & Ice'

export const img = (name) => `./images/${name}.webp`
export const rupees = (n) => '₹' + n.toLocaleString('en-IN')

export const SIZES = [
  { id: 'small', name: 'Small', ml: 350, add: -30 },
  { id: 'medium', name: 'Medium', ml: 450, add: 0 },
  { id: 'large', name: 'Large', ml: 600, add: 50 },
]

export const priceOf = (flavourId, sizeId) =>
  FLAVOURS.find((f) => f.id === flavourId).price + SIZES.find((s) => s.id === sizeId).add

// items: x / y = centre in % of the stage, w = width in % of the glass height,
// gx = use this in place of x to place an item from the centre, in glass heights
// r = rotation, depth = parallax strength in px, far = use the blurred copy, front = above the glass
export const FLAVOURS = [
  {
    id: 'pearl',
    word: 'PEARL',
    name: 'Iced Pearl Coffee',
    about: 'Double espresso poured slowly over cold milk, so every glass marbles its own way.',
    parts: ['Double espresso', 'Cold whole milk', 'Black tapioca pearls'],
    price: 249,
    theme: { bg1: '#b9642f', bg2: '#7a3a1a', edge: '#6b3115', ink: '#fff3e2', btn: '#ffd9a3', btnInk: '#3a1607', word1: '#e79a5c', word2: '#b4622f', side: '#6d3214' },
    liquid: ['#3b1505', '#8a4117', '#d58a4a'],
    items: [
      { src: 'bean', x: 29, y: 24, w: 19, r: -14, depth: 38, front: true },
      { src: 'bean', x: 73, y: 25, w: 22, r: 28, depth: 48, front: true },
      { src: 'leaf', x: 24, y: 50, w: 17, r: -50, depth: 30 },
      { src: 'bean', x: 78, y: 54, w: 16, r: 74, depth: 26 },
      { src: 'leaf', gx: 0.25, y: 82, w: 16, r: 62, depth: 56, front: true },
      { src: 'leaf', gx: -0.25, y: 83, w: 15, r: 8, depth: 46, front: true },
      { src: 'bean', x: 13, y: 33, w: 9, r: 40, depth: 12, far: true },
      { src: 'bean', x: 88, y: 37, w: 9, r: -30, depth: 12, far: true },
      { src: 'leaf', x: 97, y: 14, w: 24, r: 100, depth: 76, far: true, front: true },
    ],
  },
  {
    id: 'mango',
    word: 'MANGO',
    name: 'Mango Coffee',
    about: 'Ripe mango at the bottom, espresso on top. Stir it, or drink it in layers.',
    parts: ['Mango pulp', 'Double espresso', 'Mango cubes and pearls'],
    price: 289,
    theme: { bg1: '#ffe894', bg2: '#ffcb45', edge: '#fbbd2c', ink: '#4a2305', btn: '#14613a', btnInk: '#ffffff', word1: '#fffbe6', word2: '#ffe07a', side: '#e9a51a' },
    liquid: ['#d97a00', '#ffb114', '#ffe27a'],
    items: [
      { src: 'mango', x: 28, y: 25, w: 27, r: -10, depth: 44, front: true },
      { src: 'mango', x: 74, y: 26, w: 21, r: 24, depth: 34 },
      { src: 'leaf', x: 23, y: 53, w: 16, r: -40, depth: 26 },
      { src: 'bean', x: 78, y: 54, w: 13, r: 20, depth: 32, front: true },
      { src: 'mango', gx: 0.25, y: 82, w: 17, r: -34, depth: 58, front: true },
      { src: 'leaf', gx: -0.25, y: 83, w: 15, r: 14, depth: 46, front: true },
      { src: 'bean', x: 13, y: 32, w: 8, r: 60, depth: 12, far: true },
      { src: 'mango', x: 88, y: 38, w: 11, r: 8, depth: 12, far: true },
      { src: 'leaf', x: 97, y: 14, w: 24, r: 100, depth: 76, far: true, front: true },
    ],
  },
  {
    id: 'orange',
    word: 'ORANGE',
    name: 'Orange Espresso',
    about: 'Bright orange juice under a dark shot. Sharp first, then sweet.',
    parts: ['Orange juice', 'Double espresso', 'Orange jelly and pearls'],
    price: 279,
    theme: { bg1: '#ea5419', bg2: '#bf360a', edge: '#ad2f07', ink: '#fff4e6', btn: '#ffd267', btnInk: '#4a1500', word1: '#ff9a55', word2: '#ea5a1c', side: '#982704' },
    liquid: ['#c93a00', '#ff7a0a', '#ffc15a'],
    items: [
      { src: 'orange', x: 28, y: 25, w: 25, r: -22, depth: 44, front: true },
      { src: 'orange', x: 74, y: 25, w: 22, r: 150, depth: 38, front: true },
      { src: 'leaf', x: 23, y: 53, w: 16, r: -46, depth: 26 },
      { src: 'bean', x: 78, y: 55, w: 13, r: -20, depth: 30 },
      { src: 'orange', gx: 0.25, y: 82, w: 17, r: 40, depth: 58, front: true },
      { src: 'leaf', gx: -0.25, y: 83, w: 15, r: 10, depth: 46, front: true },
      { src: 'orange', x: 13, y: 33, w: 11, r: 70, depth: 12, far: true },
      { src: 'bean', x: 88, y: 37, w: 8, r: 10, depth: 12, far: true },
      { src: 'leaf', x: 97, y: 14, w: 24, r: 100, depth: 76, far: true, front: true },
    ],
  },
  {
    id: 'strawberry',
    word: 'BERRY',
    name: 'Strawberry Coffee',
    about: 'Crushed strawberries and cold milk, finished with one short espresso.',
    parts: ['Crushed strawberry', 'Cold whole milk', 'Espresso and pearls'],
    price: 289,
    theme: { bg1: '#ffc0d0', bg2: '#ff8fae', edge: '#fb7fa1', ink: '#4d0519', btn: '#8f0a30', btnInk: '#ffffff', word1: '#fff2f5', word2: '#ffbccd', side: '#e65f86' },
    liquid: ['#a80a2c', '#f0315a', '#ff9db4'],
    items: [
      { src: 'strawberry', x: 28, y: 25, w: 22, r: -12, depth: 44, front: true },
      { src: 'strawberry', x: 74, y: 26, w: 20, r: 34, depth: 38, front: true },
      { src: 'leaf', x: 23, y: 53, w: 16, r: -46, depth: 26 },
      { src: 'bean', x: 78, y: 55, w: 13, r: 34, depth: 30 },
      { src: 'strawberry', gx: 0.25, y: 82, w: 15, r: -50, depth: 58, front: true },
      { src: 'leaf', gx: -0.25, y: 83, w: 15, r: 10, depth: 46, front: true },
      { src: 'strawberry', x: 13, y: 33, w: 10, r: 60, depth: 12, far: true },
      { src: 'bean', x: 88, y: 37, w: 8, r: 10, depth: 12, far: true },
      { src: 'leaf', x: 97, y: 14, w: 24, r: 100, depth: 76, far: true, front: true },
    ],
  },
]

export const ALL_IMAGES = [
  ...FLAVOURS.flatMap((f) => [`glass-${f.id}`, `ring-${f.id}`]),
  ...['bean', 'leaf', 'mango', 'orange', 'strawberry'].flatMap((n) => [n, `${n}-far`]),
]
