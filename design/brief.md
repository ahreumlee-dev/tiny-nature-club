# Tiny Nature Club — FlutterFlow Prototype Brief

A mobile app that gets people off the scroll and outside, one small daily quest at a time.

## The problem

People are going outside less, and smartphone overuse is a big part of why. Endless feeds fill the spare minutes that used to go to a walk, a look at the sky, or time in a park. This affects every generation that grew up with, or now lives on, a phone:

- **Gen Alpha and Gen Z** (youth and students)
- **Millennials** (young adults)
- **Gen X** (working adults)

Most apps compete for more screen time. Tiny Nature Club uses the phone for one thing: giving you a small reason to step outside, notice something, and remember it.

## How it helps

1. **A reason to go out.** Each day you get one small outdoor photo quest.
2. **A moment to reflect.** Each quest comes with a very short journal prompt, such as "What's one thing you're grateful for?"
3. **A reason to come back.** A kind streak, tokens, and a companion animal to dress up.
4. **A small circle, not a crowd.** You share only with approved friends. There is no public feed and no endless scroll.

## How we measure it

- **Quest streak.** Each completed quest needs a new photo taken in the app's camera on that day. A streak of posts means the user is going out and exploring.
- **Minutes outside.** When posting, the user taps a rough estimate of how long they were out (5, 15, 30 or 60+ minutes). The app adds these up per week. There is no GPS or route tracking.
- **Journal entries.** A count of reflections written: a sign that the app adds a moment of mindfulness, not just another post.

For a pilot, compare minutes outside per week in week 1 with week 4, and ask users one short question at the start and end: "How often did you spend time outdoors for fun this week?"

## Product concept

Each person chooses a quest category and receives a random prompt in that category. The prompt is fixed for 24 hours and shown on their post. Each user has **only one active prompt at a time**. After completing a prompt, they can choose whether to start another and pick its category.

Every quest is paired with a **short journal prompt**. It takes under 30 seconds to answer and can be skipped. Answers are private by default.

Photos must be taken in the app's camera. There is no upload from the photo library. Users share with approved friends and choose whether to tag a place.

Users can optionally label a photo as showing the same tree as an earlier photo. These private **tree-memory labels** let the Journal show the same tree side by side across seasons. AI can suggest whether a photo matches the prompt and what kind of tree it shows. Uncertain results are always shown as suggestions.

Users choose an animal companion and earn tokens through quests, streaks and milestones. They spend tokens on clothes and accessories for the companion. Streaks should feel celebratory, not punishing.

The idea of quick, casual photo sharing comes from apps like BeReal and Locket, but this app centres on quests, reflection, tree memories and the companion. It must not copy another app's interface.

## Quest categories

Users choose a category before receiving a prompt, or pick **Surprise me**. One prompt is randomly assigned within that category. Once shown, it cannot be rerolled and stays valid for 24 hours.

- **Nature & trees:** Find a tree with an interesting shape. Photograph the same tree you recorded earlier.
- **Sky & weather:** Capture today's sky. Photograph rain or snow from a safe place.
- **Pets:** Take a photo of your pet outdoors or on a walk.
- **Friends & family:** Capture a shared outdoor moment, with everyone's consent.
- **Movement:** Take a photo from an outdoor walk, run or workout.
- **Location quest:** Visit a suggested public place nearby and photograph a detail there.

There is no food category. A photo may include the user, for example on a walk or after exercise.

**Prompt rules**
- Weather can inspire suitable prompts. Never encourage going outside in unsafe weather.
- "Surprise me" skips Pets if the user said in onboarding that they have no pet. It skips "same tree as before" prompts until the user has at least one tree-memory label.
- If the 24-hour window expires, mark the quest as closed (not failed) and let the user start a new one.
- Location access is opt-in and used only while the app is open. There is no background tracking.

## Journal prompts

Shown on the quest card, answered after taking the photo. One line, under 30 seconds, skippable. Examples:

- What's one thing you're grateful for today?
- What's one thing you noticed out here that you'd normally walk past?
- Describe how you feel right now in one word.
- What sound can you hear right now?
- Who would you want to show this place to?
- What's one small thing that went well today?

The answer is private by default. The user can tick **Add to my post** to share it with friends as the caption.

## Main journey

1. Open **Today** and choose a category or **Surprise me**.
2. Receive one locked prompt plus its journal prompt, and see the 24-hour countdown.
3. Optionally see weather context or find a nearby public place.
4. Take a new photo in the in-app camera. There is no photo-library upload. Retake if needed.
5. Optionally let AI suggest whether the photo matches the prompt or what tree it shows. Optionally mark it as the same tree as an earlier photo.
6. Answer the journal prompt (or skip).
7. Tap roughly how long you were outside: 5, 15, 30 or 60+ minutes.
8. Choose the location tag (none, or a general place name) and post to friends. Friends can like and comment.
9. Earn tokens and milestone progress. Spend tokens to dress the companion.
10. Choose whether to start another prompt. There is never more than one active prompt.

## Screens

Bottom navigation with four tabs: **Today**, **Friends**, **Journal**, **Companion**.

### 1. Onboarding
- Welcome screen with the app's purpose in one line.
- Choose an animal companion: fox, rabbit, hedgehog or bird.
- Name it.
- Ask "Do you have a pet?" (used to filter prompts).
- Ask for camera permission, with a short explanation. Location permission is asked later, only when a feature needs it.

### 2. Today (quest)
- Before a prompt is assigned: category picker plus **Surprise me**.
- After assignment: the prompt, its category, the journal prompt and a clear 24-hour countdown. The prompt stays locked until it is completed or expires.
- Weather context when available, e.g. "Rain nearby — try a rain photo from somewhere sheltered."
- Actions where relevant: **Find a nearby spot**, **Take photo**.
- A small area with the companion, the current streak and minutes outside this week.
- A short, finite row of the latest friends' posts that ends clearly, with a link to the Friends tab.
- After completing a quest: **Choose another prompt**.

### 3. Camera and AI check
- In-app camera only. No gallery or file picker.
- Capture and retake before continuing.
- AI can suggest whether the photo broadly matches the prompt, and suggest a tree type or a likely earlier tree-memory label. Always labelled as suggestions.
- No face recognition. No inferring sensitive traits. Show a short note while AI is analysing a photo.
- If the camera or AI is unavailable in the prototype, show a clearly labelled demo state with a sample photo so the flow still works.

### 4. Reflect and post
On one screen before posting:
- **Journal answer:** a one-line text field with the journal prompt above it. **Skip** is allowed. Checkbox: **Add to my post**.
- **Same tree?** An optional picker of the user's earlier tree-memory labels, or **New tree**. If an earlier tree is chosen, show the old and new photos side by side.
- **Minutes outside:** chips for 5 / 15 / 30 / 60+.
- **Location:** off by default. Options: **No location** or **General place name** (e.g. "Botanic Gardens"). Exact coordinates are never shared.
- **Audience:** approved friends. A line of text shows exactly who will see the post and its location.

### 5. Friends
- One simple, photo-first gallery of approved friends' posts, newest first. It is finite, with a clear "You're all caught up" end. No ranking or algorithmic recommendations.
- Each post shows the photo, creator, prompt, category, time, optional caption (journal answer if shared) and the general place name if one was shared.
- Likes and comments.
- Add friends by username or invite link. Friend requests must be approved.
- No public feed, no Discover tab, no public profiles.

### 6. Journal (personal, private)
The place to look back on your own moments. It replaces the monthly recap.
- **This week:** streak, minutes outside, quests completed, journal entries written.
- **Timeline:** the user's own photos, each with its prompt and journal answer, shown as real photos in pixel picture frames inside a pixel notebook.
- **Tree memories:** each tree-memory label opens a simple side-by-side or sequence of every photo of that tree, with dates.
- **Gratitude list:** all journal answers in one scrollable list, newest first.

### 7. Companion, streaks and rewards
- The companion shown large in its isometric pixel garden, wearing its current outfit.
- **Closet:** change outfits and accessories that have been unlocked.
- **Reward shop:** spend tokens on clothes, hats, scarves, bags and seasonal accessories. No real-money purchases.
- Completing a quest each day builds a streak. Streaks award tokens. Milestones award extra tokens or exclusive items.
- A missed day may reset the streak count, but tokens and items are never lost. No "you missed a day" warnings.
- A small, satisfying dress-up preview before buying.

### 8. Milestones
Shown on the Companion tab, with saved progress:
- **First Quest** — share your first photo.
- **Weather Watcher** — complete a sky or weather prompt.
- **Green Explorer** — complete quests in three different places.
- **Tree Friend** — record three photos of the same tree.
- **Keen Observer** — complete prompts from three categories.
- **Grateful Heart** — answer seven journal prompts.
- **Hour Outside** — log 60 minutes outside in one week.

No leaderboards or public ranking.

## Visual direction

**Retro pixel art**, in the spirit of early-2000s isometric pixel hangouts like Habbo Hotel: chunky pixel characters, small isometric rooms, bright flat colours and dark outlines. It should feel cosy, playful and a little nostalgic, like a tiny pixel world you look after, not a fitness dashboard or a social feed.

Keep it original. Do not use Habbo Hotel's characters, sprites, furniture, logo, name or screen layouts. Take only the general feel: isometric rooms, pixel avatars, chunky UI.

**Pixel art rules**
- **One pixel grid.** Draw sprites on a small grid (e.g. companions at 32×32, items at 16×16 or 32×32) and scale them only by whole numbers (×3, ×4, ×6) so every pixel stays square and sharp.
- **No smoothing.** Images must be shown with nearest-neighbour scaling (no blur when enlarged).
- **Dark outlines.** Every sprite has a 1-pixel dark outline in Outline Brown, not pure black.
- **Isometric scenes.** Backgrounds such as the companion's garden use a 2:1 isometric grid (2 pixels across for every 1 pixel up).
- **Flat colour and dithering.** No gradients or soft shadows. Use 2–3 flat shades per colour, with checkerboard dithering if a blend is needed.
- **Hard pixel shadows.** UI panels get a solid offset shadow (4px down, 4px right) instead of a blurred one.
- **Real photos stay real.** User photos are never pixelated. They sit inside a chunky pixel frame (like a little framed picture on a pixel wall) so friends can see clearly what was captured.

**Palette** (a limited palette keeps pixel art consistent; add shades only by darkening or lightening these)
- Background cream: #F3EDE2
- Panel white: #FFF9EE
- Outline brown (outlines, body text): #2B2620
- Muted text: #5E574B
- Grass green: #6DA34D
- Deep moss: #3F4F33
- Sky blue: #7EC8E3
- Water blue: #3D7EA6
- Sunflower yellow (tokens, highlights): #F2C641
- Burnt orange (primary buttons, streak flame): #C8572B
- Berry pink (likes, hearts): #D9547A
- Bark brown: #8A5A3B

**Weather tints** (used for the sky in the Today scene and on weather tags)
- Sunny: #F7D774
- Cloudy: #B9BEB8
- Rain: #8F9AA0
- Snow: #E4E1D8
- Night: #2E3557

**Typography** (all free on Google Fonts)
- Headlines and buttons: **Press Start 2P**. Use for short text only, as it is wide and hard to read in long lines.
- Body text, journal prompts and comments: **Pixelify Sans**. A pixel font that is still easy to read at body size.
- Numbers, timers, stat labels and the countdown: **VT323**.
- Keep body text at 16px or larger. If readability suffers in testing, fall back to a plain sans for long text such as comments.

**Screen-by-screen feel**
- **Today:** a small isometric pixel scene at the top (a patch of grass, a tree, the sky tinted by today's weather) with the companion standing in it. The quest card below looks like a pixel notice board or speech bubble.
- **Companion:** the companion's own isometric pixel garden. Equipped clothes show on the sprite. The shop looks like a little pixel market stall.
- **Friends:** each post is a real photo in a pixel picture frame, with the friend's companion sprite as their avatar.
- **Journal:** a pixel notebook with framed photos and hand-lettered pixel dates. Tree memories show the same pixel tree icon changing colour by season next to the real photos.
- **Milestones:** pixel badges, like little enamel pins.

**UI pieces**
- Buttons: rectangular with a 2–3px dark outline and a hard offset shadow. When pressed, the button moves down into its shadow.
- Panels and cards: flat panel white with a pixel outline and notched (stepped) corners instead of rounded ones.
- Icons: 16×16 pixel icons in the same palette. No emoji, no thin-line icons.
- Speech bubbles for the companion's tips, e.g. "Rain nearby! Find a sheltered spot."

**Motion**
- Frame-by-frame sprite animation (2–4 frames): the companion idles, blinks and waves.
- Celebrations: pixel confetti, a token coin spinning, the companion jumping.
- Keep movement snappy and stepped, not smooth and floaty.

**Avoid:** smooth gradients, blurred shadows, rounded modern cards, neon colours, emoji icons and Instagram-like feed layouts. Text must stay legible on every background.

## Data model

Suggested collections (Firestore or Supabase tables):

- **users** — display name, username, companion type, companion name, has pet, tokens, current streak, best streak, last quest date, equipped items.
- **quests** — user, category, prompt text, journal prompt text, started at, expires at, status (active / completed / closed).
- **posts** — user, quest, photo, prompt text, category, journal answer, share journal answer (yes/no), minutes outside, place name (optional), tree-memory label (optional), AI suggestion text (optional), created at.
- **tree_labels** — user, name (e.g. "Big oak by the station"), first photo, created at. Private to the user.
- **friendships** — requester, recipient, status (pending / approved).
- **likes** and **comments** — post, user, text (comments), created at.
- **shop_items** — name, type (hat, scarf, bag…), image, price, seasonal (yes/no).
- **owned_items** — user, item.
- **milestones** — user, milestone id, progress, completed at.
- **prompt_bank** — category, prompt text, weather condition (optional), needs earlier tree (yes/no).
- **journal_prompt_bank** — prompt text.

## Prototype behaviour and demo data

- The core flow must be clickable end to end: onboarding, choose a category, receive one locked prompt, countdown, mock weather and nearby place, capture or retake a photo, AI suggestion, journal answer, minutes outside, location choice, post to friends, like/comment, same-tree label, complete quest, choose another, streak and token update, dress the companion, earn a milestone, view the Journal.
- Seed a demo account with about four weeks of posts, journal answers, minutes outside, a tree photographed in three seasons, three friends with posts, and a stocked shop, so the app looks lived-in.
- No sign-in or API keys needed for the first demo. Clearly label mock weather, places and AI results.
- If location permission is denied, let the user type a place name. If weather or places are unavailable, use mock data.
- Empty states: new user, no friends yet, first tree-memory label, empty Journal.

## Success criteria

A new user can pick a companion, start one category-based quest, understand its 24-hour deadline, take a new photo in the app, answer a short journal prompt, log minutes outside, choose a safe audience and optional place name, share with friends, interact with them, earn a streak reward, dress their companion and see their week in the Journal. There is no public feed, no public profile and no endless scrolling.

---

## FlutterFlow build stages

Build in this order. Each stage should end with something you can run on a phone and demo.

### Stage 1 — Foundation (theme and navigation)
- Create the project. Set the theme colours and add the three fonts (Press Start 2P, Pixelify Sans, VT323) from Google Fonts.
- Get the art in early: companion sprites (with 2–4 idle frames), item sprites, 16×16 icons, the isometric garden backgrounds and the pixel frame. Free pixel editors such as Piskel or Aseprite (paid) export PNG sprite sheets. Export at the final whole-number size (e.g. ×4) so FlutterFlow doesn't have to scale them.
- Check that enlarged sprites stay sharp. If FlutterFlow's image widget blurs them, add a small custom widget that shows the image with `filterQuality: FilterQuality.none`.
- Make reusable components: pixel button (outline plus hard shadow, pressed state), pixel panel with notched corners, pixel photo frame, category chip, stat tile, streak badge, companion speech bubble.
- Create the four tab pages (Today, Friends, Journal, Companion) with a bottom nav bar, plus empty placeholder pages for Camera and Reflect & Post.
- **Done when:** you can tap between all tabs on a phone, sprites look crisp, and it already looks like the app.

### Stage 2 — Data and demo content
- Connect Firebase (simplest in FlutterFlow) and create the collections from the data model.
- Fill `prompt_bank`, `journal_prompt_bank` and `shop_items` with content.
- Add the seeded demo user, friends and four weeks of posts.
- **Done when:** the Friends and Journal tabs show real seeded content from the database.

### Stage 3 — Onboarding and companion
- Onboarding pages: welcome, pick an animal, name it, "Do you have a pet?"
- Companion tab: large companion image, token count, Closet and Shop lists, buy and equip actions that update tokens and equipped items.
- Tip: draw each item as a transparent PNG on the same pixel grid and canvas size as the companion sprite, then stack them, so outfits line up without extra layout work.
- **Done when:** a new user can pick a fox, buy a scarf and see the fox wearing it.

### Stage 4 — The quest loop (the core of the demo)
- Today: category picker → random prompt from `prompt_bank` (filtered by pet and tree rules) → save an active quest with an expiry 24 hours later → countdown display.
- Camera: use the media capture action restricted to the camera (no gallery). Add the retake step.
- Reflect & Post: journal field, minutes-outside chips, same-tree picker, location choice, audience line, then post.
- On post: mark the quest completed, update streak and tokens, check milestones, show a small celebration.
- **Done when:** you can complete a full quest on a real phone and watch the streak and tokens go up.

### Stage 5 — Friends and Journal
- Friends: finite list with an "all caught up" end, likes, comments, add friend by username, approve requests.
- Journal: weekly stats (streak, minutes outside, quests, entries), pixel notebook timeline, tree-memory comparisons, gratitude list.
- **Done when:** a friend's post can be liked and commented on, and the Journal shows this week's minutes outside.

### Stage 6 — Weather, places and AI (optional extras)
- Weather: one API call to a free weather service with no key (e.g. Open-Meteo), used to pick weather-suitable prompts and show the weather line. Keep a mock fallback.
- Nearby spot: start with a hard-coded list of public places near the demo location. Only connect a maps API if there's time.
- AI check: send the photo and prompt to an AI model through an API call and show the result as a suggestion. Keep the labelled demo state as the fallback.
- **Done when:** each extra works, or quietly falls back to mock data without breaking the flow.

### Stage 7 — Polish and demo prep
- Empty states, loading states, permission-denied paths, text contrast check on every coloured card.
- Celebration animation when a quest is completed or a milestone is earned: pixel confetti, spinning token, companion jump. A short sprite-sheet animation or a Lottie file both work.
- Rehearse the demo on the phone you'll present with. Have the seeded demo account logged in and a backup screen recording.

### Suggested 3-minute demo
1. The problem: people go outside less because of phone overuse (15s).
2. Pick a fox and name it (10s).
3. Get a quest and its journal prompt, take the photo (40s).
4. Answer "one thing I'm grateful for," tap 15 minutes outside, post to friends (30s).
5. Streak and tokens go up, a milestone pops, dress the fox (30s).
6. Friends tab: like and comment, then "You're all caught up" (15s).
7. Journal: minutes outside this week, the same tree across three seasons, the gratitude list (25s).
8. How we'd measure it in a pilot: streaks, minutes outside, journal entries (15s).
