# Cat Shelter Shifts

A small Expo / React Native prototype for scheduling volunteer shifts at a cat shelter (about 40 volunteers, 30 cats). University assignment for *Product Design and Development* (Savonia UAS, lecturer Jussi Nivamo). Student: Khaled Ahmed.

The app replaces a shared spreadsheet and a WhatsApp group for **shift scheduling only**. All data is fictional and hard-coded; there is no backend, login or sync between phones.

## Main features (3 screens)
1. **Shifts**: all shifts of one week with a text status (EMPTY / NEEDS n MORE / FULL), a summary of empty shifts and a "Needs people" filter.
2. **Shift details**: sign up or release, reasons when sign-up is blocked (full, not trained, overlapping shift), cat-specific notes, vet trip details (cat, carrier, clinic, address).
3. **My shifts**: own shifts and a "Next shift" banner.

A header selects one of five demo users (the personas P1–P5) and a "Text: Normal / Large" switch.

## Technology
Expo SDK 58, React Native 0.88, TypeScript, plain React state (no router, no backend). Tests: `node:test`. Report tooling (in `tools/`): puppeteer-core with Google Chrome, markdown-it, mermaid.

## Install and run
```bash
npm install
npx expo start          # then press w (web), a (Android emulator) or scan the QR code with Expo Go
npm run web             # web directly
```

## Tests
```bash
npm test                # 14 logic tests (node:test)
npm run typecheck       # tsc --noEmit
npx expo-doctor
# browser UI tests of the web export (needs Google Chrome; installs tools first):
npm --prefix tools install
npx expo export --platform web
node tools/ui-test.mjs my-run
```
Results of the last run are in `docs/TEST_RESULTS.md` and `docs/test-results/`.

## Report
`CatShelterShifts_Report.pdf` (11 pages; editable source: `docs/DESIGN_REPORT.md`; detailed version: `docs/CatShelterShifts_Report_Full.pdf`; rebuild with `npm --prefix tools install` then `npm run report`). Other docs: `docs/PROGRESS.md`, `docs/FINAL_STATUS.md`.

## Limitations
- Tested on Expo web (Chrome, phone-sized viewport) and by compiling the Android bundle; **not tested on a physical Android/iOS device**.
- Local state only: nothing is saved or shared between devices.
- No real user research: personas and Kano answers are analytical estimates from the case description.
- The course reference slides (`references/`) are not published in this repository.
