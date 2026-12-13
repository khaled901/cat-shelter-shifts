<div class="title">

# Cat Shelter Shifts

### Design and development report for a volunteer scheduling app

**Course:** Product Design and Development, Savonia University of Applied Sciences

**Lecturer:** Jussi Nivamo

**Student:** Khaled Ahmed

**Project:** Cat Shelter Shifts (Expo / React Native prototype)

**Deadline:** 13 December 2026, 23:59

**Repository:** cat-shelter-shifts (GitHub link submitted separately in Moodle)

</div>

<div class="note">

**How to read this report.** Source references use short names: L1–L5 are the lecture files `1_Theory_lesson (5).pptx` to `5_Theory_lesson.pptx`, and G is `Graded_React_Native_Project.pptx`; "s7" means slide 7. The case description (G s21–22) is the user research. **No interviews, surveys or observations were made.** Personas, scenarios and Kano answers are *analytical estimates* built from the case; where something is an assumption and not stated in the case it is marked **[Assumed]**, and case facts are marked **[Case]**. All data in the app (names, cats, clinic) is fictional. The app was tested on **Expo web in a desktop browser with a phone-sized viewport**, not on a physical phone.

**Authorship and AI use.** The design work, app code, documentation, automated tests, screenshots and this report were produced mostly by **Claude Code** (Anthropic's AI coding assistant, model Claude Sonnet 5.5), working autonomously from the student's assignment brief and the course slides. The student, Khaled Ahmed, supplied the task and the course material, reviewed the result and is responsible for the submission. Where this report describes an activity (desk simulation, idea session, Kano estimates, test and walkthrough scripts), it was carried out by the AI assistant, not by the student. No real users or volunteers took part. Wording such as "the assistant" refers to Claude Code.

</div>

<div class="pagebreak"></div>

## Contents
1. Ideation · 2. Personas and scenarios · 3. Kano analysis · 4. Function analysis · 5. Requirements (EARS) · 6. Ideas and chosen concept · 7. The app and the decision table · 8. Evaluation · 9. Reflection · References

# Stage 1: Exploration

## 1. Ideation

**Product type.** A mobile app (software) for scheduling volunteer shifts. The shelter, the cats and the vet clinics stay as they are (L1 s16: service, software or physical product; G s11).

**Users.** A small cat shelter with about 40 volunteers and 30 cats [Case]. Five user types: coordinator, student volunteer, retired volunteer, volunteer driver, new volunteer [Case].

**Problem.** Shifts are kept in a shared spreadsheet and a WhatsApp group of 40 members. Empty shifts are noticed the day before, so the coordinator phones people in the evenings. The chat has about 200 messages a week and swap requests get lost. Sometimes two people come to one shift and nobody to another. New volunteers sign up for tasks they are not trained for, such as medication. Cat notes are on paper. The driver often lacks the clinic address or the right carrier [Case].

**Objectives.** (1) Everybody can see at a glance which shifts are empty. (2) Volunteers can take and release shifts themselves. (3) The app stops untrained volunteers and double bookings. (4) The right cat and vet-trip information is shown at the shift. (5) The app is readable, with large buttons and text, for the retired volunteer.

**Boundaries.** The app improves the existing scheduling process; it is not a general shelter management system. Included: viewing, taking and releasing shifts, a training check, cat notes, vet trip details. Not included: payments, medication logging, adoption records, messaging, real login, a backend, notifications, and fostering of kittens at home (this is arranged per kitten, not as a timed shift). The prototype has 3 screens, hard-coded data and local state.

**Innovation horizon.** Horizon 1: low risk, because it improves an existing way of working (spreadsheet and chat) with known technology (L1 s14; G s3).

## 2. Personas and scenarios

Method: the user scenario method of L3 s9–14 with its five steps. Steps 2 and 3 (observe and question users) are replaced by the case description (G s5, s12). Step 1 (practise being the user) was done by the AI assistant as a **desk simulation**: it walked through the *current* process (spreadsheet, chat, phone) in each role, based only on the case. No real person was involved. Step 4 is the persona and scenario; step 5 is the definition of goal, context, constraints and criteria.

**Step 1: practising the current process (simulation).** In the role of the coordinator: fill the spreadsheet on Sunday, post it in the chat, see on Tuesday evening that Wednesday morning is empty, and phone people until someone agrees. In the role of the retired volunteer: find the Tuesday row in a 200-message chat on a large-text phone. In the role of the new volunteer: fail to see in a spreadsheet row that the evening shift includes medication. In the role of the driver: get the clinic address by phone and forget the carrier number. These simulated experiences shaped the criteria below.

| ID | Persona | Based on the case [Case] | Added by me [Assumed] |
|---|---|---|---|
| P1 | **Maria**, coordinator | Part-time employee. Fills the shift list every week and phones around when someone cancels. | Uses a normal smartphone at work and at home. |
| P2 | **Eetu**, student volunteer | Free hours change every week with the timetable. | Checks the phone between classes. Trained for medication. |
| P3 | **Raili**, retired volunteer | Every Tuesday morning. Old phone with large text, does not like apps. | Knows the cats well. Trained for medication. Reads slowly and carefully. |
| P4 | **Timo**, volunteer driver | Only vet trips. Needs to know which cat, which carrier, which clinic. | Has a driving approval. Reads the phone in the car park or at the clinic. |
| P5 | **Nina**, new volunteer | Not yet allowed to give medication alone. | First month at the shelter, does not know all the cats. |

| | P1 Maria | P2 Eetu | P3 Raili | P4 Timo | P5 Nina |
|---|---|---|---|---|---|
| **Scenario** (today, without the app) | Tuesday 18:00. Wednesday morning feeding is still empty. She phones five volunteers; two do not answer. In the chat a swap request from Monday is buried. | Sunday evening. His timetable for next week changed. He scrolls the chat for open shifts and cannot tell which ones are still free. | Tuesday 06:30. She is not sure whether the shift is still hers because someone wrote about a swap in the chat. Her phone shows small text. | Wednesday. The coordinator phones: vet trip at 11:15. He writes down the address and forgets which carrier to bring. | Monday. She wants a shift, signs up for "Tuesday evening" and only at the shelter learns it includes medication. She is told to go home. |
| **Goal** | See at once which shifts are empty and fill them without phoning everyone. | Find an open shift that fits his week and take it, and give it back if the timetable changes. | Confirm her Tuesday shift and read the cat notes without difficulty. | Know cat, carrier and clinic address for the trip before he leaves home. | Take a shift she is allowed to do and avoid restricted ones. |
| **Context** | Office or home, evenings, weekly planning. | Phone, short breaks, changing week. | Home, early morning, old phone, large text. | In the car or at the clinic, one hand free. | At home, unsure about the rules. |
| **Constraints** | Time; cannot follow 40 chat members. | Short time; unstable timetable. | Dislikes apps; needs large text and few steps. | Only vet trips; little time to read. | Not trained for medication; unknown cats. |
| **Success criteria** | Empty shifts visible on the first screen · count of empty shifts · released shifts become visible at once | Open shifts can be filtered · sign-up in a few taps · release possible · clashes blocked | Text can be enlarged · buttons large · own shift easy to find · cat notes visible | Vet trip shows cat, carrier, clinic, address, time · only drivers can take it | Restricted shifts clearly marked · cannot sign up for them · cat notes before the shift |

The five personas are used in all later stages by their IDs P1–P5.

## 3. Kano analysis

**Method.** The AI assistant listed 10 candidate features (K1–K10) from the scenarios. For every feature it answered the two Kano questions as each persona: "How do you feel if the app **has** it?" (functional) and "... if it **does not have** it?" (dysfunctional), with the answers *like, expect, neutral, tolerate, dislike*, and classified the pair with the evaluation table of G s8 (below). The answers are **analytical estimates from the case and stated assumptions, not survey results**. The classification was computed by a script from the table, so it follows the answers and was not adjusted to fit the design.

{{MATRIX}}

{{KANO_DETAIL}}

### 3.1 Summary and scope

{{KANO_SUMMARY}}

**Scope rule** (G s13): must-be (M) for any persona → in; performance (P) if practical; at most one or two attractive (A); indifferent (I) and reverse (R) → out. Result: K1–K8 are in because each is M for at least one persona; K9 is the one attractive feature chosen; K10 is out.

**Where personas disagree (design decisions).**
- **K1 overview:** M for P1, P2, P5 but only I for P3 (she has a fixed routine). Decision: keep the Shifts list as the first screen, but P3 must be able to reach her own shift with one tap on "My shifts" (K2) and read it at large text (K8).
- **K3 training check:** M for the coordinator, I for trained volunteers and only A for P5. Decision: enforce it, and show the reason in plain words so that it also helps P5.
- **K6 cat notes:** M for P5 but I for P3 and P4. Decision: show notes only where cats are linked to the shift, so experienced volunteers are not bothered.
- **K8 large text:** M for P3 but only A or I for the others. Decision: a switch "Text: Normal/Large" instead of making everything large for everyone.
- **K10 in-app chat:** R for P1 and P3, A for P5. Decision: **out**. A chat would recreate the 200-message problem; the existing WhatsApp group stays for conversation, the app only holds shift facts (counter-planning, section 6).

## 4. Function analysis

Method: L4 s4–9. Start with the black box (inputs and outputs), open the box into sub-functions F1–F11, draw a block diagram with a system boundary. Diagrams are drawn in Mermaid (L4 s12) and rendered with the `mermaid` npm package in a headless browser; the source is included.

### 4.1 Black box

![Black box](diagrams/blackbox.png)

{{MMD:blackbox}}

### 4.2 Sub-functions and the Kano features they serve

{{FUNC_TABLE}}

F10 and F11 are not Kano features. F10 supports all screens; F11 (demo user selector) replaces a login that the assignment excludes.

### 4.3 System boundary

![System boundary](diagrams/system.png)

{{MMD:system}}

**Inside the boundary:** F1–F11, the hard-coded shift, cat and volunteer data and the React state that stores sign-ups. **Outside, closed boxes:** the spreadsheet and WhatsApp group (replaced, not connected), the shelter itself with its cats, carriers and vet clinics (the app only shows fixed information about them), and a backend or shared database, which does **not exist**. The prototype therefore keeps all data on one device: when a different demo user is chosen on the same device, the same local state is shown. It does not synchronise between phones. No real external system is connected.

## 5. Requirements (EARS)

Method: EARS patterns (L4 s14–15; G s7), each requirement tied to a sub-function (F) and a Kano feature (K) and tagged in the code with the UI element that implements it. R8 and R22 were **added after the evaluation** (section 8.4); all others were written before the app was built.

{{REQ_TABLE}}

### 5.1 Quality review (ISO/IEC/IEEE 29148 and smells)

The requirements were checked against the characteristics in L4 s17 (necessary, appropriate, unambiguous, complete, singular, feasible, verifiable, correct, conforming) and the smell list in L4 s19. This is a review by the AI assistant against that list; it is **not a formal conformance claim** to the standard.

| Check | Result |
|---|---|
| Smells (fast, easy, user-friendly, intuitive, flexible, as appropriate, and/or, minimise, best) | None remain. The coordinator's wish "easy, fast and user-friendly" (G s22) was turned into observable requirements: R1/R3 (overview on the first screen), R14–R16 (text and button size), R5 (one tap to sign up with confirmation), R17/R20 (own shifts and details reachable by tapping). |
| Verifiable | Every requirement has a test in section 8 (unit, UI or measurement). |
| Singular | Mostly yes. **R2** bundles date, time and status of one card, **R13** lists five fields of one vet trip, and **R20** contains two events (open, Back). They are kept together because they are checked together (partial). |
| Feasible | All implemented in the prototype with local data. |
| Necessary / appropriate | Each traces to a Kano feature (column K), except R21 (prototype scaffolding, marked). |
| Complete / unambiguous | Numbers are given where measurable (16 px, 48 px, 1.3, 24-hour). "Eligible" in R5 is defined by R6, R7, R9 and R10. |
| Open weakness | R3 says "need more people": defined as fewer volunteers than needed (see the status text in R2). |

# Stage 2: Generation

## 6. Ideas and chosen concept

I used three methods from L3 (brainstorming s3, synectics s4, enlargement s5) on the **hardest function: making empty shifts visible and filled early (F1 with F5)**, the root of the coordinator's evening phone calls. This was an **individual design exercise carried out by the AI assistant**; no team session took place and the student did not take part in it.

**Brainstorming rules (set before, as L3 s3 requires).** Aim for at least 15 ideas, no criticism while collecting, the exercise ends at 20 ideas. Keeping rule: keep an idea if it serves a must-be or performance feature, needs no backend and fits in 3 screens.

| # | Idea | Origin |
|---|---|---|
| B1 | Week list with a status for every shift | brainstorming |
| B2 | "Needs people" filter | brainstorming |
| B3 | Push notification when a shift becomes empty | brainstorming |
| B4 | Swap board where cancelled shifts are offered | brainstorming |
| B5 | Automatic reminder to the coordinator 3 days before an empty shift | brainstorming |
| B6 | "I can't come" button that releases the shift at once | brainstorming |
| B7 | Calendar where volunteers mark free hours | brainstorming |
| B8 | QR code at the shelter door for check-in | brainstorming |
| B9 | Chat per shift | brainstorming |
| B10 | Badges for covering empty shifts | brainstorming |
| B11 | Suggest volunteers for an empty shift | brainstorming |
| B12 | Waiting list for full shifts | brainstorming |
| B13 | Sync to the phone calendar | brainstorming |
| B14 | Big home screen "My next shift" | brainstorming |
| B15 | Monday e-mail digest of empty shifts | brainstorming |
| B16 | Coordinator dashboard with counts | brainstorming |
| B17 | Swap with a named colleague | brainstorming |
| B18 | Training labels on shifts | brainstorming |
| B19 | Voice reading of the next shift | brainstorming |
| B20 | Printable list for people who dislike apps | brainstorming |
| S1 | Personal analogy: "If I were the empty shift, I would shout that nobody is coming." → red, loud EMPTY label with a count at the top | synectics (personal) |
| S2 | Personal analogy as Raili's old phone: "Do not make me hunt; show me my shift first." → "My shifts" with a Next-shift banner and large text | synectics (personal) |
| S3 | Symbolic analogy: a cinema seat map, free and taken seats at a glance → status with count (1/2) | synectics (symbolic) |
| S4 | Fantasy analogy: "a shift that calls the right volunteer by itself" → notifications and automatic suggestion (needs a backend; out of the prototype, B3/B11) | synectics (fantasy) |
| S5 | Fantasy from L3 s4, "a door that recognises who opens it" → the app recognises the qualification and blocks restricted shifts | synectics (fantasy) |
| E1 | Reverse the problem: the shift looks for volunteers instead of volunteers for the shift → a suggestion list for the coordinator (B11), kept as future work | enlargement (transform) |
| E2 | Make the problem smaller: first solve only visibility, sign-up and release | enlargement (smaller) |
| E3 | Make the problem bigger: whole shelter management → rejected, outside the charter | enlargement (bigger) |
| E4 | Random input: the word drawn by a script from a short list was "lantern" → a lantern signals that someone must come → the visible EMPTY signal at the top (supports S1) | enlargement (randomise) |
| E5 | Counter-planning: thesis "keep WhatsApp for everything", antithesis "remove all chat", synthesis "the app holds shift facts, WhatsApp keeps the conversation" → K10 excluded | enlargement (counter-planning) |

**Concepts compared.** The ideas were grouped into five concepts.

| Concept | User needs / Kano M | Ease of use | Effort | Fits 3 screens, no backend |
|---|---|---|---|---|
| C1 Status list + filter + details + My shifts (B1, B2, B6, B14, B16, B18, S1–S3, S5, E2) | Covers K1–K8 | Few steps, big buttons | Low | Yes |
| C2 Calendar of free hours (B7, B13) | K1 partly, no K3–K7 | Medium | High | Hard |
| C3 Push and automatic filling (B3, B5, B11, S4, E1) | K1, K5 strongly | Good | High, needs a server | No |
| C4 Chat with structured messages (B9, B4, B17) | K5 | Repeats the chat problem (R for P1, P3) | Medium | Partly |
| C5 Swap board (B4, B12) | K5 only | Medium | Medium | Needs several users |

**Chosen concept: C1**, with the swap problem solved in its simplest form: a volunteer releases a shift (B6) and it is immediately open and counted in the summary. Reasons: it meets every must-be feature (K1–K8) with the fewest screens; the attractive feature K9 is cheap (B14, S2); C3 would be the best next step but needs a server, which the assignment excludes (G s23); C4 would be a reverse feature for P1 and P3. The concept is justified by R1–R22 and by the Kano classes in section 3.

## 7. The app and the decision table


**Project:** Expo SDK 58 / React Native with TypeScript. Hard-coded data in `src/data.ts`, pure logic in `src/logic.ts`, three screens in `src/screens/`, shared components in `src/ui.tsx`. Navigation is plain React state (no router library) because there are only three screens. Every UI element in the code carries a comment with its UI ID and requirement IDs (as in G s17). Colour is never the only signal: statuses use text labels and symbols, e.g. "✖ EMPTY (0/2)", "◐ NEEDS 1 MORE (1/2)", "✔ FULL (2/2)".

**Three screens:** (1) **Shifts** overview, (2) **Shift details** (sign up, release, cat notes, vet trip), (3) **My shifts** with the next-shift banner. A header lets the user pick one of five demo users and the text size.

Screenshots are **Expo web screenshots** (Chrome, 390 × 844 viewport) taken by the automated UI test, not mock-ups.

<div class="shots">
<figure><img src="screenshots/run2-after/01-shifts-normal.png"><figcaption>Screen 1: Shifts (as P3 Raili)</figcaption></figure>
<figure><img src="screenshots/run2-after/12-nina-list.png"><figcaption>Shifts list as P5 Nina, with "Not available" labels (UI-15)</figcaption></figure>
<figure><img src="screenshots/run2-after/05-training-block.png"><figcaption>Screen 2: training block (P5)</figcaption></figure>
<figure><img src="screenshots/run2-after/06-conflict-block.png"><figcaption>Screen 2: overlap block (P3)</figcaption></figure>
</div>
<div class="shots">
<figure><img src="screenshots/run2-after/08-vet-trip.png"><figcaption>Screen 2: vet trip details (P4)</figcaption></figure>
<figure><img src="screenshots/run2-after/07-cat-notes.png"><figcaption>Screen 2: cat notes (P3)</figcaption></figure>
<figure><img src="screenshots/run2-after/03-signup-confirmation.png"><figcaption>Sign-up confirmation (P2)</figcaption></figure>
<figure><img src="screenshots/run2-after/04-my-shifts-eetu.png"><figcaption>Screen 3: My shifts (P2, after sign-up)</figcaption></figure>
</div>
<div class="shots">
<figure><img src="screenshots/run2-after/09-shifts-large-text.png"><figcaption>"Text: Large" (P3)</figcaption></figure>
<figure><img src="screenshots/run2-after/11-user-picker.png"><figcaption>Demo user picker (UI-1)</figcaption></figure>
<figure><img src="screenshots/run2-after/02-shifts-filter-needs.png"><figcaption>Filter "Needs people"</figcaption></figure>
</div>

### 7.1 Decision table

Every UI element with a decision behind it. P = persona, K = Kano feature with the class for the persona(s) concerned (from section 3), F = sub-function, R = requirement.

| UI | UI decision | Persona | Kano | F | R | Justification |
|---|---|---|---|---|---|---|
| UI-0 | Global minimum text 16 px, buttons 52 px high (≥ 48) | P3 (all) | K8 M (P3) | F8 | R14, R15 | Retired volunteer with an old phone; big touch targets for everybody. |
| UI-1 | Demo user picker in the header | all | – (prototype) | F11 | R21 | Shows how each persona sees the app without a login (not allowed by the assignment). |
| UI-2 | "Text: Normal / Large" switch in the header | P3 | K8 M | F8 | R16 | P3 needs large text; others are indifferent, so it is a switch. |
| UI-3 | Red-framed coverage summary at the top of the Shifts screen: "5 shifts EMPTY · 5 need more people" | P1, P2, P5 | K1 M | F1 | R3 | Empty shifts are noticed too late today. |
| UI-4 | Filter "All shifts / Needs people", kept when going back | P1, P2, P5 | K1 M | F1 | R4, R22 | Shows only shifts that need people; the filter was reset on Back before the walkthrough (section 8.4). |
| UI-5 | Shift card: date, 24-hour time, title, text status with count, "YOUR SHIFT" marker | all | K1 M (P1, P2, P5) | F1 | R1, R2, R20 | List first, in date order; never colour only. |
| UI-6 | Tab bar "Shifts / My shifts" and "← Back" | all | supports K1, K2 | F10 | R19, R20 | Simple navigation with two fixed places. |
| UI-7 | Shift information block on the details screen incl. who is signed up | P1, P2 | K1 M | F1 | R2 | The coordinator sees who has the shift; names in the chat get lost today. |
| UI-8 | One primary button: "Sign up", or "Release shift" when signed up; disabled when blocked | P2, P4, P5 (K2), P1, P2 (K5) | K2 M, K4 M, K5 M | F2, F4, F5 | R5, R6, R10, R11 | One clear action per state; prevents double sign-up; giving a shift back takes one tap. |
| UI-9 | Reason text next to the disabled button ("This shift is full.", "Requires medication training ...", "Overlaps with your shift ...") | P1, P5 (K3), P1, P2 (K4) | K3 M, K4 M | F3, F4 | R6, R7, R9 | A disabled button without an explanation is confusing; the reason is text, not colour. |
| UI-10 | "Cat notes" block with every linked cat | P5 (M), P1, P2 | K6 M | F6 | R12 | Notes are on paper today ("Miro bites when picked up"). |
| UI-11 | "Vet trip details" block: cat, carrier, clinic, address, time | P4, P1 | K7 M | F7 | R13 | The driver lacks address or carrier today. |
| UI-12 | Green confirmation message after sign-up/release | all | K2, K5 | F2, F5 | R5, R11 | Clear feedback after an action. |
| UI-13 | My shifts list; tap opens details (where Release is) | P2, P3, P4, P5 | K2 M | F9 | R17 | Own shifts in one place. |
| UI-14 | "Next shift" banner | P2, P3, P4, P5 | K9 A | F9 | R18 | The one attractive feature chosen. |
| UI-15 | "⛔ Not available: requires medication training" on the list card (added after evaluation) | P5, P1 | K3 (A for P5, M for P1) | F3 | R8 | Nina wasted taps on restricted shifts (section 8.4). |

**Features not built, and why.** K10 in-app chat: R for P1 and P3, recreates the chat problem. Push notifications and automatic suggestions (S4, E1): need a server. Coordinator editing or assigning other people: no must-be feature needs it; the coordinator's M features are visibility, prevention and release. Real login and sync between phones: excluded by the assignment. Language switch: no persona needs it. Fostering at home: not a timed shift. Calendar of free hours (C2): high effort, would not fit three screens.

# Stage 3: Evaluation

## 8. Evaluation

Three different kinds of checks were done and they must not be confused: **automated logic tests** (Node), **automated browser tests of the Expo web export** (headless Chrome 159, phone-sized viewport, mouse clicks) and **build checks**. **No physical Android or iOS device was used**, no screen reader was used, and the phone's own system font-size setting was not tested (the "Text: Large" switch was). Full commands and outputs are in `docs/TEST_RESULTS.md` and `docs/test-results/`.

### 8.1 Checks and builds

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | No errors |
| Logic tests | `npm test` (node:test) | 14 of 14 pass |
| Expo health | `npx expo-doctor` | 20/20 checks passed |
| Dependency compatibility | `npx expo install --check` | Dependencies are up to date |
| Web export | `npx expo export --platform web` | Exported |
| Android bundle | `npx expo export --platform android` | Bundled (Hermes bytecode); **build check only, not run on a device** |
| Browser UI test | `node tools/ui-test.mjs run2-after` | 25 of 25 pass |

### 8.2 Requirement verification (after the improvement, run 2)

Every requirement has at least one test. "Unit" means a unit test on the logic that names the requirement. All other rows are browser tests on Expo web. Physical-device testing: **Not tested** for all requirements.

{{TEST_TABLE}}

**Test history (honest record).** In the first run of the browser test, 2 checks (R3, R4) failed because *the expected numbers written into the test were wrong* (4 shifts needing people and 2 full shifts had been assumed; the correct numbers are 5 and 3). The app was right; the test was fixed. Another failure was a script error (it clicked "Back" on the wrong tab). R16 first failed because the script also measured a hidden `<noscript>` element; the scan was fixed. After these test corrections, run 1 (before the improvement) passed 23 of 23 checks; R8 and R22 did not exist yet. After the improvement, run 2 passed 25 of 25.

### 8.3 Kano check and persona walkthroughs

**Kano check (G s18): is every M feature of every persona in the UI?** Generated from the Kano table; "in UI" lists the UI element.

{{KANO_CHECK}}

**Persona walkthroughs.** These are **simulated walkthroughs run as scripts on the real app** (Expo web); no real users took part. Each lists the steps, whether the goal was reached, and the usability issues found. "Before" is the app before the improvement, "after" is the final app. The number of taps is counted by the script.

{{WALKTHROUGH}}

### 8.4 Improvement: from walkthrough to change

Two usability problems were found in the walkthroughs of the first version.

**Problem 1 (P5 Nina, also P4 Timo): restricted shifts looked like any other shift.** Before: the list card of "Evening feeding and medication round" and of the vet trip had no sign of the training requirement; Nina had to open the shift (1 tap) and press Back (1 tap) to learn that she cannot take it (2 wasted taps per restricted shift). Change: the list card now says "⛔ Not available: requires medication training" (UI-15, new requirement **R8**, new unit test, new browser test). After: Nina sees the label on the list, skips the shift and signs up for a suitable shift in **2 taps instead of 4**; the training block on the details screen (R7) stays as the safeguard. Reason: P5's goal "avoid restricted tasks" and K3 (M for P1, A for P5).

**Problem 2 (P2 Eetu): the "Needs people" filter was reset when going back from a shift.** Before: after opening a shift and tapping Back the list showed all 13 shifts again. Change: the filter state moved up to the App component and survives navigation (new requirement **R22**). After: the walkthrough shows the filtered list (10 cards) after Back. Reason: K1 is M for P2; browsing several empty shifts needed repeated filtering.

<div class="shots two">
<figure><img src="screenshots/run1-before/12-nina-list.png"><figcaption>Before: the medication round and the vet trip look like every other shift.</figcaption></figure>
<figure><img src="screenshots/run2-after/12-nina-list.png"><figcaption>After: "Not available: requires medication training" is on the card.</figcaption></figure>
</div>

Both changes were retested: unit tests 14/14, browser tests 25/25 (R8 and R22 pass), walkthroughs repeated.

**Issues left open.** (1) At Large text the header takes about 20 % of the screen height before any content (P3 walkthrough); the header could be made collapsible. (2) The coordinator sees a released shift only because all demo users share one device; real sharing needs a backend. (3) Release has no "are you sure?" step; an accidental tap releases the shift (it can be taken again, but it is a risk for P3). (4) No tests on a real device, with a screen reader or with the system font scaling.

# Stage 4: Communication

## 9. Reflection

**Design model (L2).** This section compares the documented process with the simple four-stage model: exploration, generation, evaluation, communication (L2 s3; G s4). It also uses March's model (L2 s9) because it names the back-and-forth between *deduction* (analyse and predict) and *induction* (evaluate and refine).

![Process](diagrams/process.png)

**What had to be done.** Design and build a 3-screen Expo app for a cat shelter, justify each UI decision with the course methods, test every requirement and write this report (G s23).

**What was achieved.** A working prototype with 3 screens, 22 requirements all with tests, five personas, a Kano analysis with computed classes, function diagrams in Mermaid, a decision table and an evaluation-driven improvement (in fact two).

**Where the process followed the model.** *Exploration* produced the idea, personas, Kano table, functions and EARS requirements before the app code; the requirement IDs R1–R7 and the UI tags were fixed first, so the decision table could point from each UI element to a requirement. *Generation* produced the idea list and one concept, then the Expo UI. *Evaluation* tested every requirement and ran the Kano check and the walkthroughs. *Communication* is this report with the decision table.

**Where it differed.** (1) The process was not linear. The walkthroughs sent the process back from evaluation to generation twice: Nina's wasted taps (R8) and the filter reset (R22). This is March's induction (evaluate, refine) followed by deduction (predict that a label saves taps, then measure 4 → 2 taps). (2) The creative methods were done after the Kano scope and the requirements were known, so the brainstorming mostly *confirmed and enlarged* the concept (for example the "needs people" filter and the explanation texts) instead of opening it widely; the strict "3 screens" limit also narrowed the idea space early. In a future project the idea session should run before the scope is fixed. (3) Testing itself looped: the first test expectations were wrong (R3, R4) and had to be corrected, which shows that the test must be checked as carefully as the app. (4) The simple model has no explicit step for moving between problem space and solution space (L2 s10); the case fixed the problem space to scheduling, and the 3-screen limit fixed the solution space.

**What the documented process shows.** Writing requirements in EARS made the tests almost automatic: each "when ... shall" became one click sequence and one expected text. The Kano classes showed that the coordinator's must-be features are about *prevention and visibility*, not about extra functions, and the disagreement list kept the chat out of the app. Evaluating with personas found two real problems that the requirement tests alone did not (all 23 tests passed while Nina still wasted taps). Possible improvements: test on a real phone, ask real volunteers for Kano answers, add a release confirmation, and keep the header compact at large text.

**AI-use disclosure.** This reflection describes the documented design process only. It was written by the AI assistant (Claude Code) and does not describe personal experiences or learning of the student. The report, code and tests were produced mostly by the AI assistant as stated on the title page; the student reviewed them and is responsible for the submission.

## References

- G: `Graded_React_Native_Project.pptx`, slides 3–8 (recaps, Kano matrix s8), 10–19 (stages and laundry example), 21–22 (case), 23 (hand-in and nine-section template), 24 (grading).
- L1: `1_Theory_lesson (5).pptx`, s13–16 (opportunity, horizons, charter).
- L2: `2_Theory_lesson.pptx`, s3 (simple model), s4 (descriptive and prescriptive), s9 (March), s10 (problem and solution space).
- L3: `3_Theory_lesson.pptx`, s3 (brainstorming), s4 (synectics), s5 (enlargement), s8–14 (user scenarios).
- L4: `4_Theory_lesson.pptx`, s4–9 (function analysis), s12 (Mermaid), s13–16 (EARS), s17 (ISO/IEC/IEEE 29148 characteristics), s18–19 (smells).
- L5: `5_Theory_lesson.pptx` (mobile programming, React Native tooling).
- Tools: Expo SDK 58, React Native 0.88, TypeScript, Node.js `node:test`, Mermaid (npm), puppeteer-core with Google Chrome for browser tests and the PDF.
