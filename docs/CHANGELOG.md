# Changelog — Career Quest

## [Unreleased]

---

## v1.0.3 — Calculator Methodology Drawer (2026-07-04) ✅ SHIPPED

**Commits:** `0e6b3bb` → `666894d`

**Added**
- `src/components/calculator/EarnCalculator.tsx` — `MethodologyDrawer` component: Framer Motion spring bottom sheet triggered by a muted-grey "ⓘ How are these figures calculated?" link placed directly below the year-comparison slider
- Drawer content: sector caveat disclaimer, per-pathway methodology cards (coloured left border), £53k debt breakdown, UK student loan explainer (no credit impact, income threshold, 40-year write-off)

**Changed**
- `src/components/calculator/EarnCalculator.tsx` — corrected Apprenticeship Year 1 wage £13k → £14k; T-Level Year 3 entry salary £19k → £20k (both per UK 2024 benchmarks)
- Callout footer copy updated: "electrical/engineering/care sector data" → "UK benchmarks — actual earnings vary by sector"

**Tests:** build clean, deployed to Vercel production

**Deferred (non-blocking)**
- Real photos for Plant or Weed (emojis still in place)
- Provider application links

---

## v1.0.2 — Data Corrections (2026-07-04) ✅ SHIPPED

**Commits:** `c534023`

**Changed**
- `src/data/myths.ts` — updated apprentice NMW from £7.55/hr to £8.00/hr (from April 2026); source updated to GOV.UK 2026
- `src/data/providers.ts` — updated apprentice highlights bullet to £8.00/hr; updated BCA description to reflect Windsor Forest Colleges Group merger (August 2022)

**Deferred (non-blocking)**
- Real photos for Plant or Weed (emojis still in place)
- Provider application links

---

## v1.0.1 — UX Polish (2026-06-30) ✅ SHIPPED

**Changed**
- `src/components/explorer/CourseCard.tsx` — removed salary field from course cards; figures were unverified and framed choices in money-centric terms
- `src/components/Header.tsx` — "Career Quest" text now always visible on mobile (was hidden on small screens); Home always one tap away
- `src/App.tsx` — added `explorerFrom` state + `openExplorer()` helper; Course Explorer now navigates back to Quiz Results when reached from there, or Home otherwise
- `src/components/explorer/CourseExplorer.tsx` — added `backLabel` prop; back button shows contextual destination label
- All top-level tools — back button label changed from "← Back" to "← Home" (Calculator, Providers, MythBusters, Quiz, GameHub, DayInLife)
- `src/components/dayinlife/DayInLife.tsx` — internal back shows "← Back to careers"; top-level back shows "← Home"

**Deferred**
- Real photos for Plant or Weed (currently using emojis)
- Provider application links

---

## v1.0.0 — Full App (2026-06-29 → 2026-06-30) ✅ SHIPPED

**Deployed:** https://vocational-explorer.vercel.app

### AC1 — Scaffold + Home Hub
- `src/App.tsx` — state-based SPA routing (no react-router-dom), Screen union type
- `src/components/Header.tsx` — logo + dark/light toggle
- `src/components/Home.tsx` — animated hub with 5 experience cards
- `src/hooks/useTheme.ts` — dark mode persisted to localStorage

### AC2 — Personality Quiz
- `src/data/quiz.ts` — 5 questions, 6 categories, CATEGORY_GRADIENTS
- `src/components/quiz/Quiz.tsx` — swipeable question cards with Framer Motion AnimatePresence; `useRef` transitioning guard fixes stale-closure bug where rapid taps on exit-animation buttons could bypass onComplete
- `src/components/quiz/QuizResult.tsx` — confetti reveal, top-2 category cards, recommended course grid

### AC3 — Course Explorer + Shortlist
- `src/data/courses.ts` — 25 vocational courses (id, name, emoji, category, level, duration, salary, popular flag)
- `src/data/providers.ts` — 5 local providers
- `src/components/explorer/CourseExplorer.tsx` — 6 filter tabs (All + 5 categories)
- `src/components/explorer/CourseCard.tsx` — course details + heart toggle
- `src/components/Shortlist.tsx` — floating counter + bottom sheet summary
- `src/hooks/useShortlist.ts` — sessionStorage persistence

### AC4 — Day in the Life
- `src/data/dayInLife.ts` — 8 careers × timeline entries with emoji + Did You Know facts
- `src/components/dayinlife/DayInLife.tsx` — career picker grid + animated scrolling timeline

### AC5 — Earn While You Learn Calculator
- `src/components/calculator/EarnCalculator.tsx` — Recharts LineChart, 3-path toggle (apprenticeship / A-level+uni / T-Level), 5-year earnings + debt data

### AC6 — Myth Busters
- `src/data/myths.ts` — 10 myth/truth pairs with sources
- `src/components/myths/MythBusters.tsx` — Framer Motion 3D flip-card deck, counter

### AC7 — Job Taster Mini-Games
- `src/components/games/GameHub.tsx` — game picker grid
- `src/components/games/WireCircuit.tsx` — 4-wire match game; `onPointerDown` (not onClick) for reliable mobile tap; shuffled terminal order; wrong match = −5s penalty
- `src/components/games/PlantOrWeed.tsx` — 14 questions, 7s per-question timer, streak counter, fact reveal
- `src/components/games/ShadeMatch.tsx` — 3-slider colour mixing game
- `src/components/games/BlueprintBingo.tsx` — SVG proportional floor plan, 8 area-calc questions, 55s timer

### AC8 — Provider Cards + Deploy
- `src/components/providers/ProviderCards.tsx` — expandable provider info
- `vercel.json` — SPA rewrite rules
- Production build: zero TypeScript errors, 786kB bundle

### Bug Fixes
- **Quiz blank after Q5**: AnimatePresence keeps exit element in DOM during 300ms fade; stale button closures pile up `setCurrent` functional updates past bounds. Fixed with `useRef(false)` transitioning guard — ref writes are immediately visible to all closures unlike state.
- **WireCircuit mobile tap not registering**: `disabled` HTML attribute on terminal buttons prevented touch events when rapidly switching from wire→terminal. Replaced with `onPointerDown` + logic-layer guard.
