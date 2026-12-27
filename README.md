# kulhad-and-coffe

**Kulhad & Ice: iced coffee website**

Ek iced coffee ordering demo site. Flavour badalte hi upar se glossy liquid girta hai aur poore page ka colour, glass aur text badal jaata hai.

Demo hai: brand name aur prices sample hain, aur koi payment nahi hoti.

## VS Code mein kaise chalayein

Pehle [Node.js](https://nodejs.org) ka LTS version install karo (22.12 ya usse naya).

1. VS Code kholo, **File > Open Folder**, aur ye folder chuno.
2. **Terminal > New Terminal** kholo.
3. Ye do commands chalao:

```bash
npm install
npm run dev
```

4. Terminal mein jo link aaye (aam taur par `http://localhost:5173`), use browser mein kholo.

Band karne ke liye terminal mein `Ctrl + C`. `npm install` sirf pehli baar chalana hai.

`index.html` par double-click karne se site **nahi** chalegi, `npm run dev` zaroori hai.

PowerShell mein "running scripts is disabled" aaye to `npm.cmd install` aur `npm.cmd run dev` chalao.

## Site mein kya hai

- 4 flavours: Iced Pearl, Mango, Orange, Strawberry
- Flavour badalna: arrows, dots, keyboard ke left/right, ya phone par swipe
- Size, quantity aur live price
- Bag: add, quantity, remove, total. Reload ke baad bhi bana rehta hai
- "Pick your glass" section, slide hone wale cards ke saath
- Phone, tablet aur desktop layout
- `prefers-reduced-motion` on ho to animation band

## Kaise bani hai

| Cheez | Kis kaam ke liye |
| --- | --- |
| React + Vite | Site ka structure aur build |
| Tailwind CSS | Design, colours, layout |
| GSAP | Floating, mouse parallax, scroll animation |
| WebGL shader | Girta hua liquid |
| Python (PyMatting, OpenCV) | Images ka background hatana |

Code Claude ne likha hai. Images alag se banayi gayi thi, aur unka background baad mein hataya gaya.

### 1. Images

Original images ka background grey tha. Python (PyMatting, OpenCV) se background hataya aur chhoti transparent WebP files `public/images/` mein save ki. `-far` wali files halki blurred copies hain, door dikhne wali cheezon ke liye. Glass ka rim aur base halka transparent rakha hai, taaki peeche ka colour dikhe.

### 2. 3D look

Asli 3D model nahi hai, images ki layers hain. Peeche se aage:

1. bada flavour word
2. splash ring ka peeche wala hissa
3. glass
4. splash ring ka aage wala hissa
5. beans, fruits aur leaves (kuch glass ke peeche, kuch aage)

Ring ki ek hi image do baar lagi hai. CSS mask ek mein upar ka hissa dikhata hai aur doosre mein neeche ka, isliye ring glass ke chaaron taraf ghoomti lagti hai. Mouse hilane par har layer alag doori tak hilti hai.

### 3. Liquid transition

Ye video nahi hai. `src/components/liquid.js` ka shader har frame live banata hai:

1. liquid agle flavour ke colour mein upar se girta hai
2. screen poori dhak jaati hai, tab peeche flavour badal jaata hai
3. liquid neeche beh jaata hai aur naya flavour dikhta hai

WebGL na chale to SVG wala simple version apne aap aa jaata hai.

## Folder mein kya kahan hai

```
index.html               page title aur shuruaat
src/data.js              brand, prices, text, colours, images ki jagah
src/App.jsx              header, flavour badalna, footer
src/hooks.js             image preload aur bag
src/index.css            layout aur styles
src/components/
  Hero.jsx               pehli screen, size, quantity, Add
  Stage.jsx              glass, ring aur floating images
  Pour.jsx, liquid.js    liquid transition
  Menu.jsx               "Pick your glass" cards
  Bag.jsx                bag drawer
  Stepper.jsx            - 1 + button
public/images/           site mein lagi images aur logo (logo.webp)
public/favicon.*         browser tab ka icon
```

## Kya kahan badlein

- **Brand name:** `src/data.js` mein `BRAND`, aur `index.html` mein `<title>`
- **Prices:** `src/data.js` mein har flavour ka `price`. Size ka farak `SIZES` mein `add`
- **Colours:** har flavour ka `theme` (page) aur `liquid` (girta liquid)
- **Image badalni ho:** `public/images/` mein usi naam se nayi transparent WebP rakho

## GitHub se computer par lena

```bash
git clone https://github.com/sanjeet-saini/kulhad-and-coffe.git
cd kulhad-and-coffe
npm install
npm run dev
```

Kuch badalne ke baad:

```bash
git add .
git commit -m "Update"
git push
```

## Live link (GitHub Pages)

1. Clone kiye hue folder mein chalao:

```bash
npm run build
npx gh-pages -d dist
```

2. Repository mein **Settings > Pages** kholo. **Source** mein "Deploy from a branch", branch mein **gh-pages** aur **/(root)** chuno, phir **Save**. Free account par repository Public honi chahiye.
3. Thodi der mein site yahan khulegi: `https://sanjeet-saini.github.io/kulhad-and-coffe/`

Site badalne ke baad step 1 dobara chalao.
