import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ChevronRightIcon, CheckmarkCircle02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformDisplay } from '@/components/ui/PlatformDisplay';
import type { PitchRecord } from '@/lib/types';

/* ─── Avatar helpers ─────────────────────────────────── */

const AVATAR_COLORS = [
  'bg-orange-100 text-orange-600',
  'bg-blue-100 text-blue-600',
  'bg-purple-100 text-purple-600',
  'bg-emerald-100 text-emerald-600',
  'bg-rose-100 text-rose-600',
  'bg-teal-100 text-teal-700',
  'bg-amber-100 text-amber-700',
  'bg-indigo-100 text-indigo-600',
];

function avatarColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function initials(name: string) {
  const p = name.trim().split(/\s+/);
  return p.length >= 2 ? (p[0][0] + p[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
}

/* ─── Component ─────────────────────────────────────── */

export function TodayFollowUps({ pitches }: { pitches: PitchRecord[] }) {
  return (
    <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#F2F2F0]">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-[#0A0A0A]">Today&apos;s Follow-ups</h2>
          {pitches.length > 0 && (
            <span className="bg-amber-50 text-amber-600 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {pitches.length}
            </span>
          )}
        </div>
        <Link href="/follow-ups" className="text-xs text-gray-400 hover:text-[#0A0A0A] font-medium flex items-center gap-0.5 transition-colors">
          View all <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.8} />
        </Link>
      </div>

      {/* Empty state */}
      {pitches.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 px-6 text-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={22} className="text-green-500" strokeWidth={1.6} />
            </div>
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-100 border-2 border-white" />
          </div>
          <div className="space-y-1.5">
            <p className="text-[13px] font-semibold text-[#0A0A0A]">All clear for today</p>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[200px]">
              No follow-ups due right now. Keep your outreach moving by adding a new pitch.
            </p>
          </div>
          <Link
            href="/tracker/new"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-500 border border-[#E8E8E8] rounded-lg px-3 py-1.5 hover:bg-gray-50 hover:text-[#0A0A0A] hover:border-gray-300 transition-colors"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={11} strokeWidth={2.2} />
            Add a pitch
          </Link>
        </div>
      ) : (
        /* Table */
        <div className="overflow-x-auto">
          {/* Column headers — desktop */}
          <div className="hidden sm:grid grid-cols-[1.4fr_0.8fr_0.9fr_1fr_1.2fr_28px] gap-3 px-5 py-2.5 border-b border-[#F8F8F6]">
            {['Company','Contact','Platform','Status','Next Action',''].map(h => (
              <span key={h} className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{h}</span>
            ))}
          </div>

          <div className="divide-y divide-[#F8F8F6]">
            {pitches.map(pitch => (
              <Link
                key={pitch.id}
                href={`/tracker/${pitch.id}/edit`}
                className="group flex sm:grid sm:grid-cols-[1.4fr_0.8fr_0.9fr_1fr_1.2fr_28px] gap-3 items-center px-5 py-3.5 hover:bg-[#FAFAF8] transition-colors"
              >
                {/* Company */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${avatarColor(pitch.companyName)}`}>
                    {initials(pitch.companyName)}
                  </div>
                  <span className="text-sm font-semibold text-[#0A0A0A] truncate">{pitch.companyName}</span>
                </div>

                {/* Contact */}
                <span className="hidden sm:block text-xs text-gray-500 truncate">
                  {pitch.contactPerson || <span className="text-gray-200">—</span>}
                </span>

                {/* Platform */}
                <div className="hidden sm:block">
                  {pitch.platform
                    ? <PlatformDisplay platform={pitch.platform} />
                    : <span className="text-gray-200 text-xs">—</span>
                  }
                </div>

                {/* Status */}
                <div className="hidden sm:block">
                  <StatusBadge status={pitch.status} />
                </div>

                {/* Next Action */}
                <span className="hidden sm:block text-xs text-gray-500 truncate">
                  {pitch.nextAction || <span className="text-gray-200">—</span>}
                </span>

                {/* Chevron */}
                <HugeiconsIcon icon={ChevronRightIcon} size={14} className="text-gray-200 group-hover:text-gray-400 transition-colors shrink-0" strokeWidth={1.8} />

                {/* Mobile: status badge */}
                <div className="sm:hidden ml-auto">
                  <StatusBadge status={pitch.status} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
