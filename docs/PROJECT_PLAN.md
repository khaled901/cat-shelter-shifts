# Project plan

Goal: working 3-screen Expo app + 9-section report (G s23), graded 0–5 by G s24. Target: solid 3–4, grade 5 only if cheap.

| Phase | Work | Output | Status |
|---|---|---|---|
| 0 | Read course slides, scaffold Expo, git | docs/COURSE_REFERENCE.md, ASSIGNMENT_REQUIREMENTS.md | done |
| 1 Exploration | Idea, personas, Kano (computed), functions + Mermaid, EARS R1–R21 | report §1–5, tools/kano-data.mjs, req-data.mjs | done |
| 2 Generation | Ideas (brainstorming, synectics, enlargement), concept C1, 3 screens | report §6–7, src/ | done |
| 3 Evaluation | Unit tests, browser tests, walkthroughs, Kano check, 2 improvements (R8, R22), retest | docs/test-results/ | done |
| 4 Communication | Decision table, reflection, PDF | CatShelterShifts_Report.pdf | done |
| 5 Handover | README, FINAL_STATUS, rubric checklist, git | | done |

Decisions: no router library (3 screens, plain state); logic separated into src/logic.ts for testing; Kano answers stored as data and classified by script; browser tests use system Chrome via puppeteer-core (no Python on the machine); reference slides excluded from git.
