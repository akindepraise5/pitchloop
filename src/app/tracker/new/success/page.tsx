'use client';

import { Fragment, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { parseISO, format } from 'date-fns';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Tick02Icon,
  Building02Icon,
  Target02Icon,
  Globe02Icon,
  Calendar03Icon,
  SentIcon,
} from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { STATUS_OPTIONS } from '@/lib/constants';
import type { Status } from '@/lib/types';

const STEPS = ['Lead Info', 'Pitch Details', 'Follow-up Plan'] as const;

const btnPrimary =
  'inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] rounded-xl shadow-sm hover:bg-[#1A1A1A] active:scale-[0.98] transition-all';
const btnGhost =
  'inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-white border border-[#E5E5E5] rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all';

/* ─── Completed step indicator ──────────────────────── */

function DoneStepper() {
  return (
    <div className="flex items-start">
      {STEPS.map((label, i) => (
        <Fragment key={label}>
          <div className="flex shrink-0 flex-col items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-green-500 bg-white text-green-500">
              <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} />
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium text-gray-600 sm:text-xs">
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="mx-2 mt-4 h-0.5 flex-1 rounded-full bg-green-400 sm:mx-3" />
          )}
        </Fragment>
      ))}
    </div>
  );
}

/* ─── Summary item ──────────────────────────────────── */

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
        <div className="mt-0.5 truncate text-sm font-semibold text-[#0A0A0A]">{children}</div>
      </div>
    </div>
  );
}

/* ─── Success content ───────────────────────────────── */

function SuccessContent() {
  const params = useSearchParams();

  const company = params.get('company')?.trim() || '';
  const statusParam = params.get('status') ?? '';
  const status = (STATUS_OPTIONS as string[]).includes(statusParam)
    ? (statusParam as Status)
    : null;
  const platform = params.get('platform')?.trim() || '';
  const followUp = params.get('followup')?.trim() || '';

  const followUpLabel = followUp ? format(parseISO(followUp), 'MMM dd, yyyy') : null;
  const notSet = <span className="font-normal text-gray-400">Not set</span>;

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-6 xl:p-8">
      {/* ── Back link ── */}
      <Link
        href="/tracker"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-[#0A0A0A]"
      >
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
        Back to Tracker
      </Link>

      {/* ── Header + completed steps ── */}
      <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-[#0A0A0A]">
          Add Pitch
        </h1>
        <div className="w-full max-w-md lg:w-auto lg:min-w-[340px]">
          <DoneStepper />
        </div>
      </div>

      {/* ── Success card ── */}
      <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white shadow-card">
        <div className="px-6 pt-9 pb-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
            <HugeiconsIcon icon={Tick02Icon} size={28} className="text-green-500" strokeWidth={2.4} />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#0A0A0A]">
            Pitch saved successfully!
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Your pitch for{' '}
            <span className="font-semibold text-[#0A0A0A]">{company || 'this lead'}</span>{' '}
            has been added to your tracker.
          </p>
        </div>

        {/* summary */}
        <div className="border-t border-[#F0F0F0] px-5 py-5 md:px-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <SummaryItem icon={Building02Icon} iconBg="bg-gray-100" iconColor="text-gray-500" label="Company">
              {company || '—'}
            </SummaryItem>
            <SummaryItem icon={Target02Icon} iconBg="bg-orange-50" iconColor="text-orange-500" label="Status">
              {status ? <StatusBadge status={status} /> : notSet}
            </SummaryItem>
            <SummaryItem icon={Globe02Icon} iconBg="bg-blue-50" iconColor="text-blue-500" label="Platform">
              {platform || <span className="font-normal text-gray-400">Not added</span>}
            </SummaryItem>
            <SummaryItem icon={Calendar03Icon} iconBg="bg-violet-50" iconColor="text-violet-500" label="Next Follow-up">
              {followUpLabel || notSet}
            </SummaryItem>
          </div>
        </div>

        {/* footer */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-[#F0F0F0] px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <Link href="/tracker/new" className={`${btnGhost} w-full sm:w-auto`}>
            Add Another Pitch
          </Link>
          <Link href="/tracker" className={`${btnPrimary} w-full sm:w-auto`}>
            Go to Pitch Tracker
            <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PitchSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
