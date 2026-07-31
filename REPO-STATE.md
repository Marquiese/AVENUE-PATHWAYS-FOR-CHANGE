# Corrections to `design_handoff_avenue_redesign/README.md`

Read this **before** the handoff README. The handoff describes a repo that does
not match the one in `civic-engagement-platform`. Its "Already done in this repo
(don't redo)" section is false in every particular, and four of its premises
about existing code are wrong.

The damaging one is the first. If an agent reads "don't redo" and skips
Foundation, it will build twelve screens on green tokens and the wrong fonts,
then need all twelve redone.

---

## 1. "Already done in this repo (don't redo)" — none of it is done

| README claim | Actual state |
| --- | --- |
| `app/globals.css` fully retokenized, `--primary` = terracotta-700 `#8c491a`, cream ground `#f5ead8`, sage `--accent` | `--primary: oklch(0.55 0.15 145)` — **green**. Background `oklch(0.98 0.005 80)` — near-white, not cream. |
| Full `--terracotta-*` / `--sage-*` / `--sand-*` ramps | **No ramps exist.** Not one of the 27 variables is present. |
| Warm dark mode | `.dark` is neutral-cool, built on the green primary. |
| `app/layout.tsx` fonts swapped to Figtree + Caprasimo | `DM_Sans` + `Libre_Baskerville`. |
| `themeColor` `#f5ead8` | `themeColor: '#3d7a5a'` — the old green. |
| "Existing `font-serif` classes therefore already render Caprasimo" | They render Libre Baskerville. |
| Old green chat-bubble CSS retinted | Still green: `oklch(0.55 0.15 145)` in `.chat-bubble-user`, `.suggestion-bubble` borders and every shadow. |

**Corrected files are in this bundle** — `globals.css` → `app/globals.css`,
`layout.tsx` → `app/layout.tsx`. Both replace the existing file wholesale.
Foundation is step 1, not step 0-already-done.

---

## 2. There is no Supabase

No `@supabase/supabase-js`, no `@supabase/ssr`, no client, no query, no
migration directory, no `.env.example`. Zero references across all 112 files.

The handoff specs roughly twelve tables, RLS on `consent_grants`, an
`audit_log`, consent windows enforced server-side, and phone-first OTP auth.
All of that requires Supabase to be **added first**. Insert a step 0:

```
0. Add Supabase (client + server + middleware), env scaffolding,
   migrations directory, auth. Then Foundation.
```

Two specific claims that follow from this are also wrong:

- *"The category detection + Supabase pathway insert already in
  `pathway-chat.tsx` stays."* There is no insert. `pathway-chat.tsx` is
  `demoResponses` and `demoSearchResults` — two hardcoded `Record<string,…>`
  maps — plus a stream to `/api/pathway`. **Nothing persists.**
- *"`resources` table already exists; add `verified_at`, `languages[]`,
  `no_id`, `cost`."* There is no table. `resource-directory.tsx` has
  `mockResources`, hardcoded, with a bare `verified: true` boolean and no
  date. The whole table is a create, not an alter.

---

## 3. The pathway is a pure model call — the thing that was explicitly ruled out

`app/api/pathway/route.ts` streams `openai/gpt-5` against a free-form system
prompt that instructs it to *"include relevant local resources when possible
(hotlines, websites, organizations)."*

There is no playbook layer, no rules ranker, and no resource table to ground
against. This is the hallucinated-resource-in-a-crisis failure mode, live in
the current code. A wrong phone number here sends someone across the city.

The handoff's 1c spec keeps this route and adds a "Here's what I'm hearing"
card on top. That improves the interface but leaves the generation path
untouched. **The playbook backbone has to land before or alongside the reskin**,
not after — otherwise the redesign makes an ungrounded system look more
trustworthy, which is worse than it looking rough.

---

## 4. Three things that break the suggested Claude Code prompt on contact

The prompt says "run lint + build after each step."

- **`pnpm lint` fails.** `package.json` declares `"lint": "eslint ."` but
  `eslint` is not a dependency and there is no config file. Add
  `eslint` + `eslint-config-next`, or drop the lint step from the loop.
- **`pnpm build` passes when it shouldn't.** `next.config.mjs` sets
  `typescript: { ignoreBuildErrors: true }`. Type errors ship silently — bad
  now, dangerous once RLS and consent logic exist. Turn it off before step 0
  and fix what surfaces.
- **`/api/pathway` is likely already broken at runtime.** It calls
  `result.toDataStreamResponse()`, but `package.json` pins `"ai": "^6.0.156"`.
  That method was removed after v4; v5+ uses `toUIMessageStreamResponse()`.
  Verify against the installed version and fix before touching the intake UI.

---

## 5. Smaller drift

- **Next 16.2.0**, not Next 15 as the README states. Check the App Router API
  surface before relying on 15-era patterns.
- **`styles/globals.css` is a second, orphaned stylesheet** with a different
  token set (`--background: oklch(1 0 0)`). Nothing imports it. Delete it, or
  someone will eventually edit the wrong file.
- **There is no Google Translate widget.** The README says to delete it and its
  CSS hacks once real i18n lands. It doesn't exist — which also means there is
  no translation of any kind today, and the six-language commitment at step 11
  starts from zero.
- **Leaflet 1.9.4 is installed** — the map port is viable. `@types/leaflet` is
  not; add it once `ignoreBuildErrors` is off.

---

## 6. Design-spec issues worth resolving before implementation

These are in the handoff itself rather than the repo.

**Screen 5a contradicts the privacy floor.** It specifies an exact count
(`625 households`), one 9px dot per household, and the user's own dot
highlighted with a glow and "This one is you." A dot-per-household field is a
rendering of the individual record set, not an aggregate, and the glow makes
self-identification explicit. Meanwhile 2b suppresses ZIPs under 15 requests.
Gate 5a behind the same threshold, and encode magnitude by band rather than 1:1.

**Two contrast defects in the token spec.** Checked every combination the
handoff names; its own load-bearing claims hold (terracotta base 3.03:1,
terracotta-700 5.72:1 both ways, sand-700 5.53:1). Two fail:

- `sand-500` timeline dot on cream — **2.42:1**, below the 3:1 non-text
  minimum. This is the "didn't work out" status marker on 7b, so the failure
  lands on an indicator. Use `sand-600` (3.61:1) or deeper.
- `sand-300` timeline spine on cream — 1.25:1, effectively invisible.

Also: the 7b timeline encodes status **by color alone** (terracotta / grey /
sage / sand-500). That's a WCAG 1.4.1 failure independent of contrast. The dots
need a shape or glyph difference too.

The same issue applies to shadcn's `--input`. The corrected `globals.css` maps
it to `sand-600` (3.61:1 light, 4.05:1 dark) while leaving `--border` soft for
dividers, which have no contrast floor.

**Caprasimo is Latin-only.** The i18n spec promises six languages including
አማርኛ and 简体中文. Headings in those two will fall through to `system-ui` —
so the display typography, which carries the entire personality of the design,
is English-and-Spanish-only. Needs a script-matched heading face per locale.
The corrected `layout.tsx` adds `latin-ext` to Figtree so Vietnamese diacritics
render, and documents the gap.

**Read-aloud won't work as specced.** `speechSynthesis` has effectively no
Somali or Amharic voices on most devices, and it fails **silently** — the
button just does nothing. Check `getVoices()` for a matching locale and hide or
degrade the control rather than rendering a dead one.

**The fabricated numbers are now spec'd as final copy.** `14,659 requests
mapped` and `1,340 programs verified` appear in the 4a hero and the map header;
`12,847` and `2,341` are still live in `components/community-section.tsx`. The
5a spec is careful to require a real number. Nothing says that about these.
Given that the institutional pitch is *our data is credible*, decide now
whether they're labelled as illustrative or replaced with real counts.

---

## Revised implementation order

```
0. Supabase (client/server/middleware, env, migrations dir, phone OTP auth)
   + eslint + turn off ignoreBuildErrors + fix /api/pathway for ai@6
1. Foundation — apply the corrected globals.css and layout.tsx, delete
   styles/globals.css, run the app, confirm every shadcn surface warms
2. Playbook backbone + resources table + rules ranker  ← moved up from "later"
3. Front door (app/page.tsx) + header/footer
4. Intake reskin + "what I'm hearing" card + pathway result with drawn path
   …then the handoff's steps 4–12 as written
```

Step 2 moves up because every screen after it displays resources, and shipping
a warm, polished interface over an ungrounded generator is the one failure mode
this product cannot absorb.
