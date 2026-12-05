import type { AnimalKind, CategoryId, Item, Milestone, Prompt, Season, State } from './types'

export const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.svg`

export const CATEGORIES: { id: CategoryId; name: string; blurb: string }[] = [
  { id: 'nature', name: 'Nature & trees', blurb: 'Leaves, bark, the same tree over time' },
  { id: 'sky', name: 'Sky & weather', blurb: 'Clouds, light, rain from a safe spot' },
  { id: 'pets', name: 'Pets', blurb: 'Your pet, outdoors' },
  { id: 'friends', name: 'Friends & family', blurb: 'A shared moment outside' },
  { id: 'movement', name: 'Movement', blurb: 'From a walk, run or outdoor workout' },
  { id: 'location', name: 'Location quest', blurb: 'A detail from a public place nearby' },
]

export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.name ?? id

export const PROMPTS: Record<CategoryId, Prompt[]> = {
  nature: [
    { text: 'Find a tree with an interesting shape.', see: ["a photo of a tree", "a photo of a tree with an unusual shape"] },
    { text: 'Photograph the same tree you recorded earlier.', see: ["a photo of a tree", "a photo of a big tree"], needsTree: true },
    { text: 'Find a leaf with an interesting colour.', see: ["a photo of a leaf", "a close-up photo of a colourful leaf"] },
    { text: 'Get close to some bark and capture its texture.', see: ["a close-up photo of tree bark", "a photo of wood texture"] },
    { text: 'Find something green growing where you didn’t expect it.', see: ["a photo of a plant growing", "a photo of moss or weeds in a crack"] },
  ],
  sky: [
    { text: 'Capture today’s sky.', see: ["a photo of the sky", "a photo of clouds"] },
    { text: 'Capture the sky at sunset.', see: ["a photo of a sunset", "a photo of the sky at sunset"] },
    { text: 'Find a cloud with a shape worth sharing.', see: ["a photo of clouds in the sky", "a photo of a cloud"] },
    { text: 'Photograph rain or puddles from somewhere sheltered.', see: ["a photo of rain", "a photo of puddles", "a photo of a rainy street"] },
  ],
  pets: [
    { text: 'Take a photo of your pet outdoors.', see: ["a photo of a pet outdoors", "a photo of a dog outside", "a photo of a cat outside"] },
    { text: 'Capture your pet enjoying a walk.', see: ["a photo of a dog on a walk", "a photo of a pet on a lead outdoors"] },
    { text: 'Find your pet’s favourite outdoor spot.', see: ["a photo of a pet outdoors", "a photo of a dog in a park"] },
  ],
  friends: [
    { text: 'Capture a shared outdoor moment, with everyone’s consent.', see: ["a photo of friends together outdoors", "a photo of people outside"] },
    { text: 'Take a walk with someone and photograph where you ended up.', see: ["a photo of a view on a walk", "a photo of people outdoors"] },
    { text: 'Find a bench and share it with someone for ten minutes.', see: ["a photo of a park bench", "a photo of people sitting on a bench"] },
  ],
  movement: [
    { text: 'Take a photo of somewhere your walk took you today.', see: ["a photo taken on a walk", "a photo of a path or street"] },
    { text: 'Photograph the view at the halfway point of a walk or run.', see: ["a photo of a view outdoors", "a photo of a path or trail"] },
    { text: 'Find a set of outdoor steps and capture them.', see: ["a photo of outdoor steps", "a photo of stairs outside"] },
  ],
  location: [
    { text: 'Visit a public place nearby and photograph a small detail.', see: ["a photo of an outdoor public place", "a close-up photo of a detail outdoors"] },
    { text: 'Find the oldest-looking thing in a nearby park.', see: ["a photo of an old object in a park", "a photo of a park"] },
    { text: 'Visit somewhere with water and capture a reflection.', see: ["a photo of a reflection in water", "a photo of a river or pond"] },
  ],
}

export const JOURNAL_PROMPTS = [
  'What’s one thing you’re grateful for today?',
  'What’s one thing you noticed out here that you’d normally walk past?',
  'Describe how you feel right now in one word.',
  'What sound can you hear right now?',
  'Who would you want to show this place to?',
  'What’s one small thing that went well today?',
]

export const DEMO_PHOTO: Record<CategoryId, string> = {
  nature: photo('oak-summer'),
  sky: photo('sky-calm'),
  pets: photo('meadow-path'),
  friends: photo('sunset-trees'),
  movement: photo('canal-path'),
  location: photo('meadow-path'),
}

// Used when location is off or the backend isn't running (Westminster, London).
export const DEMO_ORIGIN = { lat: 51.5007, lng: -0.1246 }

export const DISTANCES = [
  { m: 500, label: '500 m' },
  { m: 1000, label: '1 km' },
  { m: 2000, label: '2 km' },
  { m: 3000, label: '3 km' },
]
export const WALK_TIMES = [10, 20, 30, 45]

export const DEMO_PLACES = [
  { name: 'Botanic Gardens', distance: '1.2 km' },
  { name: 'Riverside path', distance: '600 m' },
  { name: 'Community park', distance: '350 m' },
  { name: 'Hilltop lookout', distance: '2.4 km' },
]

export const ANIMALS: { kind: AnimalKind; name: string }[] = [
  { kind: 'fox', name: 'Fox' },
  { kind: 'rabbit', name: 'Rabbit' },
  { kind: 'hedgehog', name: 'Hedgehog' },
  { kind: 'bird', name: 'Bird' },
]

export const ITEMS: Item[] = [
  { id: 'red-beanie', name: 'Red beanie', slot: 'hat', price: 20 },
  { id: 'snowy-beanie', name: 'Snowy beanie', slot: 'hat', price: 25, seasonal: true },
  { id: 'straw-hat', name: 'Straw hat', slot: 'hat', price: 30 },
  { id: 'flower-crown', name: 'Flower crown', slot: 'hat', price: 35, seasonal: true },
  { id: 'moss-scarf', name: 'Moss scarf', slot: 'scarf', price: 15 },
  { id: 'sunny-scarf', name: 'Sunny scarf', slot: 'scarf', price: 20 },
  { id: 'tiny-satchel', name: 'Tiny satchel', slot: 'bag', price: 30 },
]

export const SLOT_NAME = { hat: 'Hat', scarf: 'Scarf', bag: 'Bag' } as const

export const MILESTONES: Milestone[] = [
  { id: 'first-quest', name: 'First Quest', description: 'Share your first photo.', reward: 10 },
  { id: 'weather-watcher', name: 'Weather Watcher', description: 'Complete a sky or weather prompt.', reward: 15 },
  { id: 'green-explorer', name: 'Green Explorer', description: 'Complete quests in three different places.', reward: 20 },
  { id: 'tree-friend', name: 'Tree Friend', description: 'Record three photos of the same tree.', reward: 25 },
  { id: 'keen-observer', name: 'Keen Observer', description: 'Complete prompts from three categories.', reward: 20 },
  { id: 'grateful-heart', name: 'Grateful Heart', description: 'Answer seven journal prompts.', reward: 25 },
  { id: 'hour-outside', name: 'Hour Outside', description: 'Log 60 minutes outside in one week.', reward: 25 },
]

export interface Weather {
  kind: 'sunny' | 'cloudy' | 'rain' | 'snow'
  text: string
  sky: string
}
// Mock weather, clearly labelled in the UI. Picked by day so it changes but stays stable within a day.
const WEATHER: Weather[] = [
  { kind: 'cloudy', text: 'Cloudy, 6°C. Light rain later, try a sky photo from somewhere sheltered.', sky: '#B9BAB0' },
  { kind: 'sunny', text: 'Sunny, 14°C. A good day to find a tree with an interesting shape.', sky: '#5DBEDD' },
  { kind: 'rain', text: 'Rain nearby. Try a rain photo from a window or somewhere sheltered.', sky: '#8F9AA0' },
]
export function todaysWeather(now = new Date()): Weather {
  const day = Math.floor(now.getTime() / 86_400_000)
  return WEATHER[day % WEATHER.length]
}

export function seasonOf(ts: number): Season {
  const m = new Date(ts).getMonth()
  if (m >= 2 && m <= 4) return 'spring'
  if (m >= 5 && m <= 7) return 'summer'
  if (m >= 8 && m <= 10) return 'autumn'
  return 'winter'
}

// ---------- Seed data ----------
const DAY = 86_400_000
const MIN = 60_000

export function dayKey(ts: number) {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function seedState(now = Date.now()): State {
  const ago = (days: number, hour = 17) => {
    const d = new Date(now - days * DAY)
    d.setHours(hour, 0, 0, 0)
    return d.getTime()
  }
  return {
    version: 1,
    onboarded: false,
    companion: { kind: 'fox', name: 'Pip' },
    hasPet: true,
    tokens: 70,
    streak: 3,
    bestStreak: 5,
    lastQuestDay: dayKey(now - DAY),
    quest: null,
    trees: [{ id: 'oak', name: 'Big oak by the station', createdAt: ago(231) }],
    friends: [
      { id: 'maya', name: 'Maya Chen', animal: 'rabbit', status: 'approved' },
      { id: 'leo', name: 'Leo Park', animal: 'hedgehog', status: 'approved' },
      { id: 'ana', name: 'Ana Silva', animal: 'bird', status: 'approved' },
      { id: 'sam', name: 'Sam Ortiz', animal: 'fox', status: 'request-in' },
    ],
    posts: [
      // My own moments (Journal)
      {
        id: 'p-me-1', userId: 'me', category: 'movement', questPrompt: 'Take a photo of somewhere your walk took you today.',
        photo: photo('canal-path'), journal: 'Found a new path by the canal.', shareJournal: true, minutes: 30, place: 'Canal towpath',
        createdAt: ago(1), likes: ['maya'], comments: [],
      },
      {
        id: 'p-me-2', userId: 'me', category: 'nature', questPrompt: 'Photograph the same tree you recorded earlier.',
        photo: photo('oak-winter'), journal: 'Wind in the bare branches.', shareJournal: true, minutes: 15, place: 'Station Road', treeId: 'oak',
        createdAt: ago(2), likes: ['leo', 'ana'], comments: [],
      },
      {
        id: 'p-me-3', userId: 'me', category: 'sky', questPrompt: 'Capture the sky at sunset.',
        photo: photo('sunset-trees'), journal: 'A quiet ten minutes before dinner.', shareJournal: false, minutes: 15, place: 'Back garden',
        createdAt: ago(3, 16), likes: [], comments: [],
      },
      {
        id: 'p-me-4', userId: 'me', category: 'nature', questPrompt: 'Photograph the same tree you recorded earlier.',
        photo: photo('oak-autumn'), journal: 'Warm socks and a slow walk home.', shareJournal: false, minutes: 20, place: 'Station Road', treeId: 'oak',
        createdAt: ago(56), likes: [], comments: [],
      },
      {
        id: 'p-me-5', userId: 'me', category: 'nature', questPrompt: 'Photograph the same tree you recorded earlier.',
        photo: photo('oak-summer'), journal: 'Pigeons and a far-off ice cream van.', shareJournal: false, minutes: 30, place: 'Station Road', treeId: 'oak',
        createdAt: ago(146), likes: [], comments: [],
      },
      {
        id: 'p-me-6', userId: 'me', category: 'nature', questPrompt: 'Find a tree with an interesting shape.',
        photo: photo('oak-spring'), journal: 'Tiny new leaves, almost glowing.', shareJournal: false, minutes: 15, place: 'Station Road', treeId: 'oak',
        createdAt: ago(231), likes: [], comments: [],
      },
      // Friends
      {
        id: 'p-maya-1', userId: 'maya', category: 'sky', questPrompt: 'Capture today’s sky.', photo: photo('sky-calm'),
        journal: 'Calm.', shareJournal: true, minutes: 15, place: 'Hampstead Heath', createdAt: now - 43 * MIN,
        likes: ['leo', 'ana'],
        comments: [
          { id: 'c1', userId: 'leo', text: 'That pink!', createdAt: now - 30 * MIN },
          { id: 'c2', userId: 'ana', text: 'Saving this as my wallpaper.', createdAt: now - 20 * MIN },
        ],
      },
      {
        id: 'p-maya-2', userId: 'maya', category: 'nature', questPrompt: 'Find a leaf with an interesting colour.', photo: photo('leaf-red'),
        journal: 'Still holding on in December.', shareJournal: true, minutes: 10, createdAt: now - 26 * 60 * MIN,
        likes: ['me'], comments: [],
      },
      {
        id: 'p-leo-1', userId: 'leo', category: 'movement', questPrompt: 'Photograph the view at the halfway point of a walk or run.',
        photo: photo('meadow-path'), journal: 'Legs tired, head clear.', shareJournal: true, minutes: 45, place: 'Riverside path',
        createdAt: now - 5 * 60 * MIN, likes: ['maya'], comments: [{ id: 'c3', userId: 'maya', text: 'Where is this?!', createdAt: now - 4 * 60 * MIN }],
      },
      {
        id: 'p-ana-1', userId: 'ana', category: 'sky', questPrompt: 'Capture the sky at sunset.', photo: photo('sunset-trees'),
        shareJournal: false, minutes: 15, createdAt: now - 30 * 60 * MIN, likes: [], comments: [],
      },
    ],
    owned: ['red-beanie', 'snowy-beanie', 'moss-scarf'],
    equipped: { hat: 'snowy-beanie', scarf: 'moss-scarf' },
    // Already earned before the demo starts; Hour Outside and Grateful Heart are still to come.
    milestones: {
      'first-quest': ago(231),
      'weather-watcher': ago(3),
      'green-explorer': ago(3),
      'tree-friend': ago(56),
      'keen-observer': ago(3),
    },
    lastReward: null,
  }
}
