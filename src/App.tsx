import { BookOpen, PawPrint, Sun, Users } from 'lucide-react'
import { go, useRoute } from './router'
import { StoreProvider, useApp } from './state'
import { Welcome } from './screens/Welcome'
import { Today } from './screens/Today'
import { Reflect } from './screens/Reflect'
import { Done } from './screens/Done'
import { Friends, PostDetail } from './screens/Friends'
import { Journal, TreeMemory } from './screens/Journal'
import { Companion } from './screens/Companion'

const TABS = [
  { id: 'today', label: 'Today', icon: Sun },
  { id: 'friends', label: 'Friends', icon: Users },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'companion', label: 'Companion', icon: PawPrint },
] as const

function Screens() {
  const { state, toastMsg } = useApp()
  const [page, arg] = useRoute()

  let screen
  if (!state.onboarded) screen = <Welcome />
  else
    switch (page) {
      case 'reflect':
        screen = <Reflect />
        break
      case 'done':
        screen = <Done />
        break
      case 'friends':
        screen = <Friends />
        break
      case 'post':
        screen = <PostDetail id={arg} />
        break
      case 'journal':
        screen = <Journal />
        break
      case 'tree':
        screen = <TreeMemory id={arg} />
        break
      case 'companion':
        screen = <Companion />
        break
      default:
        screen = <Today />
    }

  // Sub-screens (camera flow, post detail, tree memory) hide the tab bar.
  const showNav = state.onboarded && !['reflect', 'done', 'post', 'tree'].includes(page)
  const active = TABS.find((t) => t.id === page)?.id ?? 'today'

  return (
    <div className="phone">
      <div className="phone-screen" key={state.onboarded ? page : 'welcome'}>
        {screen}
      </div>
      {showNav && (
        <nav className="tabbar" aria-label="Main">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`tab-btn ${active === id ? 'active' : ''}`} onClick={() => go(id)} aria-current={active === id ? 'page' : undefined}>
              <Icon size={20} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <div className="stage">
        <Screens />
      </div>
    </StoreProvider>
  )
}
