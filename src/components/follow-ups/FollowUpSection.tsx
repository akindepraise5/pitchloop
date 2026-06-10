import { FollowUpCard } from './FollowUpCard';
import type { PitchRecord } from '@/lib/types';

interface FollowUpSectionProps {
  title: string;
  pitches: PitchRecord[];
  emptyMessage: string;
  accent: 'amber' | 'red' | 'blue';
}

const countColors = {
  amber: 'bg-orange-100 text-orange-600',
  red: 'bg-red-100 text-red-600',
  blue: 'bg-gray-100 text-gray-500',
};

export function FollowUpSection({ title, pitches, emptyMessage, accent }: FollowUpSectionProps) {
  return (
    <section>
      <div className="flex items-center gap-2.5 mb-3">
        <h2 className="font-semibold text-[#0A0A0A] text-sm">{title}</h2>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${countColors[accent]}`}>
          {pitches.length}
        </span>
      </div>

      {pitches.length === 0 ? (
        <div className="rounded-2xl border border-[#ECECEC] shadow-card bg-white p-6 text-center text-sm text-gray-400">
          {emptyMessage}
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {pitches.map((pitch) => (
            <FollowUpCard key={pitch.id} pitch={pitch} accent={accent} />
          ))}
        </div>
      )}
    </section>
  );
}
