export type Qualification = 'medication' | 'driver';
export type ShiftType = 'morning' | 'evening' | 'adoption' | 'vet' | 'cleaning';

export interface Volunteer {
  id: string;
  name: string;
  role: string; // persona role label, e.g. "Retired volunteer"
  personaId?: string; // P1..P5 (demo users only)
  qualifications: Qualification[];
}

export interface Cat {
  id: string;
  name: string;
  note: string; // cat-specific note (fictional sample data)
}

export interface VetTrip {
  catName: string;
  carrier: string;
  clinic: string;
  address: string;
  appointment: string; // "HH:MM"
  extra?: string;
}

export interface Shift {
  id: string;
  title: string;
  type: ShiftType;
  date: string; // YYYY-MM-DD
  start: string; // HH:MM, 24-hour
  end: string; // HH:MM, 24-hour
  capacity: number;
  assigned: string[]; // volunteer ids
  requires?: Qualification;
  catIds: string[];
  vet?: VetTrip;
}

export type StatusKind = 'empty' | 'open' | 'full';
export interface Status {
  kind: StatusKind;
  label: string; // text label, never colour alone
  filled: number;
  capacity: number;
}

export type Block =
  | { ok: true }
  | { ok: false; reason: 'full' | 'already' | 'training' | 'conflict'; message: string };
