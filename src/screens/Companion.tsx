import { useState } from 'react'
import { Award, Check, Coins, Pencil, Shirt } from 'lucide-react'
import { Btn, Panel, Scene, ScreenHeader, SectionLabel, StatTile, Tabs, Tag, longDate } from '../components'
import { ANIMALS, ITEMS, MILESTONES, SLOT_NAME } from '../data'
import { ItemIcon } from '../sprites'
import { milestoneProgress, outfitOf, useApp } from '../state'
import { AccountCard } from '../Account'

type Tab = 'closet' | 'shop' | 'milestones'

export function Companion() {
  const { state, actions } = useApp()
  const [tab, setTab] = useState<Tab>('closet')
  const [preview, setPreview] = useState<string | null>(null)
  const { companion } = state
  const animalName = ANIMALS.find((a) => a.kind === companion.kind)?.name ?? ''

  // Try-on preview from the shop replaces whatever is in the same slot.
  let outfit = outfitOf(state)
  if (preview) {
    const slot = ITEMS.find((i) => i.id === preview)?.slot
    outfit = [...outfit.filter((id) => ITEMS.find((i) => i.id === id)?.slot !== slot), preview]
  }

  const rename = () => {
    const name = window.prompt('Rename your companion', companion.name)
    if (name) actions.renameCompanion(name)
  }

  return (
    <div className="screen">
      <ScreenHeader title="Companion" />
      <div className="screen-body no-pad">
        <Scene sky="#5DBEDD" bubble={preview ? 'Ooh, trying something on…' : `A tiny garden for ${companion.name}.`} season="summer" kind={companion.kind} outfit={outfit} />
        <div className="pad stack">
          <div className="name-row">
            <div>
              <h2 className="display small-display">{companion.name}</h2>
              <p className="tiny muted">
                {animalName} · {state.hasPet ? 'pet quests welcome' : 'no pet quests'}
              </p>
            </div>
            <button className="icon-btn" onClick={rename} aria-label="Rename companion">
              <Pencil size={18} />
            </button>
          </div>
          <div className="grid-2">
            <StatTile icon={<Coins size={14} className="ic-rust" />} value={state.tokens} label="streak tokens" />
            <StatTile icon={<Shirt size={14} className="ic-moss" />} value={state.owned.length} label="closet finds" />
          </div>

          <SectionLabel>Your little corner</SectionLabel>
          <Tabs
            value={tab}
            onChange={(t) => {
              setTab(t)
              setPreview(null)
            }}
            tabs={[
              { id: 'closet', label: 'Closet' },
              { id: 'shop', label: 'Shop' },
              { id: 'milestones', label: 'Milestones' },
            ]}
          />

          {tab === 'closet' && (
            <>
              <p className="small muted">Tap a find to try it on. Your outfit is saved just for you.</p>
              {ITEMS.filter((i) => state.owned.includes(i.id)).map((i) => {
                const worn = state.equipped[i.slot] === i.id
                return (
                  <Panel key={i.id} className="item-card">
                    <div className="item-head">
                      <div className="swatch">
                        <ItemIcon id={i.id} />
                      </div>
                      <div>
                        <div className="strong">{i.name}</div>
                        <div className="tiny muted">{SLOT_NAME[i.slot]}</div>
                      </div>
                      {worn && <Check size={16} className="ic-moss worn-check" aria-label="Wearing" />}
                    </div>
                    <Btn small onClick={() => (worn ? actions.takeOff(i.slot) : actions.wear(i.id))}>
                      {worn ? 'Take off' : 'Wear it'}
                    </Btn>
                  </Panel>
                )
              })}
            </>
          )}

          {tab === 'shop' && (
            <>
              <Panel tone="yellow" className="badge-row">
                <Coins size={16} />
                <span className="small strong">Spend tokens from quests. No real money here.</span>
              </Panel>
              {ITEMS.filter((i) => !state.owned.includes(i.id)).map((i) => (
                <Panel key={i.id} className="item-card">
                  <div className="item-head">
                    <div className="swatch">
                      <ItemIcon id={i.id} />
                    </div>
                    <div>
                      <div className="strong">{i.name}</div>
                      <div className="tiny muted">
                        {SLOT_NAME[i.slot]}
                        {i.seasonal ? ' · seasonal' : ''}
                      </div>
                    </div>
                    <span className="price">
                      <Coins size={12} /> {i.price}
                    </span>
                  </div>
                  <div className="row-2">
                    <Btn small onClick={() => setPreview(preview === i.id ? null : i.id)}>
                      {preview === i.id ? 'Stop preview' : 'Try on'}
                    </Btn>
                    <Btn
                      small
                      variant="primary"
                      disabled={state.tokens < i.price}
                      onClick={() => {
                        actions.buy(i.id)
                        setPreview(null)
                        actions.toast(`${i.name} added to your closet`)
                      }}
                    >
                      {state.tokens < i.price ? `Need ${i.price - state.tokens} more` : 'Buy'}
                    </Btn>
                  </div>
                </Panel>
              ))}
              {ITEMS.every((i) => state.owned.includes(i.id)) && <p className="small muted">You’ve collected everything. More seasonal items soon.</p>}
            </>
          )}

          {tab === 'milestones' && (
            <>
              {MILESTONES.map((m) => {
                const at = state.milestones[m.id]
                return (
                  <Panel key={m.id} className={`milestone ${at ? 'earned' : ''}`}>
                    <div className={`badge-pin ${at ? '' : 'locked'}`}>
                      <Award size={18} />
                    </div>
                    <div className="grow">
                      <div className="strong">{m.name}</div>
                      <div className="tiny muted">{m.description}</div>
                    </div>
                    <div className="milestone-state">{at ? <Tag tone="yellow">{longDate(at)}</Tag> : <span className="tiny muted">{milestoneProgress(state, m.id)}</span>}</div>
                  </Panel>
                )
              })}
              <p className="tiny muted">No leaderboards. Milestones are just for you.</p>
            </>
          )}

          <SectionLabel>Account</SectionLabel>
          <AccountCard />

          <button
            className="link tiny reset"
            onClick={() => {
              if (window.confirm('Reset all demo data on this device?')) actions.reset()
            }}
          >
            Reset demo data
          </button>
        </div>
      </div>
    </div>
  )
}
