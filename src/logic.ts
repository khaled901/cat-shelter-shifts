// Pure business logic (no React). Tested in tests/logic.test.ts.
import type { Block, Shift, Status, Volunteer } from './types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-15" -> "Tue 15 Dec" (F1, R1) */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return `${DAYS[dow]} ${d} ${MONTHS[m - 1]}`;
}

/** 24-hour time range, e.g. "07:00–10:00" (R2) */
export function formatTimeRange(s: Shift): string {
  return `${s.start}–${s.end}`;
}

export function sortShifts(shifts: Shift[]): Shift[] {
  return [...shifts].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

/** Text status of a shift (F1, R3). Never colour only. */
export function shiftStatus(s: Shift): Status {
  const filled = s.assigned.length;
  const capacity = s.capacity;
  if (filled === 0) return { kind: 'empty', label: 'EMPTY', filled, capacity };
  if (filled < capacity) return { kind: 'open', label: `NEEDS ${capacity - filled} MORE`, filled, capacity };
  return { kind: 'full', label: 'FULL', filled, capacity };
}

export function isSignedUp(s: Shift, userId: string): boolean {
  return s.assigned.includes(userId);
}

export function needsPeople(s: Shift): boolean {
  return s.assigned.length < s.capacity;
}

export function coverageSummary(shifts: Shift[]) {
  const empty = shifts.filter((s) => shiftStatus(s).kind === 'empty').length;
  const open = shifts.filter((s) => shiftStatus(s).kind === 'open').length;
  return { total: shifts.length, empty, open, full: shifts.length - empty - open };
}

export type Filter = 'all' | 'needs';
export function filterShifts(shifts: Shift[], filter: Filter): Shift[] {
  return filter === 'needs' ? shifts.filter(needsPeople) : shifts;
}

/** Two shifts overlap if same date and the time ranges intersect (F4, R9). */
export function overlaps(a: Shift, b: Shift): boolean {
  return a.date === b.date && a.start < b.end && b.start < a.end;
}

export function qualificationLabel(q: 'medication' | 'driver'): string {
  return q === 'medication' ? 'medication training' : 'driver approval';
}

/** True if the shift needs a qualification the user does not have (F3, R8). */
export function lacksQualification(shift: Shift, user: Volunteer): boolean {
  return !!shift.requires && !user.qualifications.includes(shift.requires);
}

/** Eligibility and conflict check before sign-up (F3, F4: R6, R7, R9, R10). */
export function canSignUp(shift: Shift, user: Volunteer, shifts: Shift[]): Block {
  if (isSignedUp(shift, user.id)) {
    return { ok: false, reason: 'already', message: 'You are already signed up for this shift.' };
  }
  if (!needsPeople(shift)) {
    return { ok: false, reason: 'full', message: 'This shift is full.' };
  }
  if (shift.requires && !user.qualifications.includes(shift.requires)) {
    return {
      ok: false,
      reason: 'training',
      message: `Requires ${qualificationLabel(shift.requires)}. You do not have it yet. Ask the coordinator.`,
    };
  }
  const clash = shifts.find((o) => o.id !== shift.id && isSignedUp(o, user.id) && overlaps(o, shift));
  if (clash) {
    return {
      ok: false,
      reason: 'conflict',
      message: `Overlaps with your shift "${clash.title}" on ${formatDate(clash.date)} ${formatTimeRange(clash)}.`,
    };
  }
  return { ok: true };
}

/** Returns a new shifts array; unchanged if sign-up is not allowed (F2, R5). */
export function signUp(shifts: Shift[], shiftId: string, user: Volunteer): Shift[] {
  const shift = shifts.find((s) => s.id === shiftId);
  if (!shift || !canSignUp(shift, user, shifts).ok) return shifts;
  return shifts.map((s) => (s.id === shiftId ? { ...s, assigned: [...s.assigned, user.id] } : s));
}

/** Returns a new shifts array without the user on that shift (F5, R11). */
export function release(shifts: Shift[], shiftId: string, userId: string): Shift[] {
  return shifts.map((s) => (s.id === shiftId ? { ...s, assigned: s.assigned.filter((id) => id !== userId) } : s));
}

export function myShifts(shifts: Shift[], userId: string): Shift[] {
  return sortShifts(shifts.filter((s) => isSignedUp(s, userId)));
}

/** Earliest shift of the user that starts after `now` ("YYYY-MM-DDTHH:MM") (F9, R17). */
export function nextShift(shifts: Shift[], userId: string, now: string): Shift | undefined {
  return myShifts(shifts, userId).find((s) => `${s.date}T${s.start}` > now);
}
