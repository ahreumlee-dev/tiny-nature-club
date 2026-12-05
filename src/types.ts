export type AnimalKind = 'fox' | 'rabbit' | 'hedgehog' | 'bird'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type CategoryId = 'nature' | 'sky' | 'pets' | 'friends' | 'movement' | 'location'
export type Slot = 'hat' | 'scarf' | 'bag'

export interface Prompt {
  text: string
  /** Only offered once the user has at least one tree-memory label. */
  needsTree?: boolean
}

export interface Quest {
  id: string
  category: CategoryId
  prompt: string
  journalPrompt: string
  startedAt: number
  expiresAt: number
  status: 'active' | 'completed' | 'closed'
  needsTree?: boolean
}

export interface Comment {
  id: string
  userId: string
  text: string
  createdAt: number
}

export interface Post {
  id: string
  userId: string // 'me' or a friend id
  questPrompt: string
  category: CategoryId
  photo: string
  demoPhoto?: boolean
  journal?: string
  shareJournal: boolean
  minutes?: number
  place?: string
  treeId?: string
  createdAt: number
  likes: string[]
  comments: Comment[]
}

export interface Friend {
  id: string
  name: string
  animal: AnimalKind
  status: 'approved' | 'request-in' | 'request-out'
}

export interface TreeLabel {
  id: string
  name: string
  createdAt: number
}

export interface Item {
  id: string
  name: string
  slot: Slot
  price: number
  seasonal?: boolean
}

export interface Milestone {
  id: string
  name: string
  description: string
  reward: number
}

export interface Reward {
  tokens: number
  streak: number
  badges: string[]
  postId: string
}

export interface State {
  version: number
  onboarded: boolean
  companion: { kind: AnimalKind; name: string }
  hasPet: boolean
  tokens: number
  streak: number
  bestStreak: number
  lastQuestDay: string | null
  quest: Quest | null
  posts: Post[]
  friends: Friend[]
  trees: TreeLabel[]
  owned: string[]
  equipped: Partial<Record<Slot, string>>
  milestones: Record<string, number>
  lastReward: Reward | null
}
