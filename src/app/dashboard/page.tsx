'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  LayoutGridIcon, SentIcon, Chat01Icon, Award01Icon,
  CalendarDaysIcon, PlusSignIcon, Upload01Icon,
} from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { usePitches } from '@/hooks/usePitches';
import { TodayFollowUps } from '@/components/dashboard/TodayFollowUps';
import { RecentPitches } from '@/components/dashboard/RecentPitches';
import { OutreachProgress } from '@/components/dashboard/OutreachProgress';
import { getDashboardStats, getFollowUpGroups } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

function exportCSV(pitches: PitchRecord[]) {
  const headers = ['Company', 'Contact', 'Platform', 'Pitch Type', 'Status', 'Date Pitched', 'Next Follow-up', 'Next Action', 'Notes'];
  const rows = pitches.map((p) =>
    [p.companyName, p.contactPerson ?? '', p.platform ?? '', p.pitchType ?? '',
     p.status, p.datePitched ?? '', p.nextFollowUpDate ?? '', p.nextAction ?? '', p.notes ?? '']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `pitchloop-${new Date().toISOString().slice(0, 10)}.csv` });
  a.click();
  URL.revokeObjectURL(url);
}

/* ─── Stat card ─────────────────────────────────────── */

interface StatCardProps {
  label: string;
  value: number;
  helper: string;
  icon: typeof SentIcon;
  iconBg: string;
  iconColor: string;
  badge?: string;
  badgeColor?: string;
}

function StatCard({ label, value, helper, icon, iconBg, iconColor, badge, badgeColor }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card hover:shadow-card-hover transition-shadow p-5 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-gray-700 pt-1">{label}</p>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
          <HugeiconsIcon icon={icon} size={19} className={iconColor} strokeWidth={1.8} />
        </div>
      </div>
      <p className="text-[34px] font-bold text-[#0A0A0A] tracking-tight leading-none mt-2">{value}</p>
      <p className="text-[13px] text-gray-400 mt-3 leading-relaxed">{helper}</p>
      {badge && (
        <span className={`inline-flex self-start items-center mt-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeColor}`}>
          {badge}
        </span>
      )}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────── */

export default function DashboardPage() {
  const { pitches, deletePitch } = usePitches();
  const [firstName, setFirstName] = useState('there');
  const stats = getDashboardStats(pitches);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      const metaName =
        (user.user_metadata?.full_name as string | undefined) ??
        (user.user_metadata?.name as string | undefined);
      const name = metaName?.trim().split(/\s+/)[0] || user.email?.split('@')[0];
      if (name) setFirstName(name);
    });
  }, []);
  const { today: todayFollowUps } = getFollowUpGroups(pitches);
  const hasPitches = pitches.length > 0;

  return (
    <div className="p-4 md:p-6 xl:p-8 space-y-4 md:space-y-5 max-w-[1280px] mx-auto">

      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-1">
        <HugeiconsIcon icon={LayoutGridIcon} size={13} strokeWidth={1.8} />
        <span>Dashboard</span>
      </div>

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-[26px] md:text-[30px] font-bold text-[#0A0A0A] tracking-tight leading-tight">
            Welcome back, {firstName}!
          </h1>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            Keep your outreach moving and follow up with the right people today.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => exportCSV(pitches)}
            disabled={pitches.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#E5E5E5] text-[#0A0A0A] text-sm font-semibold shadow-sm hover:bg-gray-50 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
          >
            <HugeiconsIcon icon={Upload01Icon} size={15} strokeWidth={1.8} />
            Export
          </button>
          <Link
            href="/tracker/new"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#222] active:scale-[0.98] shadow-sm transition-all"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={2.5} />
            Add Pitch
          </Link>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          label="Total Pitches"
          value={stats.total}
          helper={stats.total === 0 ? 'No outreach records yet' : 'All outreach records tracked'}
          icon={SentIcon}
          iconBg="bg-blue-50"
          iconColor="text-blue-500"
        />
        <StatCard
          label="Follow-ups Today"
          value={stats.followUpsToday}
          helper={stats.followUpsToday === 0 ? 'Nothing due today' : 'People to reach out to today'}
          icon={CalendarDaysIcon}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
          badge={
            stats.overdue > 0
              ? `${stats.overdue} overdue`
              : stats.followUpsToday > 0
              ? 'Needs attention'
              : undefined
          }
          badgeColor={
            stats.overdue > 0
              ? 'bg-red-50 text-red-600 border-red-200'
              : 'bg-orange-50 text-orange-600 border-orange-200'
          }
        />
        <StatCard
          label="Replies"
          value={stats.replied}
          helper={stats.replied === 0 ? 'No conversations started' : 'Conversations started'}
          icon={Chat01Icon}
          iconBg="bg-purple-50"
          iconColor="text-purple-500"
        />
        <StatCard
          label="Won"
          value={stats.won}
          helper={stats.won === 0 ? 'No closed opportunities yet' : 'Closed opportunities'}
          icon={Award01Icon}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />
      </div>

      {/* ── Middle row: Outreach Progress + Today's Follow-ups (only with data) ── */}
      {hasPitches && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-4 md:gap-5">
          <OutreachProgress
            pitches={pitches}
            pitched={stats.pitched}
            interested={stats.interested}
            callBooked={stats.callBooked}
            won={stats.won}
          />
          <TodayFollowUps pitches={todayFollowUps} />
        </div>
      )}

      {/* ── Recent Pitches ── */}
      <RecentPitches pitches={pitches} onDelete={deletePitch} />

    </div>
  );
}
