'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { STATUS_OPTIONS, PLATFORM_OPTIONS } from '@/lib/constants';
import type { Status, Platform } from '@/lib/types';

interface FilterBarProps {
  statusFilter: Status | 'All';
  platformFilter: Platform | 'All';
  onStatusChange: (v: Status | 'All') => void;
  onPlatformChange: (v: Platform | 'All') => void;
}

export function FilterBar({ statusFilter, platformFilter, onStatusChange, onPlatformChange }: FilterBarProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      <Select value={statusFilter} onValueChange={(v) => onStatusChange(v as Status | 'All')}>
        <SelectTrigger className="w-full sm:w-40 bg-white border-[#EBEBEB] text-sm rounded-xl">
          <SelectValue placeholder="All statuses" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All statuses</SelectItem>
          {STATUS_OPTIONS.map((s) => (
            <SelectItem key={s} value={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={platformFilter} onValueChange={(v) => onPlatformChange(v as Platform | 'All')}>
        <SelectTrigger className="w-full sm:w-40 bg-white border-[#EBEBEB] text-sm rounded-xl">
          <SelectValue placeholder="All platforms" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All platforms</SelectItem>
          {PLATFORM_OPTIONS.map((p) => (
            <SelectItem key={p} value={p}>{p}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
