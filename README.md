# Tiny Nature Club

One small outdoor quest a day, to get you off the scroll and outside.

A mobile-first web prototype for a wellness hackathon. Pick a quest category, get one prompt locked for 24 hours, take a fresh photo in the app's camera, answer a one-line journal prompt, and share it with approved friends only. Streaks earn tokens to dress up a pixel companion. There is no public feed and no endless scroll.

The UI recreates the FlutterFlow prototype (see `design/reference/`) in a retro pixel style, following `design/brief.md`.

## Run it

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the URL Vite prints. To try it on your phone, open the **Network** URL on the same Wi-Fi.

The camera only works on `localhost` or over `https`, which browsers require. On a phone over plain `http`, use **Demo photo**, or deploy it (below).

### Demo links

| Link | What it does |
|---|---|
| `/` | Starts at onboarding |
| `/?demo` | Skips onboarding, with a month of sample data |
| `/?demo=quest` | Also starts a locked “Capture today’s sky.” quest. Best for a live demo |

Demo links only apply on a device's first visit. To start over, use **Reset demo data** at the bottom of the Companion tab.

## What's real and what's demo

| Feature | Status |
|---|---|
| One locked prompt per 24 hours, category choice, Surprise me | Real |
| In-app camera (no gallery upload), retake | Real (browser camera) |
| Journal prompt, minutes outside, private tree labels, location choice | Real |
| Streak, tokens, shop, closet, milestones | Real |
| Friends feed, likes, comments, friend requests | Real, on this device only |
| Weather, nearby places, AI photo check | **Mock**, and labelled as demo in the UI |
| Sample photos (`public/photos/`) | Illustrations made by `npm run photos`. Replace them with real photos |

Everything is saved in the browser's `localStorage`. There is no backend or sign-in yet.

## Project layout

```
src/
  App.tsx           tab bar, routing, phone frame
  state.tsx         app state, streak/token/milestone rules, persistence
  data.ts           prompts, journal prompts, shop items, milestones, seed data
  sprites.tsx       pixel-art animals, outfits, trees, isometric garden
  components.tsx    pixel UI pieces (panels, buttons, photo frame, sheet…)
  screens/          Welcome, Today, Reflect, Done, Friends, Journal, Companion
scripts/gen-photos.mjs   draws the sample photo illustrations
design/                  brief and reference screenshots
```

## Deploy

`npm run build` writes a static site to `dist/`, which runs from any sub-path. Drag `dist/` into Netlify Drop, or import the repo into Vercel or Netlify. The free tiers of these hosts serve the site over https, so the camera works on phones.
