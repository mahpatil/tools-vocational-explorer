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

## Next Up

- Post-workshop (6 July 2026): collect student feedback and iterate
- Potential: add real provider application links
- Potential: swap emoji placeholders for real crop/plant photos in Plant or Weed
