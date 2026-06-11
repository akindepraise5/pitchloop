import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { CalendarDaysIcon, Location01Icon } from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDisplayDate } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

interface FollowUpCardProps {
  pitch: PitchRecord;
  accent?: 'amber' | 'red' | 'blue';
}

const leftBorder = {
  amber: 'border-l-orange-400',
  red: 'border-l-red-400',
  blue: 'border-l-gray-300',
};

const dateColor = {
  amber: 'text-orange-500',
  red: 'text-red-500',
  blue: 'text-gray-400',
};

export function FollowUpCard({ pitch, accent = 'blue' }: FollowUpCardProps) {
  return (
    <div className={`bg-white rounded-2xl border border-[#ECECEC] border-l-2 ${leftBorder[accent]} shadow-card hover:shadow-card-hover p-4 space-y-2.5 transition-shadow`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-[#0A0A0A] text-[15px] leading-tight">{pitch.companyName}</p>
          {pitch.contactPerson && (
            <p className="text-xs text-gray-400 mt-0.5">{pitch.contactPerson}</p>
          )}
        </div>
        <StatusBadge status={pitch.status} />
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-gray-400">
        {pitch.platform && (
          <span className="flex items-center gap-1">
            <HugeiconsIcon icon={Location01Icon} size={12} strokeWidth={1.5} />
            {pitch.platform}
          </span>
        )}
        {pitch.datePitched && (
          <span className="flex items-center gap-1">
            <HugeiconsIcon icon={CalendarDaysIcon} size={12} strokeWidth={1.5} />
            Pitched {formatDisplayDate(pitch.datePitched)}
          </span>
        )}
        {pitch.nextFollowUpDate && (
          <span className={`flex items-center gap-1 font-semibold ${dateColor[accent]}`}>
            <HugeiconsIcon icon={CalendarDaysIcon} size={12} strokeWidth={1.5} />
            {accent === 'red' ? 'Overdue · ' : 'Due · '}
            {formatDisplayDate(pitch.nextFollowUpDate)}
          </span>
        )}
      </div>

      {pitch.nextAction && (
        <div className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
          <span className="font-medium text-gray-400">Next · </span>
          {pitch.nextAction}
        </div>
      )}

      {pitch.notes && (
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{pitch.notes}</p>
      )}

      <div className="pt-0.5">
        <Link
          href={`/tracker/${pitch.id}/edit`}
          className="inline-flex items-center text-xs font-medium text-gray-500 bg-white border border-[#EBEBEB] rounded-lg px-3 py-1.5 hover:bg-gray-50 hover:border-gray-300 transition-colors"
        >
          Edit Record
        </Link>
      </div>
    </div>
  );
}
