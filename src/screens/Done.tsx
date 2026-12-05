import { Award, Coins, Flame } from 'lucide-react'
import { Btn, Confetti, Panel, ScreenHeader, StatTile } from '../components'
import { MILESTONES } from '../data'
import { go } from '../router'
import { Animal } from '../sprites'
import { outfitOf, useApp } from '../state'

export function Done() {
  const { state, actions } = useApp()
  const r = state.lastReward

  return (
    <div className="screen">
      <ScreenHeader title="Quest done!" onBack={() => go('today')} />
      <div className="screen-body stack done">
        <Confetti />
        <div className="center hop">
          <Animal kind={state.companion.kind} outfit={outfitOf(state)} scale={5} label={state.companion.name} />
        </div>
        <h2 className="display center-text">Nice one!</h2>
        {r ? (
          <>
            <div className="row-2">
              <StatTile icon={<Coins size={14} className="ic-rust" />} value={`+${r.tokens}`} label="tokens" />
              <StatTile icon={<Flame size={14} className="ic-rust" />} value={r.streak} label="day streak" />
            </div>
            {r.badges.map((b) => {
              const m = MILESTONES.find((x) => x.id === b)!
              return (
                <Panel key={b} tone="yellow" className="badge-row">
                  <Award size={16} />
                  <span className="strong">
                    Badge earned: {m.name} (+{m.reward})
                  </span>
                </Panel>
              )
            })}
          </>
        ) : (
          <p className="body center-text">Your moment is saved.</p>
        )}
        <Btn
          variant="primary"
          onClick={() => {
            actions.clearQuest()
            go('today')
          }}
        >
          Choose another prompt
        </Btn>
        <Btn onClick={() => go('companion')}>Dress {state.companion.name}</Btn>
        <p className="tiny muted center-text">Only ever one prompt at a time. Come back tomorrow to keep your streak going — no pressure.</p>
      </div>
    </div>
  )
}
