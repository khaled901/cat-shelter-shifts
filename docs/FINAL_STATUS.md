# Final status

## Completed
- Expo (SDK 58, TypeScript) app with 3 screens, hard-coded data, local state; 22 EARS requirements (R1–R22), all tested.
- Full report `CatShelterShifts_Report.pdf` (11 pages, 9 required sections, shortened version) with editable source `docs/DESIGN_REPORT.md`. The previous detailed 22-page version is kept as `docs/DESIGN_REPORT_FULL.md` / `docs/CatShelterShifts_Report_Full.pdf` (`npm run report:full`); all 30 ideas are in `docs/IDEAS.md`; every Kano answer with its reason is in `docs/KANO_DETAIL.md` and generated tables (`npm run report`).
- Personas P1–P5, Kano (10 features × 5 personas, classes computed with the G s8 matrix), function analysis with Mermaid diagrams (PNG + source), EARS table with quality review, ideas (brainstorming, synectics, enlargement), decision table, tests, walkthroughs, two improvements (R8, R22), reflection.
- Local git repository with commits. `references/` is git-ignored (course material not published).

## Final PDF
`CatShelterShifts_Report.pdf` (repo root).

## Run
```bash
npm install
npx expo start      # w = web, a = Android
npm test            # 14 logic tests
```

## Test results (actual)
tsc: no errors · `npm test`: 14/14 · expo-doctor: 20/20 · `expo install --check`: up to date · web export OK · Android bundle compiles (build check only) · browser UI tests (Chrome 159, 390×844): 25/25 (first run 23/23 before the improvement; first attempt had 2 wrong test expectations and 1 script error, fixed — see report §8.2) · simulated walkthroughs P1–P5: all goals reached in the final app. Details: `docs/TEST_RESULTS.md`.

## Rubric coverage (G s24) — not a guarantee of a grade
| Grade | Criterion | Status | Evidence / limitation |
|---|---|---|---|
| 1 | Personas and scenarios with the user scenario method | Complete | Report §2; case used instead of interviews; simulation of step 1 declared. |
| 1 | Expo app runs, 2–3 screens | Complete (on web + Android bundle) | 3 screens; **not run on a physical phone**. |
| 2 | Kano for every persona with evaluation table; scope follows | Complete | §3: 10 features × 5 personas, reasons, matrix, consolidated table, scope rules, disagreements. Answers are estimates, not surveys. |
| 3 | Function analysis, black box → sub-functions, Mermaid boundary diagram | Complete | §4: diagrams (PNG + code), F1–F11. |
| 3 | EARS requirements free of smells, ISO 29148 checked | Complete / partial | §5: 22 requirements, own review table; R2, R13, R20 only partly "singular"; no formal conformance claimed. |
| 4 | Decision table justifies every UI decision | Complete | §7.1: UI-0…UI-15 with P, K, F, R; excluded features listed. |
| 4 | Every requirement tested | Complete (web/unit) | §8.2; device tests not done. |
| 4 | Persona walkthroughs and one improvement | Complete | §8.3–8.4; scripted/simulated, no real users; two improvements retested. |
| 5 | Ideas from ≥ 2 creative methods with justified choice | Complete | §6: three methods, 30 ideas, concept comparison. Done as an individual exercise, not a team session. |
| 5 | Reflection comparing process with an L2 model, with examples | Complete (process-based) | §9 compares the documented process with L2 models. It deliberately contains no personal learning claims; the student may add a personal paragraph. |

## Known limitations / unresolved
- No physical-device, screen-reader or system-font-scale test.
- Large-text header takes ~20 % of the screen height; no release confirmation; no sync (prototype).
- Personas/Kano are estimates from the case; the idea session, tests and reflection were done by the AI assistant and the report says so (title-page AI-use disclosure and end of §9).
- Edge headless would not start on this machine; Chrome was used.

## GitHub status
Not published: no GitHub remote is configured and I did not create a repository (needs your login / consent). Local repo is ready.

## Remaining student actions (minimum)
1. Optional: add your own personal reflection to the end of section 9 in `docs/DESIGN_REPORT.md`, then `npm --prefix tools install` and `npm run report`. Check that the AI-use disclosure matches the course rules.
2. Create the GitHub repository and push (commands in the chat reply / below).
3. Submit the PDF and repository link in Moodle yourself.

```bash
gh auth login
gh repo create cat-shelter-shifts --private --source=. --remote=origin --push
```
Or without the GitHub CLI: create an empty repository named cat-shelter-shifts on github.com, then
```bash
git remote add origin https://github.com/<your-username>/cat-shelter-shifts.git
git push -u origin master
```
