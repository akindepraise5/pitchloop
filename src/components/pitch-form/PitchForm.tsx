'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PLATFORM_OPTIONS, PITCH_TYPE_OPTIONS, STATUS_OPTIONS } from '@/lib/constants';
import type { PitchRecord, Platform, PitchType, Status } from '@/lib/types';

interface PitchFormProps {
  initialData?: PitchRecord;
  onSubmit: (data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}{required && <span className="text-orange-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass = "w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E5] rounded-xl text-[#0A0A0A] placeholder:text-gray-400 outline-none hover:border-gray-300 focus:border-gray-400 focus:ring-4 focus:ring-black/[0.03] transition-all";

export function PitchForm({ initialData, onSubmit }: PitchFormProps) {
  const router = useRouter();

  const [companyName, setCompanyName] = useState(initialData?.companyName ?? '');
  const [contactPerson, setContactPerson] = useState(initialData?.contactPerson ?? '');
  const [platform, setPlatform] = useState<Platform | ''>(initialData?.platform ?? '');
  const [contactInfo, setContactInfo] = useState(initialData?.contactInfo ?? '');
  const [pitchType, setPitchType] = useState<PitchType | ''>(initialData?.pitchType ?? '');
  const [status, setStatus] = useState<Status>(initialData?.status ?? 'To pitch');
  const [datePitched, setDatePitched] = useState(initialData?.datePitched ?? '');
  const [nextFollowUpDate, setNextFollowUpDate] = useState(initialData?.nextFollowUpDate ?? '');
  const [nextAction, setNextAction] = useState(initialData?.nextAction ?? '');
  const [notes, setNotes] = useState(initialData?.notes ?? '');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!companyName.trim()) {
      setError('Company name is required.');
      return;
    }
    setError('');
    onSubmit({
      companyName: companyName.trim(),
      contactPerson: contactPerson.trim() || undefined,
      platform: platform || undefined,
      contactInfo: contactInfo.trim() || undefined,
      pitchType: pitchType || undefined,
      status,
      datePitched: datePitched || undefined,
      nextFollowUpDate: nextFollowUpDate || undefined,
      nextAction: nextAction.trim() || undefined,
      notes: notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      <Field label="Company Name" required>
        <input
          type="text"
          placeholder="e.g., Stripe, Airbnb, or Acme Corp"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className={inputClass}
          autoFocus
        />
      </Field>

      <Field label="Contact Person">
        <input
          type="text"
          placeholder="e.g., Jane Doe (Head of Design)"
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Platform">
          <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
            <SelectTrigger className="bg-white border-[#EBEBEB] rounded-xl text-sm">
              <SelectValue placeholder="Select platform" />
            </SelectTrigger>
            <SelectContent>
              {PLATFORM_OPTIONS.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Pitch Type">
          <Select value={pitchType} onValueChange={(v) => setPitchType(v as PitchType)}>
            <SelectTrigger className="bg-white border-[#EBEBEB] rounded-xl text-sm">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {PITCH_TYPE_OPTIONS.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Contact Info">
        <input
          type="text"
          placeholder="e.g., jane@stripe.com or linkedin.com/in/janedoe"
          value={contactInfo}
          onChange={(e) => setContactInfo(e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Status" required>
        <Select value={status} onValueChange={(v) => setStatus(v as Status)}>
          <SelectTrigger className="bg-white border-[#EBEBEB] rounded-xl text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Date Pitched">
          <input
            type="date"
            value={datePitched}
            onChange={(e) => setDatePitched(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Next Follow-Up Date">
          <input
            type="date"
            value={nextFollowUpDate}
            onChange={(e) => setNextFollowUpDate(e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Next Action">
        <input
          type="text"
          placeholder="e.g., Send tailored case study and pricing options"
          value={nextAction}
          onChange={(e) => setNextAction(e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Notes">
        <textarea
          placeholder="Add context, mutual connections, or specific pain points discovered..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-gray-500 bg-white border border-[#EBEBEB] rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="w-full sm:flex-1 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] rounded-xl shadow-sm hover:bg-[#1A1A1A] active:scale-[0.98] transition-all"
        >
          {initialData ? 'Save Changes' : 'Add Pitch'}
        </button>
      </div>
    </form>
  );
}
