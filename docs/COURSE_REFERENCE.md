# Course reference (extracted from provided PPTX files)

Text was extracted with a local script (PowerShell + XML), slide by slide. Diagrams/images in the slides were not interpreted visually except where their text content was in the XML. No file was unreadable.

| File | Slides | Used for |
|---|---|---|
| `1_Theory_lesson (5).pptx` (L1) | 24 | Five characteristics (s7-8), opportunity & horizons (s13-15), opportunity process steps 1-6 (s16-22) |
| `2_Theory_lesson.pptx` (L2) | 13 | Simple 4-stage model (s3), descriptive vs prescriptive (s4), French (s5), Archer (s6-7), VDI (s8), March (s9), problem/solution space (s10) |
| `3_Theory_lesson.pptx` (L3) | 15 | Brainstorming (s3), Synectics (s4), Enlargement (s5), User scenarios 5 steps (s8-14) |
| `4_Theory_lesson.pptx` (L4) | 20 | Function analysis / black box (s4-9), Mermaid (s12), EARS (s13-16), ISO 29148 characteristics (s17), smells (s18-19) |
| `5_Theory_lesson.pptx` (L5) | 10 | Mobile programming / React Native tooling |
| `Graded_React_Native_Project.pptx` (G) | 24 | **Primary authority**: process (s10), examples (s11-19), case (s21-22), hand-in & report template (s23), grading (s24), Kano matrix (s8) |

Note: the Kano model itself is only taught on slide 8 of G (the "Recap" slide) — it is not in L1-L5.
Note: L2 slide 13 describes a separate weekly-document grading for another course; it does not apply to this assignment (G slide 24 does).

## Kano evaluation table (G s8), rows = "app HAS it", columns = "app does NOT have it"
|  | Like | Expect | Neutral | Tolerate | Dislike |
|---|---|---|---|---|---|
| **Like** | Q | A | A | A | P |
| **Expect** | R | I | I | I | M |
| **Neutral** | R | I | I | I | M |
| **Tolerate** | R | I | I | I | M |
| **Dislike** | R | R | R | R | Q |

M must-be, P performance, A attractive, I indifferent, R reverse, Q questionable.

## EARS patterns (L4 s14; G s7)
Ubiquitous *The <system> shall …* · Event-driven *When <trigger>, …* · State-driven *While <state>, …* · Unwanted *If <condition>, then …* · Optional *Where <feature>, …*

## ISO/IEC/IEEE 29148 characteristics (L4 s17)
necessary, appropriate, unambiguous, complete, singular, feasible, verifiable, correct, conforming. Smells (L4 s19): fast, easy, user-friendly, intuitive, flexible, as appropriate, and/or, minimise, best.
