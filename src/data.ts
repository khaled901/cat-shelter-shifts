// All data is fictional and hard-coded (no backend). Assumption A1 in the report.
import type { Cat, Shift, Volunteer } from './types';

/** Fixed "current time" of the prototype so that demos and tests are repeatable. */
export const PROTOTYPE_NOW = '2026-12-14T12:00';

// Demo users = the five personas P1..P5 (selectable in the app header).
export const DEMO_USERS: Volunteer[] = [
  { id: 'v1', name: 'Maria', role: 'Coordinator', personaId: 'P1', qualifications: ['medication'] },
  { id: 'v2', name: 'Eetu', role: 'Student volunteer', personaId: 'P2', qualifications: ['medication'] },
  { id: 'v3', name: 'Raili', role: 'Retired volunteer', personaId: 'P3', qualifications: ['medication'] },
  { id: 'v4', name: 'Timo', role: 'Volunteer driver', personaId: 'P4', qualifications: ['driver'] },
  { id: 'v5', name: 'Nina', role: 'New volunteer', personaId: 'P5', qualifications: [] },
];

// Other volunteers already on the list (only their names are needed).
export const OTHER_VOLUNTEERS: Volunteer[] = [
  { id: 'v6', name: 'Kalle', role: 'Volunteer', qualifications: ['medication'] },
  { id: 'v7', name: 'Sanni', role: 'Volunteer', qualifications: ['medication'] },
  { id: 'v8', name: 'Olli', role: 'Volunteer', qualifications: [] },
];

export const ALL_VOLUNTEERS: Volunteer[] = [...DEMO_USERS, ...OTHER_VOLUNTEERS];

export const CATS: Cat[] = [
  { id: 'c1', name: 'Miro', note: 'Bites when picked up. Do not lift him; let him come to you.' },
  { id: 'c2', name: 'Pätkä', note: 'Medicine at 18:00 (one tablet in wet food). Check the bowl is empty.' },
  { id: 'c3', name: 'Nuppu', note: 'Shy. Feed her in the quiet room, door closed.' },
  { id: 'c4', name: 'Tiikeri', note: 'Allergic to chicken. Use the green-label food only.' },
];

const CLINIC = {
  clinic: 'Tassu Vet Clinic (fictional)',
  address: 'Satamakatu 14, 70100 Kuopio',
};

export const INITIAL_SHIFTS: Shift[] = [
  { id: 's1', title: 'Morning feeding and cleaning', type: 'morning', date: '2026-12-14', start: '07:00', end: '10:00', capacity: 2, assigned: ['v6'], catIds: ['c1', 'c3'] },
  { id: 's2', title: 'Evening feeding', type: 'evening', date: '2026-12-14', start: '17:00', end: '19:00', capacity: 2, assigned: ['v7', 'v8'], catIds: ['c4'] },
  { id: 's3', title: 'Morning feeding and cleaning', type: 'morning', date: '2026-12-15', start: '07:00', end: '10:00', capacity: 2, assigned: ['v3'], catIds: ['c1', 'c3'] },
  { id: 's13', title: 'Deep clean of the cat room', type: 'cleaning', date: '2026-12-15', start: '09:30', end: '11:30', capacity: 2, assigned: [], catIds: [] },
  { id: 's4', title: 'Evening feeding and medication round', type: 'evening', date: '2026-12-15', start: '17:00', end: '19:00', capacity: 2, assigned: [], requires: 'medication', catIds: ['c2', 'c4'] },
  { id: 's5', title: 'Morning feeding and cleaning', type: 'morning', date: '2026-12-16', start: '07:00', end: '10:00', capacity: 2, assigned: [], catIds: ['c1', 'c3'] },
  {
    id: 's6', title: 'Vet trip by car', type: 'vet', date: '2026-12-16', start: '10:30', end: '13:00', capacity: 1, assigned: [], requires: 'driver', catIds: ['c2'],
    vet: { catName: 'Pätkä', carrier: 'Large blue carrier (no. 2), in the hallway cupboard', ...CLINIC, appointment: '11:15', extra: 'Bring the vaccination card from the office.' },
  },
  { id: 's7', title: 'Morning feeding and cleaning', type: 'morning', date: '2026-12-17', start: '07:00', end: '10:00', capacity: 2, assigned: ['v6', 'v7'], catIds: ['c1', 'c3'] },
  { id: 's8', title: 'Evening feeding', type: 'evening', date: '2026-12-17', start: '17:00', end: '19:00', capacity: 2, assigned: ['v8'], catIds: ['c4'] },
  {
    id: 's12', title: 'Vet trip by car', type: 'vet', date: '2026-12-18', start: '09:00', end: '11:30', capacity: 1, assigned: ['v4'], requires: 'driver', catIds: ['c1'],
    vet: { catName: 'Miro', carrier: 'Small grey carrier with a top opening (no. 5)', ...CLINIC, appointment: '09:45', extra: 'Miro bites when picked up: close the carrier door before lifting.' },
  },
  { id: 's9', title: 'Evening feeding and medication round', type: 'evening', date: '2026-12-18', start: '17:00', end: '19:00', capacity: 2, assigned: ['v1'], requires: 'medication', catIds: ['c2', 'c4'] },
  { id: 's10', title: 'Weekend adoption visits', type: 'adoption', date: '2026-12-19', start: '11:00', end: '15:00', capacity: 3, assigned: ['v6'], catIds: ['c1', 'c3'] },
  { id: 's11', title: 'Morning feeding and cleaning', type: 'morning', date: '2026-12-20', start: '07:00', end: '10:00', capacity: 2, assigned: [], catIds: ['c1', 'c3', 'c4'] },
];
