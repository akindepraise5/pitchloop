import type { Platform, PitchType, Status } from './types';

export const TERMINAL_STATUSES: Status[] = ['Won', 'Lost', 'Ghosted'];

export const STATUS_COLORS: Record<Status, string> = {
  'To pitch':          'bg-gray-100 text-gray-600',
  'Pitched':           'bg-blue-50 text-blue-600',
  'Follow-up needed':  'bg-orange-50 text-orange-600',
  'Replied':           'bg-violet-50 text-violet-600',
  'Interested':        'bg-indigo-50 text-indigo-600',
  'Call booked':       'bg-green-50 text-green-700',
  'Won':               'bg-emerald-50 text-emerald-700',
  'Lost':              'bg-red-50 text-red-500',
  'Ghosted':           'bg-gray-100 text-gray-500',
};

export const STATUS_DOT_COLORS: Record<Status, string> = {
  'To pitch':          'bg-gray-400',
  'Pitched':           'bg-blue-500',
  'Follow-up needed':  'bg-orange-500',
  'Replied':           'bg-teal-500',
  'Interested':        'bg-purple-500',
  'Call booked':       'bg-violet-500',
  'Won':               'bg-green-500',
  'Lost':              'bg-red-500',
  'Ghosted':           'bg-zinc-400',
};

export const PLATFORM_OPTIONS: Platform[] = [
  'Email',
  'LinkedIn',
  'X/Twitter',
  'WhatsApp',
  'Referral',
  'Other',
];

export const PITCH_TYPE_OPTIONS: PitchType[] = [
  'Cold email',
  'LinkedIn DM',
  'X DM',
  'WhatsApp message',
  'Referral',
  'Redesign pitch',
  'Proposal',
  'Other',
];

export const STATUS_OPTIONS: Status[] = [
  'To pitch',
  'Pitched',
  'Follow-up needed',
  'Replied',
  'Interested',
  'Call booked',
  'Won',
  'Lost',
  'Ghosted',
];
