import type { PitchRecord, Status } from './types';
import { TERMINAL_STATUSES } from './constants';
import { format, parseISO } from 'date-fns';

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatDisplayDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy');
  } catch {
    return dateStr;
  }
}

export function getFollowUpGroups(pitches: PitchRecord[]) {
  const today = getTodayISO();
  const active = pitches.filter(
    (p) => !TERMINAL_STATUSES.includes(p.status) && p.nextFollowUpDate
  );
  return {
    today: active.filter((p) => p.nextFollowUpDate === today),
    overdue: active.filter((p) => p.nextFollowUpDate! < today),
    upcoming: active.filter((p) => p.nextFollowUpDate! > today),
  };
}

export function getDashboardStats(pitches: PitchRecord[]) {
  const today = getTodayISO();
  const active = pitches.filter((p) => !TERMINAL_STATUSES.includes(p.status));
  const followUpsToday = active.filter((p) => p.nextFollowUpDate === today);
  const overdue = active.filter(
    (p) => p.nextFollowUpDate && p.nextFollowUpDate < today
  );

  return {
    total: pitches.length,
    active: active.length,
    won: pitches.filter((p) => p.status === 'Won').length,
    pitched: pitches.filter((p) => p.status === 'Pitched').length,
    replied: pitches.filter((p) => p.status === 'Replied').length,
    interested: pitches.filter((p) => p.status === 'Interested').length,
    callBooked: pitches.filter((p) => p.status === 'Call booked').length,
    followUpsToday: followUpsToday.length,
    overdue: overdue.length,
  };
}

/* Monthly outreach time-series for the dashboard chart (last N months). */
export function getMonthlyOutreach(pitches: PitchRecord[], months = 6) {
  const now = new Date();
  const buckets: { key: string; month: string; pitches: number; replies: number }[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      month: d.toLocaleString('en-US', { month: 'short' }),
      pitches: 0,
      replies: 0,
    });
  }
  const index = new Map(buckets.map((b, i) => [b.key, i]));
  const repliedSet: Status[] = ['Replied', 'Interested', 'Call booked', 'Won'];
  for (const p of pitches) {
    const raw = p.datePitched || p.createdAt;
    const i = index.get(raw.slice(0, 7));
    if (i === undefined) continue;
    buckets[i].pitches += 1;
    if (repliedSet.includes(p.status)) buckets[i].replies += 1;
  }
  return buckets.map(({ month, pitches, replies }) => ({ month, pitches, replies }));
}

/* Pitches created or sent in the current calendar month. */
export function getPitchesThisMonth(pitches: PitchRecord[]): number {
  const prefix = getTodayISO().slice(0, 7);
  return pitches.filter((p) => (p.datePitched || p.createdAt).slice(0, 7) === prefix).length;
}
