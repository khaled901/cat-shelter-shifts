// Logic tests (automated). Test names carry the requirement IDs they verify.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_USERS, INITIAL_SHIFTS, PROTOTYPE_NOW } from '../src/data.ts';
import {
  canSignUp, coverageSummary, filterShifts, formatDate, formatTimeRange, isSignedUp, myShifts,
  lacksQualification, nextShift, release, shiftStatus, signUp, sortShifts,
} from '../src/logic.ts';

const [maria, eetu, raili, timo, nina] = DEMO_USERS;
const byId = (id: string) => INITIAL_SHIFTS.find((s) => s.id === id)!;

test('R1 shifts are sorted by date and start time', () => {
  const sorted = sortShifts(INITIAL_SHIFTS);
  assert.equal(sorted.length, 13);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1].date + sorted[i - 1].start <= sorted[i].date + sorted[i].start);
  }
});

test('R2 dates and 24-hour times are formatted; status is text', () => {
  assert.equal(formatDate('2026-12-15'), 'Tue 15 Dec');
  assert.equal(formatTimeRange(byId('s3')), '07:00–10:00');
  assert.equal(shiftStatus(byId('s5')).label, 'EMPTY');
  assert.equal(shiftStatus(byId('s1')).label, 'NEEDS 1 MORE');
  assert.equal(shiftStatus(byId('s2')).label, 'FULL');
  assert.deepEqual([shiftStatus(byId('s1')).filled, shiftStatus(byId('s1')).capacity], [1, 2]);
});

test('R3 coverage summary counts empty / open / full shifts', () => {
  const c = coverageSummary(INITIAL_SHIFTS);
  assert.equal(c.total, 13);
  assert.equal(c.empty, 5); // s13, s4, s5, s6, s11
  assert.equal(c.open + c.empty + c.full, 13);
});

test('R4 "needs people" filter lists only shifts that are not full', () => {
  const list = filterShifts(INITIAL_SHIFTS, 'needs');
  assert.ok(list.length > 0 && list.every((s) => s.assigned.length < s.capacity));
  assert.ok(!list.some((s) => s.id === 's2'));
  assert.equal(filterShifts(INITIAL_SHIFTS, 'all').length, 13);
});

test('R5 eligible user can sign up, and the shift gets the user', () => {
  const next = signUp(INITIAL_SHIFTS, 's5', eetu);
  assert.ok(isSignedUp(next.find((s) => s.id === 's5')!, eetu.id));
  assert.equal(shiftStatus(next.find((s) => s.id === 's5')!).label, 'NEEDS 1 MORE');
  assert.ok(!isSignedUp(byId('s5'), eetu.id), 'original data is not mutated');
});

test('R6 full shift cannot be taken', () => {
  const r = canSignUp(byId('s2'), eetu, INITIAL_SHIFTS);
  assert.equal(r.ok, false);
  assert.equal(r.ok === false && r.reason, 'full');
  assert.equal(signUp(INITIAL_SHIFTS, 's2', eetu), INITIAL_SHIFTS);
});

test('R7 untrained user cannot take a medication shift; trained user can', () => {
  const r = canSignUp(byId('s4'), nina, INITIAL_SHIFTS);
  assert.equal(r.ok === false && r.reason, 'training');
  assert.match(r.ok === false ? r.message : '', /medication training/);
  assert.equal(canSignUp(byId('s4'), eetu, INITIAL_SHIFTS).ok, true);
  // driver approval is needed for vet trips
  assert.equal(canSignUp(byId('s6'), eetu, INITIAL_SHIFTS).ok, false);
  assert.equal(canSignUp(byId('s6'), timo, INITIAL_SHIFTS).ok, true);
  assert.equal(signUp(INITIAL_SHIFTS, 's4', nina), INITIAL_SHIFTS);
});

test('R9 overlapping shift is blocked and the clashing shift is named', () => {
  // Raili has s3 (Tue 07:00-10:00); s13 is Tue 09:30-11:30
  const r = canSignUp(byId('s13'), raili, INITIAL_SHIFTS);
  assert.equal(r.ok === false && r.reason, 'conflict');
  assert.match(r.ok === false ? r.message : '', /Morning feeding and cleaning/);
  // back-to-back shifts do not overlap
  assert.equal(canSignUp(byId('s4'), raili, INITIAL_SHIFTS).ok, true);
});

test('R10 a user who is already signed up cannot sign up twice', () => {
  const r = canSignUp(byId('s3'), raili, INITIAL_SHIFTS);
  assert.equal(r.ok === false && r.reason, 'already');
  assert.equal(signUp(INITIAL_SHIFTS, 's3', raili), INITIAL_SHIFTS);
});

test('R11 release removes the user and the shift becomes open again', () => {
  const next = release(INITIAL_SHIFTS, 's3', raili.id);
  assert.equal(shiftStatus(next.find((s) => s.id === 's3')!).kind, 'empty');
  assert.equal(myShifts(next, raili.id).length, 0);
});

test('R12/R13 data: cat notes and vet trip fields exist', () => {
  const vet = byId('s6').vet!;
  for (const k of ['catName', 'carrier', 'clinic', 'address', 'appointment'] as const) assert.ok(vet[k]);
  assert.ok(byId('s4').catIds.length > 0);
});

test('R17 my shifts lists only own shifts in date order', () => {
  const mine = myShifts(INITIAL_SHIFTS, maria.id);
  assert.deepEqual(mine.map((s) => s.id), ['s9']);
  assert.equal(myShifts(INITIAL_SHIFTS, nina.id).length, 0);
});

test('R18 next shift is the earliest one after the prototype time', () => {
  assert.equal(nextShift(INITIAL_SHIFTS, raili.id, PROTOTYPE_NOW)?.id, 's3');
  assert.equal(nextShift(INITIAL_SHIFTS, nina.id, PROTOTYPE_NOW), undefined);
  assert.equal(nextShift(INITIAL_SHIFTS, raili.id, '2026-12-16T00:00'), undefined);
});

test('R8 qualification label is needed exactly when the user lacks the required qualification', () => {
  assert.equal(lacksQualification(byId('s4'), nina), true);
  assert.equal(lacksQualification(byId('s4'), eetu), false);
  assert.equal(lacksQualification(byId('s6'), eetu), true);
  assert.equal(lacksQualification(byId('s6'), timo), false);
  assert.equal(lacksQualification(byId('s5'), nina), false);
});
