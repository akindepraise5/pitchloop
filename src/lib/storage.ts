import type { PitchRecord } from './types';

const KEY = 'pitchloop_pitches';

export function loadPitches(): PitchRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as PitchRecord[]) : [];
  } catch {
    return [];
  }
}

export function savePitches(pitches: PitchRecord[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(pitches));
}
