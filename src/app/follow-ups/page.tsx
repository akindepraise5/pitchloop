'use client';

import { usePitches } from '@/hooks/usePitches';
import { FollowUpSection } from '@/components/follow-ups/FollowUpSection';
import { getFollowUpGroups } from '@/lib/pitch-utils';

export default function FollowUpsPage() {
  const { pitches } = usePitches();
  const { today, overdue, upcoming } = getFollowUpGroups(pitches);

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-3xl mx-auto">
      <div className="pt-1">
        <h1 className="text-2xl font-bold text-[#0A0A0A] tracking-tight">Follow-ups</h1>
        <p className="text-sm text-gray-400 mt-0.5">Who needs your attention</p>
      </div>

      <FollowUpSection
        title="Due Today"
        pitches={today}
        emptyMessage="You are entirely caught up for today."
        accent="amber"
      />

      <FollowUpSection
        title="Overdue"
        pitches={overdue}
        emptyMessage="Clean slate. No overdue follow-ups on your radar."
        accent="red"
      />

      <FollowUpSection
        title="Upcoming"
        pitches={upcoming}
        emptyMessage="No future follow-ups scheduled yet."
        accent="blue"
      />
    </div>
  );
}
