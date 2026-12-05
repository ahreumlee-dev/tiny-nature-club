import { useState } from 'react'
import { Camera } from 'lucide-react'
import { Btn, Scene, ScreenHeader } from '../components'
import { ANIMALS, seasonOf } from '../data'
import { Animal } from '../sprites'
import { useApp } from '../state'
import type { AnimalKind } from '../types'
import { go } from '../router'

// Onboarding: welcome → pick a companion → name it → pet question.
export function Welcome() {
  const { actions } = useApp()
  const [step, setStep] = useState(0)
  const [kind, setKind] = useState<AnimalKind>('fox')
  const [name, setName] = useState('Pip')
  const [hasPet, setHasPet] = useState<boolean | null>(null)

  const finish = (pet: boolean) => {
    actions.onboard(kind, name, pet)
    go('today')
  }
  const skip = () => finish(true)

  return (
    <div className="screen">
      <ScreenHeader title={['Welcome', 'Your companion', 'Name it', 'One last thing'][step]} onClose={step === 0 ? skip : undefined} onBack={step > 0 ? () => setStep(step - 1) : undefined} />
      <div className="screen-body no-pad">
        {step === 0 && (
          <>
            <Scene sky="#5DBEDD" season={seasonOf(Date.now()) === 'winter' ? 'summer' : seasonOf(Date.now())} kind="fox" outfit={[]} height={180} />
            <div className="pad stack">
              <h2 className="display">Tiny Nature Club</h2>
              <p className="body">One small reason a day to step outside, notice something, and remember it.</p>
            </div>
          </>
        )}

        {step === 1 && (
          <div className="pad stack">
            <p className="body">Choose a little animal to look after. It grows its wardrobe as you get outside.</p>
            <div className="animal-grid">
              {ANIMALS.map((a) => (
                <button key={a.kind} className={`panel animal-choice ${kind === a.kind ? 'selected' : ''}`} onClick={() => setKind(a.kind)} aria-pressed={kind === a.kind}>
                  <Animal kind={a.kind} scale={4} />
                  <span>{a.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="pad stack">
            <div className="center">
              <Animal kind={kind} scale={6} />
            </div>
            <label className="field-label" htmlFor="name">
              Its name
            </label>
            <input id="name" className="input" value={name} maxLength={16} onChange={(e) => setName(e.target.value)} autoFocus />
          </div>
        )}

        {step === 3 && (
          <div className="pad stack">
            <p className="body">Do you have a pet? We’ll only offer pet quests if you do.</p>
            <div className="row-2">
              <Btn variant={hasPet === true ? 'primary' : 'secondary'} onClick={() => setHasPet(true)}>
                Yes
              </Btn>
              <Btn variant={hasPet === false ? 'primary' : 'secondary'} onClick={() => setHasPet(false)}>
                No
              </Btn>
            </div>
            <div className="panel panel-grey note">
              <Camera size={16} />
              <p>Quests use your camera inside the app, so every photo is a fresh one. We’ll ask for permission when you take your first photo. Location is only used if you choose it.</p>
            </div>
          </div>
        )}
      </div>
      <div className="screen-footer">
        {step < 3 ? (
          <Btn variant="primary" onClick={() => setStep(step + 1)} disabled={step === 2 && !name.trim()}>
            Next
          </Btn>
        ) : (
          <Btn variant="primary" onClick={() => finish(!!hasPet)} disabled={hasPet === null}>
            Start exploring
          </Btn>
        )}
      </div>
    </div>
  )
}
