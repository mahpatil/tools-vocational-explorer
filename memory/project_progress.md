# Career Quest — Project Progress

## v1.0.0 Full App — ✅ Done (2026-06-30)

Summary: Full 5-module vocational discovery SPA built and deployed to Vercel for Bohunt Wokingham Year 11 workshop on 6 July 2026.

Modules shipped: Personality Quiz, Day in the Life, Earn Calculator, Myth Busters, Job Tasters (4 games), Course Explorer, Provider Cards, Shortlist.

Key bugs fixed:
- Quiz blank after Q5 (AnimatePresence stale closure → useRef guard)
- WireCircuit mobile tap (disabled button blocking touch → onPointerDown)

**Deployed:** https://vocational-explorer.vercel.app

## v1.0.1 UX Polish — ✅ Done (2026-06-30)

Summary: Removed salary figures from course cards (unverified, money-centric). Fixed all back-button labels to show destination (← Home, ← Games, ← Quiz Results). Header Home link always visible on mobile.

## v1.0.2 Data Corrections — ✅ Done (2026-07-04)

Commits: `c534023`
Summary: Corrected apprentice NMW from £7.55 → £8.00/hr (April 2026 statutory update) and updated BCA description to reflect its merger into Windsor Forest Colleges Group (August 2022).

## v1.0.3 Calculator Methodology Drawer — ✅ Done (2026-07-04)

Commits: `0e6b3bb` → `666894d`
Summary: Added "ⓘ How are these figures calculated?" bottom sheet drawer to the Earn Calculator with full per-pathway methodology, student loan explainer, and sector caveat. Also corrected Apprenticeship Year 1 wage to £14k and T-Level Year 3 entry salary to £20k.

## Next Up

- Post-workshop (6 July 2026): collect student feedback and iterate
- Potential: add real provider application links
- Potential: swap emoji placeholders for real crop/plant photos in Plant or Weed
