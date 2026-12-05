// Pixel-art sprites drawn from ASCII maps. Each character is one pixel;
// '.' is transparent. Every sprite is drawn on the same 16-wide grid so
// outfits (hats, scarves, bags) line up with every animal.
import type { CSSProperties, ReactElement } from 'react'
import type { AnimalKind, Season } from './types'
import { ITEMS } from './data'

const INK = '#2B2620'

type Palette = Record<string, string>
type Layer = { rows: string[]; palette: Palette }

function rects(rows: string[], palette: Palette) {
  const out: ReactElement[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.' || ch === ' ') {
        x++
        continue
      }
      let end = x
      while (end < row.length && row[end] === ch) end++
      const fill = palette[ch] ?? INK
      out.push(<rect key={`${y}-${x}`} x={x} y={y} width={end - x} height={1} fill={fill} />)
      x = end
    }
  })
  return out
}

// ---------- Animals (16 x 17) ----------
const ANIMALS: Record<AnimalKind, Layer> = {
  fox: {
    palette: { o: INK, k: INK, r: '#C8572B', d: '#9E3F1C', w: '#FFF9EE' },
    rows: [
      '................',
      '..o..........o..',
      '.oro........oro.',
      '.orro......orro.',
      '.orrroooooorrro.',
      '.orrrrrrrrrrrro.',
      '.orrrrrrrrrrrro.',
      '.orrkkrrrrkkrro.',
      '.orrrrrrrrrrrro.',
      '.owwwwwkkwwwwwo.',
      '..owwwwwwwwwwo..',
      '...oooooooooo...',
      '...orrrrrrrro...',
      '..orrwwwwwwrro..',
      '..orrwwwwwwrro..',
      '..odrwwwwwwrdo..',
      '..oooooooooooo..',
    ],
  },
  rabbit: {
    palette: { o: INK, k: INK, W: '#F4F1EA', P: '#E89AAE', g: '#D9D2C3' },
    rows: [
      '...oo......oo...',
      '..oWPo....oPWo..',
      '..oWPo....oPWo..',
      '..oWPo....oPWo..',
      '.oWWWooooooWWWo.',
      '.oWWWWWWWWWWWWo.',
      '.oWWWWWWWWWWWWo.',
      '.oWWkkWWWWkkWWo.',
      '.oWPWWWWWWWWPWo.',
      '.oWWWWWkkWWWWWo.',
      '..oWWWWWWWWWWo..',
      '...oooooooooo...',
      '...oWWWWWWWWo...',
      '..oWWggggggWWo..',
      '..oWWggggggWWo..',
      '..oWWggggggWWo..',
      '..oooooooooooo..',
    ],
  },
  hedgehog: {
    palette: { o: INK, k: INK, S: '#6B4A32', D: '#4E3423', F: '#E3C08D' },
    rows: [
      '................',
      '...oooooooooo...',
      '..oSDSDSDSDSDo..',
      '.oSDSDSDSDSDSDo.',
      'oSDSDSDSDSDSDSDo',
      'oSSFFFFFFFFFFSSo',
      'oSFFFFFFFFFFFFSo',
      'oSFFkkFFFFkkFFSo',
      'oSFFFFFFFFFFFFSo',
      '.oFFFFFkkFFFFFo.',
      '..oFFFFFFFFFFo..',
      '...oooooooooo...',
      '...oSSSSSSSSo...',
      '..oSSFFFFFFSSo..',
      '..oSSFFFFFFSSo..',
      '..oSSFFFFFFSSo..',
      '..oooooooooooo..',
    ],
  },
  bird: {
    palette: { o: INK, k: INK, B: '#5BA4D6', b: '#3D7EA6', Y: '#F2C641', w: '#FFF9EE' },
    rows: [
      '................',
      '......oooo......',
      '....ooBBBBoo....',
      '...oBBBBBBBBo...',
      '..oBBBBBBBBBBo..',
      '.oBBBBBBBBBBBBo.',
      '.oBBBBBBBBBBBBo.',
      '.oBBkkBBBBkkBBo.',
      '.oBBBBBYYBBBBBo.',
      '.oBBBBBYYBBBBBo.',
      '..oBBBBBBBBBBo..',
      '...oooooooooo...',
      '...obBBBBBBbo...',
      '..obBwwwwwwBbo..',
      '..obBwwwwwwBbo..',
      '..obBwwwwwwBbo..',
      '..oooYYooYYooo..',
    ],
  },
}

// ---------- Outfit layers ----------
const BEANIE = (main: string, band: string, pom: string): Layer => ({
  palette: { o: INK, H: main, B: band, p: pom },
  rows: ['.......pp.......', '....oooooooo....', '...oHHHHHHHHo...', '..oHHHHHHHHHHo..', '.oBBBBBBBBBBBBo.', '.oBBBBBBBBBBBBo.'],
})
const SCARF = (main: string, stripe: string): Layer => ({
  palette: { o: INK, S: main, s: stripe },
  rows: [
    ...Array(11).fill('................'),
    '..oSSsSSsSSsSo..',
    '..oSSSSSSSSSSo..',
    '....oSso........',
    '....oSSo........',
  ],
})

const OUTFITS: Record<string, Layer> = {
  'red-beanie': BEANIE('#C8572B', '#9E3F1C', '#FFF9EE'),
  'snowy-beanie': BEANIE('#E4E1D8', '#B9BEB8', '#FFFFFF'),
  'straw-hat': {
    palette: { o: INK, Y: '#E3C58D', R: '#C8572B' },
    rows: ['................', '................', '....oooooooo....', '...oYYYYYYYYo...', '...oRRRRRRRRo...', 'oYYYYYYYYYYYYYYo', '.oooooooooooooo.'],
  },
  'flower-crown': {
    palette: { o: INK, p: '#D9547A', y: '#F2C641', g: '#6DA34D', w: '#FFF9EE' },
    rows: ['................', '................', '................', '..p.y.w.p.y.w...', '.ggggggggggggg..'],
  },
  'moss-scarf': SCARF('#4A7A34', '#6DA34D'),
  'sunny-scarf': SCARF('#F2C641', '#D9A441'),
  'tiny-satchel': {
    palette: { o: INK, B: '#8A5A3B', b: '#6B4A32', y: '#F2C641' },
    rows: [...Array(12).fill('................'), '...o........o...', '...o.......oBBo.', '....o......oByo.', '.....oo....obbo.', '...........oooo.'],
  },
}

export function Sprite({ layers, width, height, scale = 4, style, label }: { layers: Layer[]; width: number; height: number; scale?: number; style?: CSSProperties; label?: string }) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      shapeRendering="crispEdges"
      style={{ display: 'block', ...style }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {layers.map((l, i) => (
        <g key={i}>{rects(l.rows, l.palette)}</g>
      ))}
    </svg>
  )
}

export function Animal({ kind, outfit = [], scale = 4, label, crop }: { kind: AnimalKind; outfit?: string[]; scale?: number; label?: string; crop?: 'head' }) {
  // Hats first so they sit under nothing; scarves and bags over the body.
  const order = (id: string) => (ITEMS.find((i) => i.id === id)?.slot === 'hat' ? 0 : 1)
  const layers = [ANIMALS[kind], ...[...outfit].sort((a, b) => order(a) - order(b)).map((id) => OUTFITS[id]).filter(Boolean)]
  if (crop === 'head') {
    const cropped = layers.map((l) => ({ ...l, rows: l.rows.slice(0, 12) }))
    return <Sprite layers={cropped} width={16} height={12} scale={scale} label={label} />
  }
  return <Sprite layers={layers} width={16} height={17} scale={scale} label={label} />
}

/** Small swatch of an outfit item, for closet and shop cards. */
export function ItemIcon({ id, scale = 3 }: { id: string; scale?: number }) {
  const l = OUTFITS[id]
  if (!l) return null
  // Trim empty rows so the item fills the swatch.
  const rows = l.rows.filter((r) => r.replace(/\./g, '').length > 0)
  return <Sprite layers={[{ ...l, rows }]} width={16} height={rows.length} scale={scale} />
}

// ---------- Trees ----------
const TREE_COLOURS: Record<Season | 'snow', { a: string; b: string }> = {
  spring: { a: '#A8CF6E', b: '#8FBF5A' },
  summer: { a: '#4A7A34', b: '#3F6A2C' },
  autumn: { a: '#C8572B', b: '#D9772F' },
  winter: { a: '#E4E1D8', b: '#C9C5BA' },
  snow: { a: '#E4E1D8', b: '#C9C5BA' },
}
export function PixelTree({ season = 'summer', scale = 3 }: { season?: Season; scale?: number }) {
  const c = TREE_COLOURS[season]
  return (
    <Sprite
      width={12}
      height={12}
      scale={scale}
      layers={[
        {
          palette: { o: INK, l: c.a, L: c.b, B: '#8A5A3B' },
          rows: [
            '...oooooo...',
            '..ollllllo..',
            '.ollLllllLo.',
            'ollllllLlllo',
            'olLlllllllLo',
            'olllllllLllo',
            '.ollllllllo.',
            '..oooBBooo..',
            '....oBBo....',
            '....oBBo....',
            '...oBBBBo...',
            '..oooooooo..',
          ],
        },
      ]}
    />
  )
}

// ---------- Isometric garden tile ----------
export function IsoTile({ width = 180 }: { width?: number }) {
  // Top diamond split into a 4x4 checker, with two dirt sides.
  const W = 200
  const top = { x: 100, y: 6 }
  const right = { x: 194, y: 52 }
  const bottom = { x: 100, y: 98 }
  const left = { x: 6, y: 52 }
  const n = 4
  const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
  const pt = (u: number, v: number) => {
    // u along top->right, v along top->left
    const a = lerp(top, right, u)
    return { x: a.x + (left.x - top.x) * v, y: a.y + (left.y - top.y) * v }
  }
  const cells: ReactElement[] = []
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const p = [pt(i / n, j / n), pt((i + 1) / n, j / n), pt((i + 1) / n, (j + 1) / n), pt(i / n, (j + 1) / n)]
      cells.push(
        <polygon key={`${i}-${j}`} points={p.map((q) => `${q.x},${q.y}`).join(' ')} fill={(i + j) % 2 === 0 ? '#6DA34D' : '#4F8A3A'} />,
      )
    }
  const depth = 14
  return (
    <svg viewBox={`0 0 ${W} 116`} width={width} height={(width * 116) / W} aria-hidden="true" style={{ display: 'block' }}>
      <polygon points={`${left.x},${left.y} ${bottom.x},${bottom.y} ${bottom.x},${bottom.y + depth} ${left.x},${left.y + depth}`} fill="#8A5A3B" stroke={INK} strokeWidth="2.5" />
      <polygon points={`${bottom.x},${bottom.y} ${right.x},${right.y} ${right.x},${right.y + depth} ${bottom.x},${bottom.y + depth}`} fill="#6B4A32" stroke={INK} strokeWidth="2.5" />
      {cells}
      <polygon points={`${top.x},${top.y} ${right.x},${right.y} ${bottom.x},${bottom.y} ${left.x},${left.y}`} fill="none" stroke={INK} strokeWidth="2.5" />
      <rect x="62" y="40" width="5" height="5" fill="#E3C58D" stroke={INK} strokeWidth="1" />
      <rect x="140" y="58" width="5" height="5" fill="#C8572B" stroke={INK} strokeWidth="1" />
    </svg>
  )
}

/** Season icons used next to tree memories. */
export function SeasonTree({ season }: { season: Season }) {
  return <PixelTree season={season} scale={1.2} />
}
