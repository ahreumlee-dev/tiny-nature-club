import { useState } from 'react'
import { CloudUpload, LogOut, UserRound } from 'lucide-react'
import { Btn, Panel, Sheet, Tabs } from './components'
import { useApp } from './state'

/** Account card for the Companion tab: save progress to the backend database. */
export function AccountCard() {
  const { account, actions, server, syncedAt } = useApp()
  const [open, setOpen] = useState(false)

  if (account) {
    return (
      <Panel className="account-card">
        <UserRound size={18} />
        <div className="grow">
          <div className="strong">@{account.username}</div>
          <div className="tiny muted">{syncedAt ? `Progress saved ${new Date(syncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Saving progress…'}</div>
        </div>
        <button className="icon-btn" onClick={actions.logOut} aria-label="Log out">
          <LogOut size={18} />
        </button>
      </Panel>
    )
  }
  return (
    <>
      <Panel tone="grey" className="account-card">
        <CloudUpload size={18} />
        <div className="grow">
          <div className="strong small">Save your progress</div>
          <div className="tiny muted">{server ? 'Keep your streak, closet and journal if you switch phones.' : 'The server isn’t running, so progress stays on this device.'}</div>
        </div>
        <Btn small full={false} disabled={!server} onClick={() => setOpen(true)}>
          Sign in
        </Btn>
      </Panel>
      {open && <AccountSheet onClose={() => setOpen(false)} />}
    </>
  )
}

function AccountSheet({ onClose }: { onClose: () => void }) {
  const { actions } = useApp()
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async () => {
    setBusy(true)
    setError(null)
    try {
      if (mode === 'signup') await actions.signUp(username, password, displayName)
      else {
        const hadSaved = await actions.logIn(username, password)
        if (!hadSaved) actions.toast('No saved progress yet. This device’s progress will be saved.')
      }
      onClose()
    } catch (e) {
      setError((e as Error).message || 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Sheet
      title={mode === 'signup' ? 'Create an account' : 'Log in'}
      onClose={onClose}
      footer={
        <Btn variant="primary" onClick={submit} disabled={busy || username.length < 3 || password.length < (mode === 'signup' ? 8 : 1)}>
          {busy ? 'One moment…' : mode === 'signup' ? 'Create account' : 'Log in'}
        </Btn>
      }
    >
      <Tabs
        value={mode}
        onChange={(m) => {
          setMode(m)
          setError(null)
        }}
        tabs={[
          { id: 'signup', label: 'New here' },
          { id: 'login', label: 'I have an account' },
        ]}
      />
      <label className="field-label" htmlFor="acct-user">
        Username
      </label>
      <input id="acct-user" className="input" autoComplete="username" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value.toLowerCase())} placeholder="e.g. pip_walks" />
      {mode === 'signup' && (
        <>
          <label className="field-label" htmlFor="acct-name">
            Name friends see (optional)
          </label>
          <input id="acct-name" className="input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="e.g. Sam" />
        </>
      )}
      <label className="field-label" htmlFor="acct-pass">
        Password
      </label>
      <input id="acct-pass" className="input" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === 'signup' ? 'At least 8 characters' : ''} />
      {error && (
        <Panel tone="yellow">
          <p className="small">{error}</p>
        </Panel>
      )}
      <p className="tiny muted">{mode === 'signup' ? 'This device’s progress is saved to your new account.' : 'Logging in loads your saved progress onto this device.'}</p>
    </Sheet>
  )
}
