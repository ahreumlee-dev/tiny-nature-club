// Generates the sample "photos" used by the demo data (public/photos/*.svg).
// They are illustrations standing in for real photos: replace any file in
// public/photos/ with a real .jpg/.png and update its path in src/data.ts.
// Run: npm run photos
import { mkdirSync, writeFileSync } from 'node:fs'

const W = 600
const H = 750
const OUT = new URL('../public/photos/', import.meta.url)
mkdirSync(OUT, { recursive: true })

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const svg = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${defs}</defs>${body}</svg>\n`

const lin = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join('')}</linearGradient>`

const blur = (id, s) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`

// Recursive branching tree. Returns svg paths; foliage circles when leaf colours are given.
function tree({ x, y, len, seed, color = '#2b2620', leaves = null, depth = 7, spread = 0.42, trunk = 16 }) {
  const r = rng(seed)
  const lines = []
  const blobs = []
  function branch(x1, y1, ang, l, d, w) {
    const x2 = x1 + Math.cos(ang) * l
    const y2 = y1 + Math.sin(ang) * l
    lines.push(`<line x1="${x1.toFixed(0)}" y1="${y1.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y2.toFixed(0)}" stroke-width="${w.toFixed(1)}"/>`)
    if (d === 0) {
      if (leaves) {
        const c = leaves[Math.floor(r() * leaves.length)]
        blobs.push(`<circle cx="${x2.toFixed(0)}" cy="${y2.toFixed(0)}" r="${(12 + r() * 18).toFixed(0)}" fill="${c}" opacity="${(0.55 + r() * 0.4).toFixed(2)}"/>`)
      }
      return
    }
    const n = d > 3 ? 2 : 2 + (r() < 0.25 ? 1 : 0)
    for (let i = 0; i < n; i++) {
      const a = ang + (i - (n - 1) / 2) * spread * (0.7 + r() * 0.8) + (r() - 0.5) * 0.3
      branch(x2, y2, a, l * (0.68 + r() * 0.12), d - 1, Math.max(0.6, w * 0.68))
    }
  }
  branch(x, y, -Math.PI / 2 + (r() - 0.5) * 0.1, len, depth, trunk)
  return `<g stroke="${color}" stroke-linecap="round">${lines.join('')}</g><g>${blobs.join('')}</g>`
}

function grassTufts(seed, y0, color, n = 90) {
  const r = rng(seed)
  let out = ''
  for (let i = 0; i < n; i++) {
    const x = r() * W
    const y = y0 + r() * (H - y0)
    const h = 6 + r() * 14
    out += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x + (r() - 0.5) * 6).toFixed(0)}" y2="${(y - h).toFixed(0)}"/>`
  }
  return `<g stroke="${color}" stroke-width="2" opacity="0.6">${out}</g>`
}

const photos = {
  // Friend post: pink streaks over a hill.
  'sky-calm': svg(
    lin('s', [[0, '#a9c9d3'], [0.55, '#d7d3d6'], [1, '#e8c3c9']]) + blur('b', 10) + lin('h', [[0, '#7d8a6c'], [1, '#4f5a45']]),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     <g filter="url(#b)" opacity="0.75" fill="#f2a7b8">
       <ellipse cx="120" cy="300" rx="260" ry="14" transform="rotate(18 120 300)"/>
       <ellipse cx="160" cy="370" rx="300" ry="10" transform="rotate(16 160 370)"/>
       <ellipse cx="420" cy="430" rx="260" ry="18" transform="rotate(-8 420 430)"/>
       <ellipse cx="480" cy="360" rx="200" ry="8" transform="rotate(-12 480 360)"/>
     </g>
     <g filter="url(#b)" fill="#ffffff" opacity="0.5"><ellipse cx="380" cy="160" rx="160" ry="30"/><ellipse cx="200" cy="210" rx="120" ry="20"/></g>
     <g fill="#8d9499" opacity="0.8"><rect x="430" y="520" width="10" height="26"/><rect x="446" y="512" width="8" height="34"/><rect x="460" y="526" width="14" height="20"/><rect x="480" y="518" width="7" height="28"/></g>
     <path d="M0 520 Q 260 470 600 545 L600 750 L0 750 Z" fill="url(#h)"/>
     ${grassTufts(3, 540, '#3c4636', 140)}`,
  ),
  // Friend post: a red leaf against a soft green background.
  'leaf-red': svg(
    lin('g', [[0, '#3f5a35'], [1, '#203424']]) + blur('bk', 22),
    `<rect width="${W}" height="${H}" fill="url(#g)"/>
     <g filter="url(#bk)">
       <circle cx="90" cy="120" r="70" fill="#9bbf7a" opacity="0.6"/><circle cx="470" cy="90" r="90" fill="#d6e2c2" opacity="0.5"/>
       <circle cx="520" cy="420" r="80" fill="#6f8f55" opacity="0.6"/><circle cx="60" cy="560" r="100" fill="#556f43" opacity="0.7"/>
       <rect x="0" y="600" width="600" height="150" fill="#7e9a5e" opacity="0.6"/>
     </g>
     <g transform="translate(300 330)">
       <path d="M0 -190 L28 -110 L80 -140 L66 -70 L150 -84 L104 -20 L170 10 L92 30 L110 90 L30 60 L8 120 L0 118 L-8 120 L-30 60 L-110 90 L-92 30 L-170 10 L-104 -20 L-150 -84 L-66 -70 L-80 -140 L-28 -110 Z" fill="#e0402c"/>
       <path d="M0 -170 L0 118 M0 0 L120 -60 M0 0 L-120 -60 M0 40 L80 70 M0 40 L-80 70" stroke="#b72e1e" stroke-width="3" fill="none"/>
       <line x1="0" y1="118" x2="-6" y2="300" stroke="#a8402a" stroke-width="5"/>
     </g>`,
  ),
  // Demo photo for the sky prompt: moody clouds over bare trees.
  'cloudy-park': svg(
    lin('s', [[0, '#3c4044'], [0.5, '#8f969a'], [1, '#4b5048']]) + blur('c', 18) + blur('sun', 30),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     <circle cx="330" cy="240" r="70" fill="#ffffff" filter="url(#sun)" opacity="0.9"/>
     <g filter="url(#c)" fill="#2c3034" opacity="0.8">
       <ellipse cx="120" cy="170" rx="180" ry="60"/><ellipse cx="420" cy="320" rx="220" ry="70"/><ellipse cx="520" cy="120" rx="160" ry="50"/>
     </g>
     <g filter="url(#c)" fill="#d6dadd" opacity="0.5"><ellipse cx="260" cy="380" rx="200" ry="40"/></g>
     ${tree({ x: 110, y: 620, len: 120, seed: 11, color: '#1d1f1c', trunk: 10 })}
     ${tree({ x: 470, y: 630, len: 110, seed: 12, color: '#1d1f1c', trunk: 9 })}
     ${tree({ x: 300, y: 650, len: 70, seed: 13, color: '#26282a', trunk: 6, depth: 6 })}
     <rect y="620" width="${W}" height="130" fill="#2f3a2a"/>
     ${grassTufts(5, 625, '#1c241a', 120)}`,
  ),
  // Journal: a canal path on a grey day.
  'canal-path': svg(
    lin('s', [[0, '#c9cfd2'], [1, '#e6e6e0']]) + lin('w', [[0, '#9aa5a8'], [1, '#5e6a6c']]),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     ${tree({ x: 470, y: 420, len: 90, seed: 21, color: '#3b3a36', trunk: 7 })}
     ${tree({ x: 560, y: 430, len: 100, seed: 22, color: '#3b3a36', trunk: 8 })}
     ${tree({ x: 80, y: 410, len: 70, seed: 23, color: '#4a4944', trunk: 6, depth: 6 })}
     <path d="M0 420 L600 420 L600 750 L0 750 Z" fill="#6f7a5c"/>
     <path d="M250 420 L330 420 L600 750 L120 750 Z" fill="url(#w)"/>
     <path d="M330 420 L360 420 L600 640 L600 750 Z" fill="#a49d8c"/>
     <g stroke="#e6ecea" stroke-width="2" opacity="0.5"><line x1="290" y1="470" x2="320" y2="470"/><line x1="250" y1="560" x2="330" y2="560"/><line x1="220" y1="660" x2="320" y2="660"/></g>`,
  ),
  // Journal: sunset through bare trees.
  'sunset-trees': svg(
    lin('s', [[0, '#3a3f7a'], [0.45, '#8d5a9a'], [0.75, '#f08a4b'], [1, '#f6c35b']]),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     ${tree({ x: 170, y: 700, len: 150, seed: 31, color: '#1b1530', trunk: 12 })}
     ${tree({ x: 450, y: 710, len: 130, seed: 32, color: '#1b1530', trunk: 11 })}
     <rect y="690" width="${W}" height="60" fill="#1b1530"/>`,
  ),
  // Friend post (movement): a path through a meadow.
  'meadow-path': svg(
    lin('s', [[0, '#7ec8e3'], [1, '#d9eef2']]) + lin('m', [[0, '#8fbf5a'], [1, '#4f7d33']]),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     <circle cx="470" cy="130" r="46" fill="#f7d774"/>
     <ellipse cx="140" cy="200" rx="90" ry="22" fill="#ffffff" opacity="0.85"/><ellipse cx="200" cy="185" rx="60" ry="20" fill="#ffffff" opacity="0.85"/>
     <path d="M0 420 Q 300 380 600 430 L600 750 L0 750 Z" fill="url(#m)"/>
     <path d="M290 410 Q 270 520 180 750 L420 750 Q 330 520 310 410 Z" fill="#d9c49a"/>
     ${tree({ x: 520, y: 450, len: 60, seed: 41, color: '#5a3c26', trunk: 7, depth: 7, leaves: ['#3f7d3a', '#4f8f43', '#2f6a2c'] })}
     ${grassTufts(7, 440, '#36602a', 160)}`,
  ),
}

// The same oak across four seasons, for the tree memory screen.
const oakSeasons = {
  winter: { sky: [[0, '#cfd3d6'], [1, '#eceae4']], leaves: null, ground: '#8a8a7a' },
  autumn: { sky: [[0, '#e9cfae'], [1, '#f4e6d0']], leaves: ['#c8572b', '#d9772f', '#9e3f1c', '#e3a23a'], ground: '#8a6a3a' },
  summer: { sky: [[0, '#6fb5dc'], [1, '#cde8f2']], leaves: ['#2f5f2a', '#3f7d3a', '#244c22', '#4f8f43'], ground: '#7c8f4a' },
  spring: { sky: [[0, '#a9c7d8'], [1, '#eef1e6']], leaves: ['#a8cf6e', '#8fbf5a', '#c7e08f'], ground: '#90a860' },
}
for (const [season, o] of Object.entries(oakSeasons)) {
  photos[`oak-${season}`] = svg(
    lin('s', o.sky),
    `<rect width="${W}" height="${H}" fill="url(#s)"/>
     <path d="M0 560 L600 540 L600 750 L0 750 Z" fill="${o.ground}"/>
     <path d="M380 750 L470 548 L520 546 L600 640 L600 750 Z" fill="#55575a"/>
     <line x1="520" y1="560" x2="600" y2="660" stroke="#e8e2cf" stroke-width="3" stroke-dasharray="14 12"/>
     ${tree({ x: 260, y: 590, len: 140, seed: 77, color: '#2e2a24', trunk: 22, depth: 8, spread: 0.5, leaves: o.leaves })}`,
  )
}

for (const [name, content] of Object.entries(photos)) {
  writeFileSync(new URL(`${name}.svg`, OUT), content)
}
console.log(`Wrote ${Object.keys(photos).length} photos to public/photos/`)
