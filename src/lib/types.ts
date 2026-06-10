export type Platform = 'Email' | 'LinkedIn' | 'X/Twitter' | 'WhatsApp' | 'Referral' | 'Other';

export type PitchType =
  | 'Cold email'
  | 'LinkedIn DM'
  | 'X DM'
  | 'WhatsApp message'
  | 'Referral'
  | 'Redesign pitch'
  | 'Proposal'
  | 'Other';

export type Status =
  | 'To pitch'
  | 'Pitched'
  | 'Follow-up needed'
  | 'Replied'
  | 'Interested'
  | 'Call booked'
  | 'Won'
  | 'Lost'
  | 'Ghosted';

export interface PitchRecord {
  id: string;
  companyName: string;
  contactPerson?: string;
  platform?: Platform;
  contactInfo?: string;
  pitchType?: PitchType;
  status: Status;
  datePitched?: string;
  nextFollowUpDate?: string;
  nextAction?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
