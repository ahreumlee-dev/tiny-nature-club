import { useState } from 'react'
import { Clock, LocateFixed, MapPin, RefreshCw } from 'lucide-react'
import { Btn, Chips, Panel, Sheet, Tag } from './components'
import { DEMO_ORIGIN, DISTANCES, WALK_TIMES } from './data'
import { currentPosition, findSpots, type PlannedSpot } from './geo'
import { PixelMap } from './PixelMap'
import { outfitOf, useApp } from './state'
import type { LatLng } from './types'

type Step = 'choose' | 'loading' | 'preview'

const fmtDistance = (m: number) => (m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${m} m`)

export function LocationPlanner({ onClose }: { onClose: () => void }) {
  const { state, actions, server } = useApp()
  const [maxM, setMaxM] = useState(1000)
  const [maxMin, setMaxMin] = useState(20)
  const [step, setStep] = useState<Step>('choose')
  const [error, setError] = useState<string | null>(null)
  const [origin, setOrigin] = useState<LatLng | null>(null)
  const [spots, setSpots] = useState<PlannedSpot[]>([])
  const [i, setI] = useState(0)
  const [source, setSource] = useState<'google' | 'demo' | 'offline'>('demo')

  const search = async (useDemoOrigin: boolean) => {
    setError(null)
    setStep('loading')
    let from: LatLng = DEMO_ORIGIN
    if (!useDemoOrigin) {
      try {
        from = await currentPosition()
      } catch (e) {
        setError(`${(e as Error).message} You can use the demo location instead.`)
        setStep('choose')
        return
      }
    }
    const r = await findSpots(from, maxM, maxMin)
    if (!r.spots.length) {
      setError('No public places found in that range. Try a longer walk.')
      setStep('choose')
      return
    }
    setOrigin(from)
    setSpots(r.spots)
    setSource(r.source)
    setI(0)
    setStep('preview')
  }

  const spot = spots[i]

  return (
    <Sheet
      title={step === 'preview' ? 'Your quest spot' : 'Plan a little walk'}
      onClose={onClose}
      footer={
        step === 'choose' ? (
          <div className="stack-s">
            <Btn variant="primary" icon={<LocateFixed size={14} />} onClick={() => search(false)}>
              Use my location
            </Btn>
            <Btn onClick={() => search(true)}>Use demo location</Btn>
          </div>
        ) : step === 'preview' && spot && origin ? (
          <div className="stack-s">
            <Btn
              variant="primary"
              onClick={() => {
                actions.startLocationQuest(spot, origin)
                onClose()
              }}
            >
              Start this quest
            </Btn>
            <div className="row-2">
              <Btn small onClick={() => setStep('choose')}>
                Change range
              </Btn>
              <Btn small icon={<RefreshCw size={12} />} disabled={spots.length < 2} onClick={() => setI((i + 1) % spots.length)}>
                Another spot
              </Btn>
            </div>
          </div>
        ) : undefined
      }
    >
      {step === 'choose' && (
        <>
          <p className="small">We’ll find a public place within your range. Your animal waits there for you to take a photo.</p>
          <div>
            <div className="field-label">
              <MapPin size={12} /> How far?
            </div>
            <Chips value={maxM} onChange={setMaxM} options={DISTANCES.map((d) => ({ id: d.m, label: d.label }))} />
          </div>
          <div>
            <div className="field-label">
              <Clock size={12} /> How long a walk (one way)?
            </div>
            <Chips value={maxMin} onChange={setMaxMin} options={WALK_TIMES.map((t) => ({ id: t, label: `${t} min` }))} />
          </div>
          {error && (
            <Panel tone="yellow">
              <p className="small">{error}</p>
            </Panel>
          )}
          <p className="tiny muted">Location is used once, only to find this spot. It is never tracked in the background or shown in your posts.</p>
        </>
      )}

      {step === 'loading' && <p className="body center-text loading-dots">Looking for a spot</p>}

      {step === 'preview' && spot && origin && (
        <>
          <PixelMap origin={origin} destination={spot.destination} kind={state.companion.kind} outfit={outfitOf(state)} live={server?.maps === 'google'} />
          <div className="stack-s">
            <div className="spot-head">
              <h2 className="quest-title">{spot.destination.name}</h2>
              {source !== 'google' && <Tag tone="yellow">Demo place</Tag>}
            </div>
            <p className="small muted">
              About {spot.destination.walkMin} min walk · {fmtDistance(spot.destination.distanceM)} away
            </p>
            <p className="body strong">{spot.prompt}</p>
          </div>
        </>
      )}
    </Sheet>
  )
}

export { fmtDistance }
