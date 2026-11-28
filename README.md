# Idle Harbor
A cozy pixel-art idle fishing game. TypeScript + Vite, drawn with canvas and plain HTML/CSS, packaged for Android with Capacitor.

```bash
npm install
npm run dev          # play in the browser at the URL it prints
npm test             # game logic, saving, and pacing tests
npm run build        # production build in dist/
npm run android:open # build, sync into android/, open Android Studio (needs your Mac)
```

- **Design and feature list:** `DESIGN.md`
- **Balance numbers:** `src/config.ts`, `src/fish.ts`, `src/crew.ts`, `src/decor.ts`
- **Art credits:** `src/assets/README.md` (boats are CC0), font Jersey 10 (SIL OFL)
- **Everything left before launch (accounts, real ad ids, testers):** `docs/LAUNCH_CHECKLIST.md`
- **Store texts, privacy policy draft, graphics:** `docs/` and `store/`

## Test modes to switch off before launch
- `ADMOB.testing` in `src/config.ts` (Google test ads) and the test `admob_app_id` in `android/app/src/main/res/values/strings.xml`.
- `PAYMENTS.testMode` in `src/payments.ts` (free "test purchases"). With it off and no billing, the Shop hides itself.
- The app id `com.risingtidedigital.idleharbor` in `capacitor.config.ts` can never change after the first Play upload.
