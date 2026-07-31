# AVENUE — hackathon build order

Read `REPO-STATE.md` first. This is what to do with the hours you have.

---

## The scoping call

The handoff specs twelve screens, a Supabase schema of about a dozen tables,
consent RLS, an audit log, and six human-reviewed languages. That is a
multi-week project. Attempting all of it in one event produces twelve
half-screens, which demos worse than five finished ones.

**You have already won three hackathons with the current demo.** The redesign's
job is not to be complete by the closing bell — it is to make the parts a judge
actually touches feel inevitable.

So: finish a spine, not a surface. Everything below is ordered so that you can
stop at any point and still have something whole.

---

## Already done in this bundle (verify, don't redo)

Unlike the handoff's claim, these actually landed. Drop the repo in and run it.

- `app/globals.css` — full Organic retokenization. All three ramps exposed as
  Tailwind utilities, mapped onto every shadcn variable, warm dark mode, radii
  8/16/28/999, drift + card-pop + path-draw keyframes with a real
  reduced-motion freeze, chat surfaces retinted off green.
- `app/layout.tsx` — Figtree + Caprasimo via `next/font` (self-hosted at build
  time, no runtime CDN hit). Caprasimo pinned to weight 400. Figtree carries
  `latin-ext` so Vietnamese diacritics render. `themeColor` corrected.
- `lib/organic.ts` — the category/status token map. This is the file that
  resolves the old six-hue rainbow into the two-hue system.
- **134 hardcoded palette colours converted** across the components. Zero
  `bg-green-500` / `text-blue-600` style classes remain anywhere.
- **Synthetic bold removed** from every Caprasimo heading in 6 files.
- `app/api/pathway/route.ts` — `toUIMessageStreamResponse()`. See below.
- `eslint.config.mjs` + `eslint` + `eslint-config-next` + `@types/leaflet`
  added; `pnpm typecheck` script added.
- `styles/globals.css` deleted (orphaned second token set, imported by nothing).
- Illustrative stats in `community-section.tsx` captioned rather than passed
  off as measured.

**First command at the venue:**

```bash
pnpm install && pnpm dev
```

Every shadcn surface should warm to cream and terracotta immediately. If it
doesn't, stop and fix that before anything else — everything downstream
assumes it.

---

## One thing you should know before you demo

`/api/pathway` was calling `result.toDataStreamResponse()`, which `ai@6`
removed. That call threw, the client hit its `catch`, and **every conversation
silently fell back to canned `demoResponses`**. The `isDemo` badge was your
only tell.

It is fixed now, which means the chat will hit a real model. That needs
`AI_GATEWAY_API_KEY` (or your provider's key) in `.env.local`. Two consequences:

1. Set the key before you demo, or you're back on canned responses.
2. **The demo fallback is your safety net.** Do not remove it. If the venue
   wifi dies mid-pitch, that `catch` is the difference between a graceful
   canned answer and a spinner on the projector.

---

## Build order

### 1 · Foundation check — 15 min
Run it. Click every route. Confirm cream ground, Caprasimo headings, terracotta
primary. Fix anything that didn't take. Commit.

### 2 · The playbook backbone — 2 to 3 hrs · **do not skip this**
Right now `/api/pathway` streams a model against a prompt telling it to
*"include relevant local resources when possible (hotlines, websites,
organizations)."* Nothing grounds it. It will invent a phone number, and in
this product that sends someone across the city to a door that doesn't exist.

Minimum viable version:

- A `PLAYBOOKS` constant — authored steps for housing, food, money, health,
  civic. Five crisis types, four to six written steps each. Written, not
  generated.
- A `RESOURCES` constant with the real record shape: `name`, `category`,
  `eligibility`, `service_area`, `contact`, `contact_fallback`, `hours`,
  `cost`, `verified_at`, `verified_by`.
- Change the system prompt from *generate a pathway* to **select and
  personalise from the supplied playbook**, passing the matched playbook and
  candidate resources in context. The model's job becomes rewording, not
  inventing.

Constants in a file are fine today. Supabase can wait — the schema shape
matters, the storage engine doesn't.

This is the step that converts "polished demo" into "defensible product," and
it's the one a judge with domain knowledge will probe.

### 3 · Front door (`app/page.tsx`) — 2 hrs
The handoff's 4a spec. Display hero two sentence-lines, inline ZIP row, thrown
stat circles, three-row "One intake, three things happen", sage close patch.

The trust line — *"We do not report to immigration, police, or landlords"* —
goes above the fold **and** in the patch. That sentence does more work than
anything else on the page.

Use the real numbers from step 2 (count your own playbooks and resources) or
caption them. Don't ship `14,659` unlabelled.

### 4 · Intake + pathway result — 3 hrs
Ada's reskin, tappable answer chips, the "Here's what I'm hearing" card with
the *"That's not quite right — fix it"* link, then the result with the dashed
sage path drawing itself once.

The `.path-draw` and `.card-pop` classes are already in `globals.css`. Set
`--path-len` on the SVG path to its measured length.

The editable "what I'm hearing" card is the single most demo-able idea in the
whole handoff — it's the visible proof of *fit over speed*. Give it the time.

### 5 · Resources directory — 1 hr
Card contract from 3a: tags row **always** leads with cost / ID / language
("Free", "No ID", "Español · Soomaali"). Then `verified_at` with the date
visible, and the "Something here wrong?" band.

Use `freshnessTone()` from `lib/organic.ts` — it already handles the >90 day
stale state.

### 6 · Stop here if you're out of time
Five finished things. The map, events, Q&A, profile, journeys, navigator mode,
and admin console are all better left visibly unbuilt than half-built.

---

## If you get further

**City map (2b)** — Leaflet 1.9.4 is already a dependency, so this is viable.
Vendor the 12 ZCTA features into `public/data/seattle-zcta.json` first; do
**not** fetch the 10MB Washington file at runtime like the reference page does.
That's a guaranteed stall on venue wifi.

**Admin / partner console (7d, 3e)** — this is the piece that answers "how does
the directory stay true," which is the question that beats you in Q&A. Even a
read-only freshness dashboard sorted stale-first is worth more than three more
resident screens.

---

## Two decisions to make before you present

**Screen 5a contradicts your own privacy floor.** It specifies an exact count
(`625 households`), one 9px dot per household, and the user's own dot glowing
with "This one is you." A dot-per-household field renders the individual record
set rather than an aggregate, and the glow makes self-identification explicit.
Meanwhile the map suppresses ZIPs under 15.

`MIN_AGGREGATE` and `aggregateBand()` in `lib/organic.ts` implement the floor.
Gate 5a behind the same threshold and encode magnitude by band. If a judge asks
how you protect people and the answer is "we draw a dot for each one," that's
the whole pitch gone.

**Caprasimo is Latin-only.** Six languages are promised including አማርኛ and
简体中文. Headings in both fall through to `system-ui`, so the display
typography that carries the entire personality of the design is
English-and-Spanish-only. Either scope the language claim to what you can
actually render, or pick a script-matched heading face per locale. Don't claim
six on a slide and ship two.

---

## What to say when asked what's missing

Be first to name it. "The directory has fourteen records and no partner portal
yet — that's the next build, and it's the hard part, because a directory that's
70% right is worse than none." Judges reward a team that knows where its own
holes are far more than one that gets caught.
