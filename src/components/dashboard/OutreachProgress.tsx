'use client';

import { useState } from 'react';
import {
  Select, SelectContent, SelectItem, SelectTrigger,
} from '@/components/ui/select';
import { OutreachChart } from './OutreachChart';
import { getMonthlyOutreach } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

const RANGES = {
  '3': 'Last 3 months',
  '6': 'Last 6 months',
  '12': 'Last 12 months',
} as const;
type RangeKey = keyof typeof RANGES;

interface OutreachProgressProps {
  pitches: PitchRecord[];
  pitched: number;
  interested: number;
  callBooked: number;
  won: number;
}

export function OutreachProgress({ pitches, pitched, interested, callBooked, won }: OutreachProgressProps) {
  const [range, setRange] = useState<RangeKey>('6');
  const data = getMonthlyOutreach(pitches, Number(range));

  const miniStats = [
    { label: 'Pitched',      value: pitched,    dot: 'bg-blue-500' },
    { label: 'Interested',   value: interested, dot: 'bg-purple-500' },
    { label: 'Calls Booked', value: callBooked, dot: 'bg-orange-500' },
    { label: 'Won',          value: won,        dot: 'bg-green-500' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-sm font-semibold text-[#0A0A0A]">Outreach Progress</h2>
        <Select value={range} onValueChange={(v) => setRange(v as RangeKey)}>
          <SelectTrigger className="h-8 px-3 bg-white border-[#E8E8E8] text-xs rounded-lg w-auto gap-1.5 text-gray-600 font-medium">
            {RANGES[range]}
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">Last 3 months</SelectItem>
            <SelectItem value="6">Last 6 months</SelectItem>
            <SelectItem value="12">Last 12 months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Chart */}
      <OutreachChart data={data} />

      {/* Mini stat row */}
      <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-[#F2F2F0]">
        {miniStats.map((s) => (
          <div key={s.label}>
            <div className="flex items-center gap-1.5 mb-1">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.dot}`} />
              <span className="text-[11px] text-gray-400 truncate">{s.label}</span>
            </div>
            <p className="text-xl font-bold text-[#0A0A0A] pl-3">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
