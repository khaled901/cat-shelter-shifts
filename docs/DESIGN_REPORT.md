<div class="title">

# Cat Shelter Shifts

### Design and development report for a volunteer scheduling app

**Course:** Product Design and Development, Savonia University of Applied Sciences

**Lecturer:** Jussi Nivamo

**Student:** Khaled Ahmed

**Deadline:** 13 December 2026, 23:59

**Repository:** cat-shelter-shifts (GitHub link submitted separately in Moodle)

</div>

<div class="note">

**About this report.** References: L1–L5 are the lecture files `1_Theory_lesson (5).pptx` to `5_Theory_lesson.pptx`; G is `Graded_React_Native_Project.pptx`; "s7" means slide 7. The case description (G s21–22) is the user research. **No real users were interviewed or observed.** Personas, scenarios and Kano answers are estimates made from the case; assumptions are marked [Assumed], case facts [Case]. All app data is fictional.

**Authorship and AI use.** The design work, code, tests, screenshots and this report were produced mostly by **Claude Code** (Anthropic's AI coding assistant, Claude Sonnet 5.5), working from the student's assignment brief and the course slides. The student supplied the task, reviewed the result and is responsible for the submission. Activities described here (simulations, idea session, Kano estimates, test scripts) were done by the assistant, not by the student.

**Testing limitation.** The app was tested on Expo web in a desktop browser with a phone-sized viewport. It was **not tested on a physical Android or iOS device**.

A longer version of this report and all supporting material are in the repository (`docs/`).

</div>

# Stage 1: Exploration

## 1. Ideation

**Product:** a mobile app (software) for scheduling volunteer shifts at a small cat shelter with about 40 volunteers and 30 cats [Case]. The shelter, cats and vet clinics stay as they are (L1 s16).

**Problem [Case]:** shifts live in a shared spreadsheet and a WhatsApp group (200 messages a week). Empty shifts are noticed the day before and the coordinator phones people. Swaps get lost, two people come to one shift and nobody to another, new volunteers sign up for medication tasks they are not trained for, cat notes are on paper, and the driver lacks clinic and carrier details.

**Objectives:** see empty shifts at a glance; take and release shifts in the app; block untrained volunteers and double booking; show cat notes and vet trip details; be readable for the retired volunteer.

**Boundaries:** scheduling only. No payments, medication logs, adoption records, chat, login, backend or notifications. Fostering at home is not a timed shift, so it is left out. The prototype has 3 screens, hard-coded data and local state.

**Horizon:** Horizon 1, low risk: it improves an existing way of working with known technology (L1 s14).

## 2. Personas and scenarios

Method: user scenarios (L3 s9–14). Steps 2–3 (observe, question users) are replaced by the case (G s12). Step 1 (practise being the user) was a desk simulation of today's process by the AI assistant, based only on the case.

| ID | Persona | From the case [Case] | Added [Assumed] |
|---|---|---|---|
| P1 | Maria, coordinator | Fills the list weekly, phones around when someone cancels | Normal smartphone |
| P2 | Eetu, student | Free hours change every week | Checks phone between classes; medication-trained |
| P3 | Raili, retired | Every Tuesday morning; old phone, large text, dislikes apps | Knows the cats; medication-trained |
| P4 | Timo, driver | Only vet trips; needs cat, carrier, clinic | Has driving approval |
| P5 | Nina, new volunteer | Not allowed to give medication alone | Does not know all the cats |

| | Scenario (today) | Goal | Context and constraints | Success criteria |
|---|---|---|---|---|
| **P1** | Tuesday 18:00: Wednesday morning is still empty; she phones five people, a swap from Monday is buried in the chat. | See empty shifts and fill them without phoning everyone. | Evenings; no time to follow 40 chat members. | Empty shifts on the first screen with a count; released shifts visible. |
| **P2** | Sunday evening: his timetable changed; he scrolls the chat for open shifts. | Find an open shift that fits and take it; give it back if needed. | Short breaks; unstable timetable. | Filter for open shifts; few taps; release; clashes blocked. |
| **P3** | Tuesday 06:30: unsure if the shift is still hers after a swap message; small text. | Confirm her shift and read the cat notes. | Early morning, old phone; few steps needed. | Large text and buttons; own shift easy to find; cat notes. |
| **P4** | Wednesday: coordinator phones about an 11:15 vet trip; he forgets which carrier. | Know cat, carrier and clinic address before leaving. | In the car or at the clinic. | All trip details in one place; only drivers can take it. |
| **P5** | Monday: signs up for "Tuesday evening", learns at the shelter it includes medication. | Take an allowed shift, avoid restricted ones. | Unsure about the rules; unknown cats. | Restricted shifts clearly marked and blocked; cat notes. |

## 3. Kano analysis

Ten candidate features (K1–K10) came from the scenarios. For each feature and persona the assistant answered the functional question (app **has** it) and the dysfunctional question (app **does not** have it) and classified the pair with the table of G s8. The answers are **estimates, not survey results**; the classes were computed by a script. **Justification for every answer pair (functional and dysfunctional answer of each persona, with the reason from the case or a stated assumption) is in `docs/KANO_DETAIL.md` in the repository.**

{{MATRIX}}

Each cell below reads "has it / does not have it → class".

{{KANO_COMPACT}}

**Scope** (G s13): M for any persona → in (K1–K8); K9 is the one attractive feature in; K10 is out.

**Where personas disagree:**
- **K1** is M for P1, P2, P5 but I for P3 (fixed routine). The Shifts list stays first, but P3 reaches her shift with one tap on "My shifts" and can enlarge the text (K8).
- **K3** is M for the coordinator, only A for P5. It is enforced, with the reason shown in plain words.
- **K6** is M for P5, I for P3 and P4. Notes appear only on shifts with linked cats.
- **K8** is M for P3 only. It is a switch (Normal/Large) instead of large text for everyone.
- **K10** is R for P1 and P3 and A for P5. It is left out: a chat would repeat the 200-message problem. WhatsApp stays for conversation.

## 4. Function analysis

Method: black box, then sub-functions, then a block diagram with a system boundary (L4 s4–9), drawn in Mermaid (L4 s12).

![Black box](diagrams/blackbox.png)

{{MMD:blackbox}}

![System boundary](diagrams/system.png)

{{MMD:system}}

**Inside:** F1–F11, the hard-coded data and the local React state. **Outside, closed boxes:** the spreadsheet and WhatsApp group (replaced), the shelter, cats, carriers and clinics, and a backend, which does not exist. The prototype keeps data on one device only; nothing is synchronised between phones and no real system is connected.

{{FUNC_TABLE}}

F10 and F11 are not Kano features: F10 supports all screens and F11 (demo user selector) replaces a login, which the assignment excludes.

## 5. Requirements (EARS)

Patterns from L4 s14–15 (G s7). Each requirement serves one sub-function (F) and Kano feature (K). R8 and R22 were added after the evaluation (section 8).

{{REQ_COMPACT}}

**Quality review** against L4 s17 and the smell list in L4 s19 (a review by the assistant, not a formal conformance claim to ISO/IEC/IEEE 29148):
- **Smells:** none remain. The coordinator's wish "easy, fast and user-friendly" (G s22) became measurable requirements: R1/R3 (overview on the first screen), R5 (one tap and a confirmation), R14–R16 (16 px text, 48 px buttons, 1.3 times larger text).
- **Verifiable and feasible:** every requirement has a test (section 8).
- **Singular:** mostly. R2, R13 and R20 combine several items that are checked together (partial).
- **Necessary:** each traces to a Kano feature, except R21, which is prototype scaffolding.

# Stage 2: Generation

## 6. Ideas and chosen concept

Three methods from L3 were used on the hardest function: making empty shifts visible and filled early (F1 with F5). It was an individual exercise by the AI assistant; no team session took place. Rules set before: at least 15 ideas, no criticism, stop at 20; keep ideas that serve a must-be or performance feature, need no backend and fit in 3 screens. The **complete list of all 30 ideas with their origin is in `docs/IDEAS.md`** in the repository.

| Method | Examples | What it led to |
|---|---|---|
| Brainstorming (L3 s3), 20 ideas | week list with status; "Needs people" filter; "I can't come" button; swap board; push notification; chat per shift | List, filter, release (B1, B2, B6) |
| Synectics (L3 s4), 5 ideas | the empty shift "shouts" that nobody is coming; a cinema seat map; a door that recognises who enters | Red EMPTY label with count (1/2); training check |
| Enlargement (L3 s5), 5 ideas | reverse: the shift looks for volunteers; random word "lantern" (a visible signal); thesis/antithesis/synthesis on chat | Suggestions kept as future work; chat left out |

| Concept | Needs / Kano M | Ease of use | Effort | Fits 3 screens, no backend |
|---|---|---|---|---|
| **C1** Status list, filter, details, My shifts | K1–K8 | Few steps, big buttons | Low | Yes |
| C2 Calendar of free hours | Partly | Medium | High | Hard |
| C3 Push and automatic filling | K1, K5 | Good | High, needs server | No |
| C4 Chat with structured messages | K5 | Repeats chat problem | Medium | Partly |
| C5 Swap board | K5 only | Medium | Medium | Needs many users |

**Chosen: C1**, with swaps solved in the simplest way: a volunteer releases a shift and it is open at once. It meets every must-be feature with the fewest screens and the cheap attractive feature K9. C3 would be the next step but needs a server.

## 7. The app and the decision table

Expo SDK 58 with TypeScript, hard-coded data, plain React state. Three screens: **Shifts**, **Shift details** and **My shifts**. A header selects one of five demo users and the text size. Statuses use text and symbols, never colour alone (e.g. "✖ EMPTY (0/2)", "✔ FULL (2/2)"). Every UI element in the code is tagged with its UI ID and requirements (G s17). The screenshots below are real **Expo web screenshots** taken by the automated test (390 × 844).

<div class="shots">
<figure><img src="screenshots/run2-after/01-shifts-normal.png"><figcaption>Screen 1: Shifts (P3)</figcaption></figure>
<figure><img src="screenshots/run2-after/05-training-block.png"><figcaption>Screen 2: Details, training block (P5)</figcaption></figure>
<figure><img src="screenshots/run2-after/08-vet-trip.png"><figcaption>Screen 2: vet trip details (P4)</figcaption></figure>
<figure><img src="screenshots/run2-after/04-my-shifts-eetu.png"><figcaption>Screen 3: My shifts (P2)</figcaption></figure>
<figure><img src="screenshots/run2-after/07-cat-notes.png"><figcaption>Cat notes (P3)</figcaption></figure>
</div>

**Decision table.** P = persona, K = Kano feature and class, F = sub-function, R = requirement.

| UI | Decision | P | K | F | R | Why |
|---|---|---|---|---|---|---|
| UI-0 | Text at least 16 px, buttons 52 px high | P3 | K8 M | F8 | R14, R15 | Old phone, easy touch |
| UI-1 | Demo user picker | all | – | F11 | R21 | Shows each persona without login |
| UI-2 | "Text: Normal / Large" switch | P3 | K8 M | F8 | R16 | Only P3 needs it, so a switch |
| UI-3 | Red summary: "5 shifts EMPTY · 5 need more people" | P1, P2, P5 | K1 M | F1 | R3 | Empty shifts found too late today |
| UI-4 | Filter "All / Needs people", kept on Back | P1, P2, P5 | K1 M | F1 | R4, R22 | Only open shifts; reset bug fixed |
| UI-5 | Shift card: date, 24 h time, status with count | all | K1 M | F1 | R1, R2, R20 | List first; text status |
| UI-6 | Tabs "Shifts / My shifts", "Back" | all | – | F10 | R19, R20 | Simple navigation |
| UI-7 | Shift info with names of volunteers | P1, P2 | K1 M | F1 | R2 | Coordinator sees who has the shift |
| UI-8 | One button: Sign up or Release shift | P2, P4, P5, P1 | K2 M, K4 M, K5 M | F2, F4, F5 | R5, R6, R10, R11 | One action per state, no double sign-up |
| UI-9 | Reason text when sign-up is blocked | P1, P5 | K3 M, K4 M | F3, F4 | R6, R7, R9 | Disabled button needs an explanation |
| UI-10 | Cat notes block | P5 | K6 M | F6 | R12 | Notes are on paper today |
| UI-11 | Vet trip details block | P4, P1 | K7 M | F7 | R13 | Driver lacks address or carrier |
| UI-12 | Confirmation message | all | K2, K5 | F2, F5 | R5, R11 | Clear feedback |
| UI-13 | My shifts list | P2–P5 | K2 M | F9 | R17 | Own shifts in one place |
| UI-14 | "Next shift" banner | P2–P5 | K9 A | F9 | R18 | The one attractive feature |
| UI-15 | "Not available: requires medication training" on the card | P5, P1 | K3 | F3 | R8 | Added after the walkthroughs |

**Not built:** in-app chat (K10, reverse for P1 and P3); push notifications and automatic suggestions (need a server); the coordinator assigning other people (no must-be feature needs it); login and sync (excluded); calendar of free hours (too big for 3 screens).

# Stage 3: Evaluation

## 8. Evaluation

Three kinds of checks were done and are kept apart: **unit tests** of the logic (Node), **browser tests** of the Expo web export (headless Chrome 159, phone-sized viewport) and **build checks**. No physical device, screen reader or system font-size setting was tested. Commands and outputs are in `docs/TEST_RESULTS.md`.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | No errors |
| `npm test` (14 logic tests) | 14 of 14 pass |
| `npx expo-doctor` / `npx expo install --check` | 20/20 passed / up to date |
| Web export; Android bundle | Both build (Android is a build check only) |
| Browser tests, final app | 25 of 25 pass |

### 8.1 Requirement verification

Every requirement has a test. "(+unit)" means a unit test also covers it.

{{TEST_COMPACT}}

In the first browser run R3 and R4 failed because the expected counts in the test were wrong (the app was right), one script clicked on the wrong tab, and the R16 scan counted a hidden `<noscript>` text. The tests were corrected; the version before the improvement then passed 23 of 23, and the final app 25 of 25.

### 8.2 Kano check and persona walkthroughs

**Kano check (G s18):** every must-be feature of every persona is in the UI. P1: K1, K3, K4, K5, K7 (UI-3 to UI-5, UI-8 to UI-11). P2: K1, K2. P3: K8 (UI-0, UI-2). P4: K2, K7. P5: K1, K2, K6.

**Walkthroughs.** Scripts played each persona through the scenario on the real app (simulated, no real users). Full steps are in `docs/test-results/walkthrough-*.json`.

{{WALK_COMPACT}}

### 8.3 Improvements

**1. Restricted shifts looked like any other shift (P5, P4).** Before, the list gave no sign of the training requirement, so Nina opened the medication round and went back (2 wasted taps). Now the card says "Not available: requires medication training" (UI-15, new requirement R8, new tests). Nina's walkthrough dropped from 4 to 2 taps.

**2. The filter was reset on Back (P2).** After opening a shift, the list showed all 13 shifts again. The filter now stays (R22). After the fix the list still shows 10 shifts.

<div class="shots two">
<figure><img src="screenshots/run1-before/12-nina-list.png"><figcaption>Before: restricted shifts look normal</figcaption></figure>
<figure><img src="screenshots/run2-after/12-nina-list.png"><figcaption>After: label on the card</figcaption></figure>
</div>

Both were retested (unit 14/14, browser 25/25).

**Open issues:** at Large text the header takes about 20 % of the screen; release has no confirmation step; a released shift is visible to others only because all demo users share one device; no device test.

# Stage 4: Communication

## 9. Reflection

The work is compared with the simple four-stage model (L2 s3; G s4) and with March's model (L2 s9), which separates deduction (analyse, predict) from induction (evaluate, refine).

![Process](diagrams/process.png)

- **What had to be done:** a 3-screen Expo app, each UI decision justified with the course methods, every requirement tested, and this report (G s23).
- **What was achieved:** a working prototype, five personas, a Kano analysis, function diagrams, 22 tested requirements, a decision table and two improvements.
- **Where the process followed the model:** exploration produced the personas, Kano table, functions and requirements before the code; generation produced ideas, one concept and the UI; evaluation tested every requirement and ran the walkthroughs; communication is this report.
- **Where it differed:** the process was not linear. The walkthroughs sent the work back from evaluation to generation twice (R8 and R22), which is March's induction followed by deduction (a label should save taps; measured 4 → 2). The ideas were generated after the scope was known, so they mostly confirmed and extended the concept; the 3-screen limit narrowed the ideas early. The tests also needed correction (R3, R4).
- **What the process shows:** EARS made tests almost mechanical (each "when … shall" became one click sequence and expected text). The Kano disagreements kept the chat out. The requirement tests passed while Nina still wasted taps, so walkthroughs found problems the tests did not.
- **Future work:** test on a real phone, collect real Kano answers, add a release confirmation, keep the header compact at large text.

This reflection describes the documented process only; it is not a personal account by the student.

## References

- G: `Graded_React_Native_Project.pptx`, s3–8 (recaps, Kano matrix s8), s10–19 (stages, laundry example), s21–22 (case), s23 (hand-in, template), s24 (grading).
- L1: `1_Theory_lesson (5).pptx`, s13–16 (opportunity, horizons, charter).
- L2: `2_Theory_lesson.pptx`, s3 (simple model), s4 (descriptive, prescriptive), s9 (March), s10 (problem and solution space).
- L3: `3_Theory_lesson.pptx`, s3 (brainstorming), s4 (synectics), s5 (enlargement), s8–14 (user scenarios).
- L4: `4_Theory_lesson.pptx`, s4–9 (function analysis), s12 (Mermaid), s13–16 (EARS), s17 (ISO/IEC/IEEE 29148 characteristics), s18–19 (smells).
- L5: `5_Theory_lesson.pptx` (mobile programming).
- Tools: Expo SDK 58, React Native, TypeScript, Node `node:test`, Mermaid, puppeteer-core with Chrome.
