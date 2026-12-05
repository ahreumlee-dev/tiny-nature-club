import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ITEMS, JOURNAL_PROMPTS, MILESTONES, PROMPTS, CATEGORIES, dayKey, seedState } from './data'
import type { AnimalKind, CategoryId, Post, Quest, Reward, Slot, State } from './types'

const KEY = 'tiny-nature-club/v1'
const DAY = 86_400_000
const QUEST_MS = 24 * 60 * 60 * 1000

const uid = () => Math.random().toString(36).slice(2, 10)
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const s = JSON.parse(raw) as State
      if (s.version === 1) return s
    }
  } catch {
    /* fall through to fresh demo data */
  }
  return demoStart()
}

// First visit only: ?demo skips onboarding, ?demo=quest also starts a locked sky quest.
// Handy for presenting; saved progress always wins over the link.
function demoStart(): State {
  const s = seedState()
  const demo = new URLSearchParams(window.location.search).get('demo')
  if (demo === null) return s
  s.onboarded = true
  if (demo === 'quest') {
    const now = Date.now()
    const startedAt = now - (2 * 60 + 51) * 60_000
    s.quest = {
      id: 'demo-quest',
      category: 'sky',
      prompt: 'Capture today’s sky.',
      journalPrompt: 'Describe how you feel right now in one word.',
      startedAt,
      expiresAt: startedAt + QUEST_MS,
      status: 'active',
    }
  }
  return s
}

// ---------- Selectors ----------
export const myPosts = (s: State) => s.posts.filter((p) => p.userId === 'me').sort((a, b) => b.createdAt - a.createdAt)

export function weekStats(s: State, now = Date.now()) {
  const week = myPosts(s).filter((p) => now - p.createdAt < 7 * DAY)
  return {
    streak: s.streak,
    minutes: week.reduce((n, p) => n + (p.minutes ?? 0), 0),
    quests: week.length,
    journal: week.filter((p) => p.journal?.trim()).length,
  }
}

function earnedMilestones(s: State): string[] {
  const mine = myPosts(s)
  const checks: Record<string, boolean> = {
    'first-quest': mine.length >= 1,
    'weather-watcher': mine.some((p) => p.category === 'sky'),
    'green-explorer': new Set(mine.map((p) => p.place?.trim().toLowerCase()).filter(Boolean)).size >= 3,
    'tree-friend': s.trees.some((t) => mine.filter((p) => p.treeId === t.id).length >= 3),
    'keen-observer': new Set(mine.map((p) => p.category)).size >= 3,
    'grateful-heart': mine.filter((p) => p.journal?.trim()).length >= 7,
    'hour-outside': weekStats(s).minutes >= 60,
  }
  return MILESTONES.filter((m) => checks[m.id] && !s.milestones[m.id]).map((m) => m.id)
}

export function milestoneProgress(s: State, id: string): string {
  const mine = myPosts(s)
  switch (id) {
    case 'green-explorer':
      return `${Math.min(3, new Set(mine.map((p) => p.place?.trim().toLowerCase()).filter(Boolean)).size)}/3 places`
    case 'tree-friend':
      return `${Math.min(3, Math.max(0, ...s.trees.map((t) => mine.filter((p) => p.treeId === t.id).length)))}/3 photos`
    case 'keen-observer':
      return `${Math.min(3, new Set(mine.map((p) => p.category)).size)}/3 categories`
    case 'grateful-heart':
      return `${Math.min(7, mine.filter((p) => p.journal?.trim()).length)}/7 entries`
    case 'hour-outside':
      return `${Math.min(60, weekStats(s).minutes)}/60 min this week`
    default:
      return 'Not yet'
  }
}

// ---------- Context ----------
export interface PostInput {
  photo: string
  demoPhoto: boolean
  journal: string
  shareJournal: boolean
  minutes?: number
  place?: string
  treeId?: string
  newTreeName?: string
}

function useStore() {
  const [state, setState] = useState<State>(load)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const toast = useCallback((msg: string) => {
    setToastMsg(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600)
  }, [])

  // Persist locally. Camera photos are stored as compressed data URLs, so storage can fill up.
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      toast('Storage is full: older photos may not be saved.')
    }
  }, [state, toast])

  // Close a quest once its 24 hours are up (closed, not failed).
  useEffect(() => {
    const check = () =>
      setState((s) => (s.quest && s.quest.status === 'active' && Date.now() > s.quest.expiresAt ? { ...s, quest: { ...s.quest, status: 'closed' } } : s))
    check()
    const t = window.setInterval(check, 30_000)
    return () => window.clearInterval(t)
  }, [])

  const actions = useMemo(
    () => ({
      toast,
      onboard(kind: AnimalKind, name: string, hasPet: boolean) {
        setState((s) => ({ ...s, onboarded: true, companion: { kind, name: name.trim() || 'Pip' }, hasPet }))
      },
      startQuest(choice: CategoryId | 'surprise') {
        setState((s) => {
          if (s.quest?.status === 'active') return s // only one active prompt, ever
          const allowed = (c: CategoryId) => c !== 'pets' || s.hasPet
          const category = choice === 'surprise' ? pick(CATEGORIES.map((c) => c.id).filter(allowed)) : choice
          const prompts = PROMPTS[category].filter((p) => !p.needsTree || s.trees.length > 0)
          const prompt = pick(prompts)
          const now = Date.now()
          const quest: Quest = {
            id: uid(),
            category,
            prompt: prompt.text,
            needsTree: prompt.needsTree,
            journalPrompt: pick(JOURNAL_PROMPTS),
            startedAt: now,
            expiresAt: now + QUEST_MS,
            status: 'active',
          }
          return { ...s, quest }
        })
      },
      clearQuest() {
        setState((s) => (s.quest?.status === 'active' ? s : { ...s, quest: null }))
      },
      // The reward is read from state.lastReward on the Quest done screen.
      post(input: PostInput) {
        setState((s) => {
          if (!s.quest || s.quest.status !== 'active') return s
          const now = Date.now()
          let trees = s.trees
          let treeId = input.treeId
          if (input.newTreeName?.trim()) {
            treeId = uid()
            trees = [...trees, { id: treeId, name: input.newTreeName.trim(), createdAt: now }]
          }
          const post: Post = {
            id: uid(),
            userId: 'me',
            questPrompt: s.quest.prompt,
            category: s.quest.category,
            photo: input.photo,
            demoPhoto: input.demoPhoto,
            journal: input.journal.trim() || undefined,
            shareJournal: input.shareJournal && !!input.journal.trim(),
            minutes: input.minutes,
            place: input.place?.trim() || undefined,
            treeId,
            createdAt: now,
            likes: [],
            comments: [],
          }
          // Streak: consecutive days with a completed quest. Missing a day resets the count, never the tokens.
          const today = dayKey(now)
          const yesterday = dayKey(now - DAY)
          const streak = s.lastQuestDay === today ? s.streak : s.lastQuestDay === yesterday ? s.streak + 1 : 1
          const next: State = { ...s, trees, posts: [post, ...s.posts], streak, bestStreak: Math.max(s.bestStreak, streak), lastQuestDay: today, quest: { ...s.quest, status: 'completed' } }
          const badges = earnedMilestones(next)
          const milestones = { ...next.milestones }
          badges.forEach((b) => (milestones[b] = now))
          const tokens = 10 + streak * 2 + badges.reduce((n, b) => n + (MILESTONES.find((m) => m.id === b)?.reward ?? 0), 0)
          const reward: Reward = { tokens, streak, badges, postId: post.id }
          return { ...next, milestones, tokens: next.tokens + tokens, lastReward: reward }
        })
      },
      toggleLike(postId: string) {
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) => (p.id !== postId ? p : { ...p, likes: p.likes.includes('me') ? p.likes.filter((l) => l !== 'me') : [...p.likes, 'me'] })),
        }))
      },
      comment(postId: string, text: string) {
        if (!text.trim()) return
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) => (p.id !== postId ? p : { ...p, comments: [...p.comments, { id: uid(), userId: 'me', text: text.trim(), createdAt: Date.now() }] })),
        }))
      },
      approve(friendId: string) {
        setState((s) => ({ ...s, friends: s.friends.map((f) => (f.id === friendId ? { ...f, status: 'approved' } : f)) }))
      },
      decline(friendId: string) {
        setState((s) => ({ ...s, friends: s.friends.filter((f) => f.id !== friendId) }))
      },
      addFriend(name: string) {
        if (!name.trim()) return
        const kinds: AnimalKind[] = ['fox', 'rabbit', 'hedgehog', 'bird']
        setState((s) => ({ ...s, friends: [...s.friends, { id: uid(), name: name.trim(), animal: pick(kinds), status: 'request-out' }] }))
      },
      buy(itemId: string) {
        setState((s) => {
          const item = ITEMS.find((i) => i.id === itemId)
          if (!item || s.owned.includes(itemId) || s.tokens < item.price) return s
          return { ...s, tokens: s.tokens - item.price, owned: [...s.owned, itemId], equipped: { ...s.equipped, [item.slot]: itemId } }
        })
      },
      wear(itemId: string) {
        const item = ITEMS.find((i) => i.id === itemId)
        if (!item) return
        setState((s) => ({ ...s, equipped: { ...s.equipped, [item.slot]: itemId } }))
      },
      takeOff(slot: Slot) {
        setState((s) => {
          const equipped = { ...s.equipped }
          delete equipped[slot]
          return { ...s, equipped }
        })
      },
      renameCompanion(name: string) {
        if (!name.trim()) return
        setState((s) => ({ ...s, companion: { ...s.companion, name: name.trim() } }))
      },
      renameTree(id: string, name: string) {
        if (!name.trim()) return
        setState((s) => ({ ...s, trees: s.trees.map((t) => (t.id === id ? { ...t, name: name.trim() } : t)) }))
      },
      reset() {
        setState(seedState())
      },
    }),
    [toast],
  )

  return { state, actions, toastMsg }
}

type Store = ReturnType<typeof useStore>
const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useStore()
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp outside StoreProvider')
  return v
}

export const outfitOf = (s: State) => Object.values(s.equipped).filter((x): x is string => !!x)
