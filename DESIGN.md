# Idle Harbor: Design Brief

| Field | Answer |
|---|---|
| Game name | Idle Harbor (working title; store-name check still pending) |
| Pitch | Grow a tiny fishing dock into a busy coastal harbor, then drift away while your crew keeps working. |
| Audience | Adults who want a relaxing, low-pressure game for short check-ins. |
| Art style | Warm dusk pixel art: a code-drawn scene snapped to a fixed palette with dithering, plus CC0 boat sprites |
| Font | Jersey 10 (open license), chosen because its digits are unambiguous |

## What is in the game
- **Four stations** (Fishing Dock, Cleaning Shed, Fishing Fleet, Market Stall), levels 0-100, x1.4 income at levels 5, 10, 25, 50, 75, 100. Buy x1, x10, x25 or MAX. Managers automate a station, also while the app is closed (offline earnings capped at 4 hours).
- **Fish Book:** 16 species with their own sell prices. Unlocking pricier species (dock level, fleet level, rod tier) raises a **market price index** that multiplies all income. The first catch of each species pays gems. **Bait** (6 kinds) makes chosen species more likely to bite.
- **Fishing Fleet:** boats upgrade through 7 tiers (Rowboat to Grand Schooner), up to 3 at once.
- **Crew:** 15 recruitable characters (coins or gems) with station, tap, or global bonuses; they walk the boardwalk.
- **Gear:** 6 rods and 6 outfits multiply what a tap earns, and change how your fisherman looks. Tapping casts a line to where you tapped and reels in a fish.
- **Cosmetics:** 19 beach and boardwalk items and sand and plank colors (coins or gems).
- **Gems:** earned from 74 badges, species discoveries and daily quests; spent on premium gear, bait, crew and cosmetics. Each badge also adds +2% income.
- **Set Sail (prestige):** reset the voyage for Pearls (+10% income each, forever).
- **Daily loop:** 3 quests a day (+ bonus), a daily chest with a streak (up to +90%), a golden lucky boat every few minutes, a 2x income boost.
- **Rewarded ads (all optional):** 2x boost, double the daily chest, triple the lucky boat, double welcome-back earnings. Real AdMob in the app, a labelled test ad in the browser.
- **Shop (test mode):** coin packs, gem packs and the Captain's Pass. Real billing is not connected; the Shop hides itself in production builds until it is.
- **Presentation:** loading screen, five story scenes (intro, Harbor Town, first voyage, Grand Schooner, full Fish Book), generated sound effects and music, Calm mode (no flashes or zooms), save export/import, stats, and settings.

## How balance works
Every number lives in `src/config.ts`, `src/fish.ts`, `src/crew.ts` and `src/decor.ts`. `tests/balance.test.ts` simulates a greedy player: all stations built in about 11 minutes, the first Pearl in about 1.4 hours, a fully maxed voyage in about 134 hours of optimal play.

## Not in version 1
Real payments, extra harbors, seasonal events, leaderboards, iOS build.
