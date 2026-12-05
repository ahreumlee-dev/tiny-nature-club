import { useMemo, useState, type ReactElement } from 'react'
import { staticMapUrl } from './api'
import { Tag } from './components'
import { fitView, toImage } from './geo'
import { Animal } from './sprites'
import type { AnimalKind, LatLng } from './types'

// The map is fetched tiny and shown ~3× larger with nearest-neighbour scaling,
// so real streets turn into chunky pixels that match the rest of the app.
const W = 120
const H = 132

function seeded(seed: number) {
  let s = Math.floor(Math.abs(seed)) % 2147483647 || 1
  return () => (s = (s * 48271) % 2147483647) / 2147483647
}

/** A drawn stand-in map for demo mode (no Google key, or the backend is off). */
function DemoMap({ seed }: { seed: number }) {
  const r = seeded(seed)
  const els: ReactElement[] = []
  els.push(<rect key="bg" width={W} height={H} fill="#F3EDE2" />)
  // blocks
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(r() * (W - 14))
    const y = Math.floor(r() * (H - 12))
    els.push(<rect key={`b${i}`} x={x} y={y} width={6 + Math.floor(r() * 10)} height={5 + Math.floor(r() * 8)} fill="#DDD3C2" />)
  }
  // park and river
  const px = 8 + Math.floor(r() * 50)
  const py = 10 + Math.floor(r() * 60)
  els.push(<rect key="park" x={px} y={py} width={34} height={26} fill="#6DA34D" />)
  for (let i = 0; i < 7; i++) els.push(<rect key={`t${i}`} x={px + 3 + Math.floor(r() * 27)} y={py + 3 + Math.floor(r() * 19)} width={3} height={3} fill="#4A7A34" />)
  const ry = 20 + Math.floor(r() * 90)
  els.push(<path key="river" d={`M0 ${ry} L40 ${ry + 6} L80 ${ry + 2} L${W} ${ry + 10} L${W} ${ry + 18} L80 ${ry + 10} L40 ${ry + 14} L0 ${ry + 8} Z`} fill="#5DBEDD" />)
  // road grid
  const roads: number[] = [18 + Math.floor(r() * 10), 58 + Math.floor(r() * 10), 96 + Math.floor(r() * 10)]
  roads.forEach((x, i) => {
    els.push(<rect key={`v${i}`} x={x - 1} y={0} width={5} height={H} fill="#2B2620" />, <rect key={`vf${i}`} x={x} y={0} width={3} height={H} fill="#FFF9EE" />)
  })
  ;[30 + Math.floor(r() * 10), 84 + Math.floor(r() * 12)].forEach((y, i) => {
    els.push(<rect key={`h${i}`} x={0} y={y - 1} width={W} height={5} fill="#2B2620" />, <rect key={`hf${i}`} x={0} y={y} width={W} height={3} fill="#FFF9EE" />)
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pixel-map-img" shapeRendering="crispEdges" aria-hidden="true">
      {els}
    </svg>
  )
}

/** Dotted path made of 2×2 "pixels", so diagonal lines still look pixel-drawn. */
function PixelPath({ a, b }: { a: { x: number; y: number }; b: { x: number; y: number } }) {
  const n = Math.max(1, Math.floor(Math.hypot(b.x - a.x, b.y - a.y) / 5))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pixel-map-overlay" shapeRendering="crispEdges" aria-hidden="true">
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n
        return <rect key={i} x={Math.round(a.x + (b.x - a.x) * t) - 1} y={Math.round(a.y + (b.y - a.y) * t) - 1} width={2} height={2} fill="#C8572B" />
      })}
    </svg>
  )
}

export function PixelMap({
  origin,
  destination,
  kind,
  outfit,
  live,
  label,
}: {
  origin: LatLng
  destination: LatLng
  kind: AnimalKind
  outfit: string[]
  /** true when the backend has a Google key */
  live: boolean
  label?: string
}) {
  const [failed, setFailed] = useState(false)
  const { center, zoom } = useMemo(() => fitView(origin, destination, W, H), [origin, destination])
  const you = toImage(origin, center, zoom, W, H)
  const dest = toImage(destination, center, zoom, W, H)
  const showReal = live && !failed
  const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` })

  return (
    <div className="pixel-map" style={{ aspectRatio: `${W} / ${H}` }}>
      {showReal ? (
        <img className="pixel-map-img" src={staticMapUrl(center.lat, center.lng, zoom, W, H)} alt="Map to your quest spot" onError={() => setFailed(true)} />
      ) : (
        <DemoMap seed={destination.lat * 1e5 + destination.lng * 1e5} />
      )}
      <PixelPath a={you} b={dest} />
      <div className="map-you" style={pct(you)}>
        <span className="map-you-dot" />
        <span className="map-you-label">You</span>
      </div>
      <div className="map-animal bob" style={pct(dest)}>
        <Animal kind={kind} outfit={outfit} scale={2} label="Your companion, waiting at the spot" />
      </div>
      <div className="map-tag">{showReal ? <Tag>Map © Google</Tag> : <Tag tone="yellow">Demo map</Tag>}</div>
      {label && <div className="map-dest-label">{label}</div>}
    </div>
  )
}
