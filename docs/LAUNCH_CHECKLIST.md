# Launch checklist

Everything the game itself needs is built. This list is what is left, in order. Items marked **YOU** need your accounts, your Mac, or your decision.

## 1. Accounts (start these first, they have waiting periods)
- [ ] **YOU** Request a free D-U-N-S number for Rising Tide Digital LLC (up to 30 days).
- [ ] **YOU** Create the Google Play Console account as an organization ($25 one time). If the D-U-N-S has not arrived by week 6, register as personal and run the 12-tester test instead.
- [ ] **YOU** Create a free Google AdMob account and add the app.
- [ ] **YOU** Host `docs/PRIVACY_POLICY.md` as a web page (fill in the brackets) and keep the address handy. Play Console and AdMob both require it.
- [ ] **YOU** Search both stores for the name "Idle Harbor". If taken, pick another and update `capacitor.config.ts` (`appName`) and the store texts.

## 2. Make the Android build (needs Android Studio on your Mac)
```bash
npm install
npm run android:open     # builds the web app, syncs it into android/, opens Android Studio
```
- [ ] **YOU** Run the app on an emulator or a USB phone. Check: loading screen, intro story, tap fishing, an upgrade, a rewarded test ad (it should show a Google test ad), the Settings "Privacy and ad choices" button, closing and reopening (progress saved).
- [ ] **YOU** Confirm the app id in `capacitor.config.ts` (`com.risingtidedigital.idleharbor`). It can never change after the first upload.

## 3. Switch from test to real
- [ ] In AdMob, create one **Rewarded** ad unit. In `src/config.ts` set `ADMOB.rewardedUnitId` to it and `ADMOB.testing` to `false`.
- [ ] In `android/app/src/main/res/values/strings.xml` replace `admob_app_id` with your real AdMob **app** id.
- [ ] **Shop:** real payments are not built. Leave `PAYMENTS.testMode` set to `false` in `src/payments.ts` for your first release and the Shop screen disappears automatically (everything else, including the ad rewards, works). To sell things later, add Google Play Billing, then set `billingReady: true`.
- [ ] Never tap your own live ads while testing. Use test mode until the real build is published.

## 4. Test with real people (Google's rule for new personal accounts: 12+ testers for 14 days)
- [ ] **YOU** Recruit 15 testers with Android phones and Gmail addresses. Give them a date.
- [ ] Upload the signed bundle (`Build, Generate Signed Bundle` in Android Studio) to a **Closed testing** track. Keep your signing keystore file and password safe: you cannot publish updates without it.
- [ ] Watch the kill criteria from your plan: fewer than 4 of 12 testers still playing after a week means fix the core loop first.

## 5. Store page
- [ ] Paste the texts from `docs/STORE_LISTING.md`.
- [ ] Upload `store/play-icon-512.png`, `store/feature-graphic-1024x500.png` and the screenshots in `store/screenshots/`.
- [ ] Fill in the content rating and data safety forms (starting answers are in the listing file).
- [ ] Publish to production.

## Later ideas (not needed to launch)
Google Play Billing for the Shop, iOS build (Xcode on your Mac, $99 a year), a second harbor, seasonal events, leaderboards.
