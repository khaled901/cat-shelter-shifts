// Kano data. Answers are ANALYTICAL ESTIMATES by the report author based on the case text (not survey results).
// Course matrix: G slide 8. rows = answer when app HAS the feature (functional), columns = answer when it does NOT (dysfunctional).
export const ANS = ['Like', 'Expect', 'Neutral', 'Tolerate', 'Dislike'];
export const MATRIX = {
  Like:     ['Q', 'A', 'A', 'A', 'P'],
  Expect:   ['R', 'I', 'I', 'I', 'M'],
  Neutral:  ['R', 'I', 'I', 'I', 'M'],
  Tolerate: ['R', 'I', 'I', 'I', 'M'],
  Dislike:  ['R', 'R', 'R', 'R', 'Q'],
};
export const classify = (f, d) => MATRIX[f][ANS.indexOf(d)];

export const PERSONAS = [
  { id: 'P1', name: 'Maria', role: 'Coordinator' },
  { id: 'P2', name: 'Eetu', role: 'Student volunteer' },
  { id: 'P3', name: 'Raili', role: 'Retired volunteer' },
  { id: 'P4', name: 'Timo', role: 'Volunteer driver' },
  { id: 'P5', name: 'Nina', role: 'New volunteer' },
];

// f = answer if the app HAS it, d = answer if the app does NOT have it, why = reason (case fact or marked assumption)
const k = (f, d, why) => ({ f, d, why });
export const FEATURES = [
  { id: 'K1', name: 'See all shifts with a text status (EMPTY / NEEDS n MORE / FULL) and the number of empty shifts', fn: 'F1', answers: [
    k('Expect', 'Dislike', 'Case: empty shifts are noticed only the day before; she needs the overview to stop phoning.'),
    k('Expect', 'Dislike', 'Case: free hours change every week; he must see which shifts are open (assumption: he checks on the phone).'),
    k('Expect', 'Tolerate', 'Case: she comes every Tuesday morning, so she does not need an overview; she could keep her routine (assumption).'),
    k('Like', 'Tolerate', 'Case: he only does vet trips; an overview helps him find them, but the phone call still works today (assumption).'),
    k('Expect', 'Dislike', 'Case: new volunteers must see what is open and what they may take; without it they ask in the chat (assumption).'),
  ] },
  { id: 'K2', name: 'Sign up for a shift with one tap and see my own shifts', fn: 'F2, F9', answers: [
    k('Like', 'Dislike', 'Case: she fills the list and phones around; every self-service sign-up means fewer calls (more is better).'),
    k('Expect', 'Dislike', 'Case: his free hours change weekly; without sign-up the app is useless to him.'),
    k('Expect', 'Tolerate', 'Case: fixed Tuesday routine, already on the list; could carry on without it (assumption).'),
    k('Expect', 'Dislike', 'Case: he must be able to take a vet trip; today it is a phone call.'),
    k('Expect', 'Dislike', 'Case: a new volunteer joins by signing up for suitable shifts.'),
  ] },
  { id: 'K3', name: 'Training check: untrained volunteers cannot take restricted shifts (medication, driving)', fn: 'F3', answers: [
    k('Expect', 'Dislike', 'Case: new volunteers sign up for tasks they are not trained for, e.g. medication; she must stop that.'),
    k('Neutral', 'Neutral', 'He is trained (assumption); the check does not change his use.'),
    k('Neutral', 'Neutral', 'She is experienced (assumption); the check does not affect her.'),
    k('Neutral', 'Tolerate', 'He only does vet trips; a driver check is nice but he is already the driver (assumption).'),
    k('Like', 'Neutral', 'Case: "not yet allowed to give medication alone"; a clear block protects her, but she can ask the coordinator without it (assumption).'),
  ] },
  { id: 'K4', name: 'Prevent double booking: full shift, already signed up, overlapping shift', fn: 'F4', answers: [
    k('Expect', 'Dislike', 'Case: two people turn up for one shift and nobody for another.'),
    k('Like', 'Dislike', 'Case: his timetable changes; blocking clashes helps him avoid mistakes (more is better).'),
    k('Expect', 'Tolerate', 'She has one fixed shift per week, so clashes are rare (assumption).'),
    k('Expect', 'Tolerate', 'He has few trips, so clashes are rare (assumption).'),
    k('Neutral', 'Neutral', 'As a new volunteer she signs up rarely at first (assumption).'),
  ] },
  { id: 'K5', name: 'Release my shift in the app so everyone sees it as open', fn: 'F5', answers: [
    k('Expect', 'Dislike', 'Case: she phones around when someone cancels; swaps get lost in the chat (200 messages a week).'),
    k('Like', 'Dislike', 'Case: his free hours change; he needs to give a shift back quickly (more is better).'),
    k('Neutral', 'Tolerate', 'Fixed routine; she rarely cancels (assumption).'),
    k('Expect', 'Tolerate', 'A cancelled vet trip is rare, and a phone call still works (assumption).'),
    k('Neutral', 'Tolerate', 'She may cancel a first shift, but can tell the coordinator (assumption).'),
  ] },
  { id: 'K6', name: 'Cat-specific notes shown on the shift (e.g. "Miro bites when picked up")', fn: 'F6', answers: [
    k('Like', 'Tolerate', 'Case: notes are on paper at the shelter; digital notes are nice but paper works (assumption).'),
    k('Like', 'Dislike', 'He does not know all 30 cats; more information before the shift is better (assumption).'),
    k('Neutral', 'Neutral', 'She knows the cats from years of Tuesdays (assumption).'),
    k('Neutral', 'Neutral', 'His cat information comes through K7 (the vet trip details).'),
    k('Expect', 'Dislike', 'Case: she is new; without the notes she can be bitten or give the wrong food (assumption on severity).'),
  ] },
  { id: 'K7', name: 'Vet trip details: cat, carrier, clinic name and address, appointment time', fn: 'F7', answers: [
    k('Expect', 'Dislike', 'Case: the driver often lacks the address or carrier; she is the one who gets the phone call.'),
    k('Neutral', 'Neutral', 'He does not drive vet trips.'),
    k('Neutral', 'Neutral', 'She does not drive vet trips.'),
    k('Expect', 'Dislike', 'Case: "Needs to know which cat, which carrier, which clinic"; today he gets it by phone and often lacks it.'),
    k('Neutral', 'Neutral', 'She does not drive vet trips.'),
  ] },
  { id: 'K8', name: 'Large readable text and big buttons, with a "Large text" switch', fn: 'F8', answers: [
    k('Neutral', 'Neutral', 'Uses the app on a normal phone (assumption).'),
    k('Like', 'Neutral', 'Reads quickly while moving between classes (assumption); nice but not needed.'),
    k('Expect', 'Dislike', 'Case: old phone with large text; she does not like apps; unreadable text means she stops using it.'),
    k('Like', 'Tolerate', 'Reads in the car or at the clinic (assumption).'),
    k('Neutral', 'Neutral', 'No special reading need is stated in the case.'),
  ] },
  { id: 'K9', name: 'Next-shift reminder banner on "My shifts"', fn: 'F9', answers: [
    k('Neutral', 'Neutral', 'She plans the whole week, not her own shifts (assumption).'),
    k('Like', 'Neutral', 'Timetable changes make it easy to forget a shift (assumption).'),
    k('Like', 'Neutral', 'A clear "next shift" is helpful for someone who dislikes apps (assumption).'),
    k('Like', 'Tolerate', 'Trips are rare, so a reminder is helpful (assumption).'),
    k('Like', 'Neutral', 'A first shift is easy to forget (assumption).'),
  ] },
  { id: 'K10', name: 'Group chat inside the app', fn: '–', answers: [
    k('Dislike', 'Neutral', 'Case: the WhatsApp group gets 200 messages a week and swaps get lost; a chat in the app repeats the problem.'),
    k('Neutral', 'Neutral', 'WhatsApp already exists for him (assumption).'),
    k('Dislike', 'Neutral', 'Case: she does not like apps; more features make the app harder.'),
    k('Neutral', 'Neutral', 'He gets trips by phone today; a chat would not change that (assumption).'),
    k('Like', 'Neutral', 'She may want to ask questions (assumption).'),
  ] },
];

// compute classes and a consolidated class/scope decision using the course scope rules (G slide 13)
for (const f of FEATURES) {
  f.classes = f.answers.map((a) => classify(a.f, a.d));
  const c = f.classes;
  const has = (x) => c.includes(x);
  if (has('M')) { f.consolidated = 'M'; f.scope = 'in'; }
  else if (has('P')) { f.consolidated = 'P'; f.scope = 'in'; }
  else if (has('A') && !has('R')) { f.consolidated = 'A'; f.scope = 'in (attractive, max. 1–2)'; }
  else if (has('R')) { f.consolidated = 'R/A disputed'; f.scope = 'out'; }
  else { f.consolidated = 'I'; f.scope = 'out'; }
}
