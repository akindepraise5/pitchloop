import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { PlusSignIcon } from '@hugeicons/core-free-icons';
import { PitchCard } from './PitchCard';
import type { PitchRecord } from '@/lib/types';

interface PitchCardListProps {
  pitches: PitchRecord[];
  onDelete: (id: string) => void;
}

export function PitchCardList({ pitches, onDelete }: PitchCardListProps) {
  if (pitches.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card py-16 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-50 border border-[#E8E8E8] flex items-center justify-center">
          <HugeiconsIcon icon={PlusSignIcon} size={20} className="text-gray-300" strokeWidth={2} />
        </div>
        <div>
          <p className="font-semibold text-[#0A0A0A] text-sm">No pitches tracked yet</p>
          <p className="text-xs text-gray-400 mt-1 max-w-[240px] leading-relaxed">
            Start by adding your first pitch and keep your outreach organized.
          </p>
        </div>
        <Link
          href="/tracker/new"
          className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A0A0A] text-white text-sm font-medium"
        >
          <HugeiconsIcon icon={PlusSignIcon} size={14} strokeWidth={2.5} />
          Add Pitch
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {pitches.map((pitch) => (
        <PitchCard key={pitch.id} pitch={pitch} onDelete={onDelete} />
      ))}
      <p className="text-[11px] text-gray-300 font-medium text-center py-2">
        {pitches.length} {pitches.length === 1 ? 'pitch tracked' : 'pitches tracked'}
      </p>
    </div>
  );
}
