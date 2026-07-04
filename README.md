# Career Quest 🎯

An interactive vocational course discovery app for Year 11 students exploring apprenticeship and college routes. Built for Bohunt Wokingham's workshop on 6 July 2026.

**Live:** https://vocational-explorer.vercel.app

---

## What it does

Career Quest is a mobile-first single-page app with five interactive experiences that help students aged 15–16 explore vocational career paths — electrical, construction, agriculture, health & social care, hair & beauty, digital, sport, and animal management.

| Module | Description |
|--------|-------------|
| 🎯 Personality Quiz | 5 swipeable questions → top matched categories → recommended courses |
| 🗓️ Day in the Life | Pick a career → animated timeline of a typical working day |
| 💰 Earn Calculator | Recharts line graph comparing apprenticeship vs. A-level/uni vs. T-Level salary + debt over 5 years |
| 🃏 Myth Busters | 10 flip cards busting common misconceptions about vocational routes |
| 🎮 Job Tasters | 4 mini-games: Wire a Circuit, Plant or Weed?, Shade Match, Blueprint Bingo |

Plus a **Course Explorer** (25 courses, 6 filter tabs) with a heart/shortlist system.

---

## How to use it

```bash
npm install
npm run dev        # localhost:5173
npm run build      # production build → dist/
vercel --prod      # deploy from this directory
```

The app is fully client-side — no backend, no env vars. All data lives in `src/data/*.ts`.

### Navigation

The home hub links to every module. Each module has a `← Back` button. The quiz auto-routes to results after the 5th question, then links to the Course Explorer filtered by your matched categories.

### Shortlist

Tap the heart on any course card to shortlist it. A floating counter appears; tap it to open the bottom sheet summary. Shortlist persists for the browser session (sessionStorage).

---

## App structure

```
src/
├── data/           — all content (quiz, courses, providers, day-in-life, myths, games)
├── hooks/          — useTheme (dark/light, localStorage), useShortlist (sessionStorage)
└── components/
    ├── quiz/       — Quiz.tsx (swipe cards), QuizResult.tsx (confetti + course grid)
    ├── dayinlife/  — DayInLife.tsx (career picker + animated timeline)
    ├── calculator/ — EarnCalculator.tsx (Recharts line chart + path toggle)
    ├── myths/      — MythBusters.tsx (Framer Motion 3D flip cards)
    ├── games/      — GameHub + WireCircuit, PlantOrWeed, ShadeMatch, BlueprintBingo
    ├── explorer/   — CourseExplorer (filter grid) + CourseCard
    ├── providers/  — ProviderCards (expandable info)
    └── Shortlist.tsx — floating counter + bottom sheet
```

---

## Tech stack

- **Vite + React 19 + TypeScript** — `verbatimModuleSyntax` strict mode
- **Tailwind CSS v4** — class-based dark mode (`darkMode: 'class'`)
- **Framer Motion** — swipe gestures, page transitions, 3D card flips, timeline animations
- **Recharts** — earnings comparison line chart
- **canvas-confetti** — quiz result celebration

---

## Games detail

### ⚡ Wire a Circuit
Match 4 coloured wires (Live, Neutral, Earth, Switch) to shuffled terminals. Uses `onPointerDown` for reliable mobile tap detection. Wrong match = shake animation + −5 seconds. 35s timer.

### 🌱 Plant or Weed?
14 questions, 7 seconds each. Tap "Keep It" or "Pull It" before the timer runs out. Fact revealed after every answer. Streak counter with fire emoji at 3+.

### 💅 Shade Match
Drag three sliders (warm/cool/intensity) to match a target hair colour. Score based on proximity — within ±15 total is a win.

### 📐 Blueprint Bingo
SVG proportional floor plan (6 rooms, clickable). 8 questions including area calculations and shared-wall identification. 55s overall timer.

---

## Navigation

Every screen has a contextual back button. Top-level tools (Quiz, Day in the Life, Calculator, etc.) show **← Home**. Inside a game, **← Games** returns to the game hub. Course Explorer shows **← Quiz Results** if reached from the quiz, or **← Home** if opened directly. The **Career Quest** header logo is always visible as a top-level Home link.

## Dark mode

Toggle via the sun/moon button in the header. Preference persists to `localStorage` across sessions.

---

## Earn Calculator — Methodology & Figures

The "ⓘ How are these figures calculated?" link beneath the Year slider opens a bottom sheet drawer explaining every number in the calculator:

- **Apprenticeship** — £14,000 Year 1 training wage rising to ~£30,000 by Year 5 (Level 3/4 benchmarks)
- **T-Level → Job** — £0 in Years 1–2 (unpaid 45-day placement included), £20,000 entry-level from Year 3
- **A-Levels → University** — £0 through study, £28,000 graduate starting salary in Year 5
- **£53,000 debt** — three years tuition (£9,250/yr) + average maintenance loan
- **Student loan note** — does not affect credit score; income-contingent repayment above threshold; written off after 40 years

The drawer is a Framer Motion spring bottom sheet. On desktop the backdrop click dismisses it.

---

## Data accuracy

All content in `src/data/` reflects the following verified sources:

| Fact | Value | Source |
|------|-------|--------|
| Apprentice NMW | £8.00/hr (from April 2026) | [GOV.UK](https://www.gov.uk/national-minimum-wage-rates) |
| Berkshire College of Agriculture | Part of Windsor Forest Colleges Group since August 2022 | Windsor Forest Colleges Group |
| Reading College | Part of Activate Learning (also operates Bracknell & Wokingham) | Activate Learning |

To update data, edit the relevant file in `src/data/` and redeploy with `vercel --prod`.
