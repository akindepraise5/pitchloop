'use client';

import { Fragment, useState } from 'react';
import { parseISO, format } from 'date-fns';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Tick02Icon,
  FloppyDiskIcon,
  Building02Icon,
  UserCircleIcon,
  Calendar03Icon,
  Globe02Icon,
  Target02Icon,
  SentIcon,
} from '@hugeicons/core-free-icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PLATFORM_OPTIONS, PITCH_TYPE_OPTIONS, STATUS_OPTIONS } from '@/lib/constants';
import type { PitchRecord, Platform, PitchType, Status } from '@/lib/types';

interface PitchFormProps {
  initialData?: PitchRecord;
  onSubmit: (data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onExit: () => void;
}

const STEPS = ['Lead Info', 'Pitch Details', 'Follow-up Plan'] as const;

const SUBTITLES = [
  'Start with the basics. You can complete the rest later.',
  'Add more details about your pitch. All fields are optional.',
  'Plan your next steps so this opportunity doesn’t go cold.',
];

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E5] rounded-xl text-[#0A0A0A] placeholder:text-gray-400 outline-none hover:border-gray-300 focus:border-gray-400 focus:ring-4 focus:ring-black/[0.03] transition-all';

const triggerClass = 'bg-white border-[#E5E5E5] rounded-xl text-sm h-[42px]';

/* ─── Field label wrapper ───────────────────────────── */

function Field({
  label,
  required,
  optional,
  helper,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-[#0A0A0A]">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
        {optional && <span className="ml-1 font-normal text-gray-400">(optional)</span>}
      </label>
      {children}
      {helper && <p className="text-xs text-gray-400">{helper}</p>}
    </div>
  );
}

/* ─── Progress stepper ──────────────────────────────── */

function Stepper({
  step,
  maxStep,
  done,
  onStepClick,
}: {
  step: number;
  maxStep: number;
  done: boolean;
  onStepClick: (n: number) => void;
}) {
  return (
    <div className="flex items-start">
      {STEPS.map((label, i) => {
        const isDone = done || i < step;
        const isActive = !done && i === step;
        const clickable = !done && i <= maxStep;

        const circle = done
          ? 'bg-white border-2 border-green-500 text-green-500'
          : isDone
          ? 'bg-white border-2 border-orange-400 text-orange-500'
          : isActive
          ? 'bg-[#0A0A0A] border-2 border-[#0A0A0A] text-white'
          : 'bg-white border-2 border-gray-200 text-gray-400';

        const connector = done || i < step
          ? done
            ? 'bg-green-400'
            : 'bg-orange-400'
          : 'bg-gray-200';

        const labelCls = isActive
          ? 'text-[#0A0A0A] font-semibold'
          : isDone
          ? 'text-gray-600'
          : 'text-gray-400';

        return (
          <Fragment key={label}>
            <div className="flex shrink-0 flex-col items-center gap-1.5">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onStepClick(i)}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold transition-all ${circle} ${
                  clickable ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
                }`}
                aria-label={label}
              >
                {isDone ? (
                  <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} />
                ) : (
                  i + 1
                )}
              </button>
              <span className={`whitespace-nowrap text-[11px] font-medium transition-colors sm:text-xs ${labelCls}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`mt-4 h-0.5 flex-1 rounded-full transition-colors mx-2 sm:mx-3 ${connector}`} />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/* ─── Section card header ───────────────────────────── */

function SectionHead({
  icon,
  title,
  helper,
}: {
  icon: typeof SentIcon;
  title: string;
  helper: string;
}) {
  return (
    <div className="flex items-center gap-3.5 border-b border-[#F0F0F0] px-5 py-4 md:px-6 md:py-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
        <HugeiconsIcon icon={icon} size={20} className="text-blue-500" strokeWidth={1.8} />
      </div>
      <div>
        <h2 className="text-base font-bold text-[#0A0A0A] tracking-tight">{title}</h2>
        <p className="text-[13px] text-gray-400 mt-0.5 leading-snug">{helper}</p>
      </div>
    </div>
  );
}

/* ─── Buttons ───────────────────────────────────────── */

const btnPrimary =
  'inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] rounded-xl shadow-sm hover:bg-[#1A1A1A] active:scale-[0.98] transition-all';
const btnGhost =
  'inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-white border border-[#E5E5E5] rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all';
const btnMuted =
  'inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 hover:text-gray-700 transition-colors';

/* ─── Success summary card ──────────────────────────── */

function SummaryItem({
  icon,
  iconBg,
  iconColor,
  label,
  children,
}: {
  icon: typeof SentIcon;
  iconBg: string;
  iconColor: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#ECECEC] bg-white p-3">
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconBg}`}>
        <HugeiconsIcon icon={icon} size={17} className={iconColor} strokeWidth={1.8} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-gray-400">{label}</p>
        <div className="mt-0.5 text-sm font-semibold text-[#0A0A0A] truncate">{children}</div>
      </div>
    </div>
  );
}

/* ─── Main component ────────────────────────────────── */

export function PitchForm({ initialData, onSubmit, onExit }: PitchFormProps) {
  const isEdit = Boolean(initialData);

  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(isEdit ? 2 : 0);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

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

  function buildData(): Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'> {
    return {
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
    };
  }

  function requireCompany(): boolean {
    if (!companyName.trim()) {
      setError('Company name is required.');
      setStep(0);
      return false;
    }
    setError('');
    return true;
  }

  function goToStep(n: number) {
    setError('');
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
  }

  function handleContinue() {
    if (step === 0 && !requireCompany()) return;
    goToStep(Math.min(STEPS.length - 1, step + 1));
  }

  function handleSave() {
    if (!requireCompany()) return;
    onSubmit(buildData());
    if (isEdit) {
      onExit();
    } else {
      setSaved(true);
    }
  }

  function handleAddAnother() {
    setCompanyName('');
    setContactPerson('');
    setPlatform('');
    setContactInfo('');
    setPitchType('');
    setStatus('To pitch');
    setDatePitched('');
    setNextFollowUpDate('');
    setNextAction('');
    setNotes('');
    setStep(0);
    setMaxStep(0);
    setError('');
    setSaved(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const followUpLabel = nextFollowUpDate
    ? format(parseISO(nextFollowUpDate), 'MMM dd, yyyy')
    : null;

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-6 xl:p-8">
      {/* ── Back link ── */}
      <button
        type="button"
        onClick={onExit}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-[#0A0A0A]"
      >
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
        Back to Tracker
      </button>

      {/* ── Header + stepper ── */}
      <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#0A0A0A] leading-tight">
            {isEdit ? 'Edit Pitch' : 'Add Pitch'}
          </h1>
          {!saved && (
            <p className="mt-1 text-sm text-gray-400">{SUBTITLES[step]}</p>
          )}
        </div>
        <div className="w-full max-w-md lg:w-auto lg:min-w-[340px]">
          <Stepper step={step} maxStep={maxStep} done={saved} onStepClick={goToStep} />
        </div>
      </div>

      {/* ── Success screen ── */}
      {saved ? (
        <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white shadow-card">
          <div className="px-6 pt-10 pb-8 text-center">
            {/* illustration */}
            <div className="relative mx-auto flex h-28 w-full max-w-[300px] items-center justify-center">
              <div className="absolute h-28 w-28 rounded-full bg-green-100/60 blur-md" />
              <HugeiconsIcon
                icon={SentIcon}
                size={42}
                className="absolute right-12 top-1 -rotate-12 text-gray-300"
                strokeWidth={1.4}
              />
              <span className="absolute left-14 top-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span className="absolute right-20 bottom-3 h-2 w-2 rounded-full bg-orange-400" />
              <span className="absolute left-24 bottom-6 h-1.5 w-1.5 rounded-full bg-blue-400" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg shadow-green-500/25">
                <HugeiconsIcon icon={Tick02Icon} size={38} className="text-white" strokeWidth={2.6} />
              </div>
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#0A0A0A]">
              Pitch saved successfully!
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your pitch for <span className="font-semibold text-[#0A0A0A]">{companyName || 'this lead'}</span>{' '}
              has been added to your tracker.
            </p>
          </div>

          {/* summary */}
          <div className="border-t border-[#F0F0F0] px-5 py-5 md:px-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SummaryItem icon={Building02Icon} iconBg="bg-gray-100" iconColor="text-gray-500" label="Company">
                {companyName || '—'}
              </SummaryItem>
              <SummaryItem icon={Target02Icon} iconBg="bg-orange-50" iconColor="text-orange-500" label="Status">
                <StatusBadge status={status} />
              </SummaryItem>
              <SummaryItem icon={Globe02Icon} iconBg="bg-blue-50" iconColor="text-blue-500" label="Platform">
                {platform || <span className="font-normal text-gray-400">Not set</span>}
              </SummaryItem>
              <SummaryItem icon={Calendar03Icon} iconBg="bg-violet-50" iconColor="text-violet-500" label="Next Follow-up">
                {followUpLabel || <span className="font-normal text-gray-400">Not set</span>}
              </SummaryItem>
            </div>
          </div>

          {/* footer */}
          <div className="flex flex-col-reverse gap-2.5 border-t border-[#F0F0F0] px-5 py-4 sm:flex-row sm:justify-end md:px-6">
            <button type="button" onClick={handleAddAnother} className={`${btnGhost} w-full sm:w-auto`}>
              Add Another Pitch
            </button>
            <button type="button" onClick={onExit} className={`${btnPrimary} w-full sm:w-auto`}>
              Go to Pitch Tracker
              <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      ) : (
        /* ── Form card ── */
        <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white shadow-card">
          {error && (
            <div className="mx-5 mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 md:mx-6">
              {error}
            </div>
          )}

          {/* STEP 1 — Lead Info */}
          {step === 0 && (
            <>
              <SectionHead
                icon={Building02Icon}
                title="Lead Info"
                helper="Save a potential client now. Add pitch details later."
              />
              <div className="space-y-5 p-5 md:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Company Name" required>
                    <input
                      type="text"
                      placeholder="e.g. Acme Inc."
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputClass}
                      autoFocus
                    />
                  </Field>
                  <Field label="Status" required>
                    <Select value={status} onValueChange={(v) => setStatus(v as Status)}>
                      <SelectTrigger className={triggerClass}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_OPTIONS.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field label="Platform" optional>
                  <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
                    <SelectTrigger className={triggerClass}>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      {PLATFORM_OPTIONS.map((p) => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Notes" optional helper="Any context, background, or details about this lead">
                  <textarea
                    placeholder="Add any context, background, or notes about this lead..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-[#F0F0F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
                <button type="button" onClick={onExit} className={`${btnMuted} w-full sm:w-auto`}>
                  Cancel
                </button>
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
                  <button type="button" onClick={handleSave} className={`${btnGhost} w-full sm:w-auto`}>
                    <HugeiconsIcon icon={FloppyDiskIcon} size={16} strokeWidth={1.8} />
                    Save Lead
                  </button>
                  <button type="button" onClick={handleContinue} className={`${btnPrimary} w-full sm:w-auto`}>
                    Continue
                    <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* STEP 2 — Pitch Details */}
          {step === 1 && (
            <>
              <SectionHead
                icon={UserCircleIcon}
                title="Pitch Details"
                helper="Add contact and pitch information when you’re ready."
              />
              <div className="space-y-5 p-5 md:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Contact Person" optional>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Contact Info" optional helper="Email, phone number, or any contact detail">
                    <input
                      type="text"
                      placeholder="e.g. john@company.com or +63 912 345 6789"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Pitch Type" optional helper="e.g. Cold pitch, Referral, Follow-up">
                    <Select value={pitchType} onValueChange={(v) => setPitchType(v as PitchType)}>
                      <SelectTrigger className={triggerClass}>
                        <SelectValue placeholder="Select pitch type" />
                      </SelectTrigger>
                      <SelectContent>
                        {PITCH_TYPE_OPTIONS.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Date Pitched" optional helper="When you sent the pitch or had the conversation">
                    <input
                      type="date"
                      value={datePitched}
                      onChange={(e) => setDatePitched(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-[#F0F0F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
                <button type="button" onClick={() => goToStep(0)} className={`${btnGhost} w-full sm:w-auto`}>
                  <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2.2} />
                  Back
                </button>
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
                  <button type="button" onClick={handleSave} className={`${btnGhost} w-full sm:w-auto`}>
                    <HugeiconsIcon icon={FloppyDiskIcon} size={16} strokeWidth={1.8} />
                    Save &amp; Exit
                  </button>
                  <button type="button" onClick={handleContinue} className={`${btnPrimary} w-full sm:w-auto`}>
                    Continue
                    <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* STEP 3 — Follow-up Plan */}
          {step === 2 && (
            <>
              <SectionHead
                icon={Calendar03Icon}
                title="Follow-up Plan"
                helper="Set the next step so this opportunity doesn’t slip through."
              />
              <div className="space-y-5 p-5 md:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Next Follow-up Date" optional helper="When do you plan to follow up next?">
                    <input
                      type="date"
                      value={nextFollowUpDate}
                      onChange={(e) => setNextFollowUpDate(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Next Action" optional helper="What’s the next step you’ll take?">
                    <input
                      type="text"
                      placeholder="e.g. Send tailored proposal and pricing"
                      value={nextAction}
                      onChange={(e) => setNextAction(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Notes" optional helper="Extra context, reminders, or important details">
                  <textarea
                    placeholder="Add any additional notes or context..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-[#F0F0F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
                <button type="button" onClick={() => goToStep(1)} className={`${btnGhost} w-full sm:w-auto`}>
                  <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2.2} />
                  Back
                </button>
                <button type="button" onClick={handleSave} className={`${btnPrimary} w-full sm:w-auto`}>
                  {isEdit ? 'Save Changes' : 'Save Pitch'}
                  <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
